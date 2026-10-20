import { useEffect, useState } from "react";

/**
 * Returns false on the first render and flips to true once the browser is
 * idle (or after `timeout` ms at the latest). Used to start WebGL work after
 * the page has loaded instead of competing with hydration for the main thread.
 */
export function useIdleReady(timeout = 1500): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Safari does not implement requestIdleCallback, so fall back to a timer.
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(() => setReady(true), { timeout });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(() => setReady(true), 300);
    return () => window.clearTimeout(id);
  }, [timeout]);

  return ready;
}
