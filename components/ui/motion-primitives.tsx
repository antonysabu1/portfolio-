import type { ReactNode } from "react";

// Both helpers are CSS animations (see app/globals.css) rather than
// JavaScript-driven ones, so the content is visible at first paint instead of
// waiting for hydration. Keep the API the same so call sites do not change.

export function FadeIn({
  children,
  delay = 0,
  duration = 0.8,
  className,
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}): ReactNode {
  return (
    <div
      className={className ? `fade-in ${className}` : "fade-in"}
      style={{
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
      }}
    >
      {children}
    </div>
  );
}

export function ScaleUnblur({
  children,
  delay = 0,
  duration = 1,
  className,
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}): ReactNode {
  return (
    <div
      className={className ? `scale-unblur ${className}` : "scale-unblur"}
      style={{
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
      }}
    >
      {children}
    </div>
  );
}
