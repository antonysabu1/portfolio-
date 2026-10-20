"use client";

import { Mesh, Program, Renderer, Transform, Triangle } from "ogl";
import { useEffect, useRef, type ReactNode } from "react";

import { useIdleReady } from "@/lib/use-idle-ready";

export type ShaderFlowProps = {
  className?: string;
  flowSpeed?: [number, number];
  iterations?: number;
  scale?: number;
  brightness?: number;
  colorLowA?: [number, number, number];
  colorHighA?: [number, number, number];
  fadeRx?: number;
  fadeRy?: number;
  fadeCx?: number;
  fadeCy?: number;
  /** Render scale relative to CSS pixels. 1 is full, lower is cheaper. */
  resolution?: number;
  /** Frame rate cap. A slow flowing background looks fine at 30. */
  maxFps?: number;
};

const VS = `attribute vec2 position;void main(){gl_Position=vec4(position,0.,1.);}`;

const FS = `precision highp float;
uniform vec2 uR;
uniform float uT;
uniform vec2 uV;
uniform float uS;
uniform float uTw;
uniform float uDe;
uniform float uMs;
uniform float uB;
uniform int uIt;
uniform vec3 uColorLow;
uniform vec3 uColorHigh;
uniform vec3 uBgColor;
uniform vec4 uFadeShape;

float h(vec2 p){
  return sin(p.x+sin(p.y+uT*uV.x))*sin(p.y*p.x*0.1+uT*uV.y);
}

float fadeAlpha(float d){
  float t=clamp(1.0-d,0.0,1.0);
  return t*t*(3.0-2.0*t);
}

void main(){
  vec2 frag=gl_FragCoord.xy/uR;
  vec2 p=frag-0.5;
  p.x*=uR.x/uR.y;
  p*=uS;

  float ms=uT*uMs*0.1;
  vec2 d=vec2(sin(ms),cos(ms))*0.1;
  float kt=uTw*0.01;
  float kd=1.0/uDe;

  vec2 e=vec2(0.05,0.);
  vec2 r=vec2(0.);
  for(int i=0;i<24;i++){
    if(i>=uIt)break;
    float a=h(p);
    float b=h(p+e.xy);
    float c=h(p+e.yx);
    vec2 q=vec2(b-a,c-a)*20.;
    p+=vec2(-q.y,q.x)*kt+q*kd+d;
    r=q;
  }

  float t=clamp(length(r)*0.5,0.0,1.0);
  vec3 col=mix(uColorLow,uColorHigh,t)*uB;

  vec2 ndc=vec2(frag.x,1.0-frag.y);
  float aspect=uR.x/uR.y;
  float dx=((ndc.x-uFadeShape.x)*aspect)/uFadeShape.z;
  float dy=(ndc.y-uFadeShape.y)/uFadeShape.w;
  float fa=fadeAlpha(sqrt(dx*dx+dy*dy));

  vec3 outColor=mix(uBgColor,col,fa);
  gl_FragColor=vec4(outColor,1.0);
}`;

// Time value used for the single frame drawn when reduced motion is on.
const STATIC_TIME = 3;

const D = {
  flowSpeed: [0.1, 0.2] as [number, number],
  iterations: 14,
  scale: 6,
  brightness: 1,
  colorLowA: [0.18, 0.2, 0.3] as [number, number, number],
  colorHighA: [0.55, 0.38, 0.32] as [number, number, number],
  fadeRx: 1.4,
  fadeRy: 0.6,
  fadeCx: 0.5,
  fadeCy: 0.0,
};

function parseColor(input: string): [number, number, number] | null {
  const s = input.trim();
  if (s.startsWith("#")) {
    let hex = s.slice(1);
    if (hex.length === 3) {
      hex = hex
        .split("")
        .map((c) => c + c)
        .join("");
    }
    if (hex.length !== 6) return null;
    const n = parseInt(hex, 16);
    if (Number.isNaN(n)) return null;
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }
  const m = s.match(/(\d+(?:\.\d+)?)/g);
  if (!m || m.length < 3) return null;
  return [Number(m[0]) / 255, Number(m[1]) / 255, Number(m[2]) / 255];
}

function readBgColor(el: HTMLElement): [number, number, number] {
  const styles = getComputedStyle(el);
  const varVal = styles.getPropertyValue("--background").trim();
  const parsed = varVal ? parseColor(varVal) : null;
  if (parsed) return parsed;
  const probe = document.createElement("div");
  probe.style.cssText =
    "position:absolute;width:0;height:0;background:var(--background);";
  el.appendChild(probe);
  const raw = getComputedStyle(probe).backgroundColor;
  el.removeChild(probe);
  return parseColor(raw) ?? [1, 1, 1];
}

export function ShaderFlow(props: ShaderFlowProps): ReactNode {
  const ref = useRef<HTMLDivElement | null>(null);
  const pr = useRef(props);
  // Start the shader once the browser is idle so it does not compete with
  // hydration during page load.
  const armed = useIdleReady();

  useEffect(() => {
    pr.current = props;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el || !armed) return;

    const cfg = pr.current;
    const resolution = Math.min(Math.max(cfg.resolution ?? 1, 0.25), 1);

    // No separate "is WebGL available" probe: that created a throwaway
    // context on every mount. Creating the renderer inside try/catch covers it.
    let r: Renderer;
    try {
      r = new Renderer({
        dpr: Math.min(window.devicePixelRatio || 1, 1) * resolution,
        alpha: false,
        antialias: false,
        // This is a decorative background, so ask for the integrated GPU
        // instead of waking the discrete one on dual-GPU laptops.
        powerPreference: "low-power",
      });
    } catch {
      return;
    }
    const gl = r.gl;
    if (!gl) return;
    gl.canvas.style.width = "100%";
    gl.canvas.style.height = "100%";
    gl.canvas.style.display = "block";
    el.appendChild(gl.canvas);

    // The shader now starts after the page is idle, so fade the canvas in
    // instead of letting it pop in. (Reduced motion makes this instant via the
    // global rule in globals.css.)
    gl.canvas.style.opacity = "0";
    gl.canvas.style.transition = "opacity 800ms ease-out";
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        gl.canvas.style.opacity = "1";
      })
    );

    const geo = new Triangle(gl);
    const p = new Program(gl, {
      vertex: VS,
      fragment: FS,
      uniforms: {
        uT: { value: 0 },
        uR: { value: [1, 1] },
        uV: { value: [...D.flowSpeed] },
        uS: { value: D.scale },
        uTw: { value: 50 },
        uDe: { value: 200 },
        uMs: { value: 2.5 },
        uB: { value: D.brightness },
        uIt: { value: D.iterations },
        uColorLow: { value: [...D.colorLowA] },
        uColorHigh: { value: [...D.colorHighA] },
        uBgColor: { value: readBgColor(document.documentElement) },
        uFadeShape: {
          value: [D.fadeCx, D.fadeCy, D.fadeRx, D.fadeRy],
        },
      },
    });

    if (!p.uniformLocations) {
      console.error("Shader link failed", {
        v: gl.getShaderInfoLog(p.vertexShader),
        f: gl.getShaderInfoLog(p.fragmentShader),
      });
      return;
    }

    const mesh = new Mesh(gl, { geometry: geo, program: p });
    const scene = new Transform();
    mesh.setParent(scene);

    // With reduced motion the flow is drawn once and redrawn only when the
    // size or theme changes, instead of every frame.
    let redrawStatic: (() => void) | null = null;

    const onResize = (): void => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      r.setSize(w, h);
      p.uniforms.uR.value = [gl.drawingBufferWidth, gl.drawingBufferHeight];
      redrawStatic?.();
    };

    onResize();
    const ro = new ResizeObserver(onResize);
    ro.observe(el);

    let raf = 0;
    let visible = true;
    let onScreen = true;
    const t0 = performance.now();

    const onVisibility = (): void => {
      visible = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", onVisibility);

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) onScreen = e.isIntersecting;
      },
      { rootMargin: "100px" }
    );
    io.observe(el);

    const syncBg = (): void => {
      const next = readBgColor(document.documentElement);
      const cur = p.uniforms.uBgColor.value as [number, number, number];
      // Lenis toggles classes on <html> while scrolling, which also fires this
      // observer. Only react when the background colour really changed.
      if (next[0] === cur[0] && next[1] === cur[1] && next[2] === cur[2]) {
        return;
      }
      p.uniforms.uBgColor.value = next;
      redrawStatic?.();
    };
    const themeObserver = new MutationObserver(syncBg);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme", "style"],
    });
    syncBg();

    const sync = (): void => {
      const c = pr.current;
      p.uniforms.uV.value = [...(c.flowSpeed ?? D.flowSpeed)];
      p.uniforms.uS.value = c.scale ?? D.scale;
      p.uniforms.uB.value = c.brightness ?? D.brightness;
      p.uniforms.uIt.value = c.iterations ?? D.iterations;
      p.uniforms.uColorLow.value = [...(c.colorLowA ?? D.colorLowA)];
      p.uniforms.uColorHigh.value = [...(c.colorHighA ?? D.colorHighA)];
      p.uniforms.uFadeShape.value = [
        c.fadeCx ?? D.fadeCx,
        c.fadeCy ?? D.fadeCy,
        c.fadeRx ?? D.fadeRx,
        c.fadeRy ?? D.fadeRy,
      ];
    };

    const draw = (time: number): void => {
      p.uniforms.uT.value = time;
      sync();
      r.render({ scene });
    };

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      const drawStatic = (): void => draw(STATIC_TIME);
      redrawStatic = drawStatic;
      drawStatic();
    } else {
      // The small subtraction stops a 60Hz display from skipping to every
      // third frame when the cap is 30.
      const minFrameMs = 1000 / (cfg.maxFps ?? 60) - 2;
      let lastDraw = 0;

      const tick = (): void => {
        if (visible && onScreen) {
          const now = performance.now();
          if (now - lastDraw >= minFrameMs) {
            lastDraw = now;
            draw((now - t0) / 1000);
          }
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      if (gl.canvas.parentElement === el) el.removeChild(gl.canvas);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [armed]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={props.className ?? "absolute inset-0 h-full w-full grayscale"}
    />
  );
}
