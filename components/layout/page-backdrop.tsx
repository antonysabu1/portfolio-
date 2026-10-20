import type { ReactNode } from "react";

import { ShaderFlow } from "../shaders/shader-flow";

export function PageBackdrop(): ReactNode {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-225 overflow-hidden"
    >
      <div className="absolute inset-0 opacity-50 md:opacity-100">
        {/* Half resolution and 30fps: this is the largest shader on the site
            and the flow is soft, so the saving is large and hard to see.
            Raise `resolution` toward 1 if it ever looks too soft. */}
        <ShaderFlow
          brightness={3}
          iterations={10}
          flowSpeed={[0, 0.1]}
          resolution={0.5}
          maxFps={30}
        />
      </div>
    </div>
  );
}
