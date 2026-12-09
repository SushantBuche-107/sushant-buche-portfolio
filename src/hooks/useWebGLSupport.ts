import { useSyncExternalStore } from "react";

let supported: boolean | undefined;
const subscribe = (): (() => void) => () => undefined;

export function useWebGLSupport(enabled = true): boolean {
  return useSyncExternalStore(
    subscribe,
    () => {
      if (!enabled) return false;
      if (supported !== undefined) return supported;
      try {
        const context = document.createElement("canvas").getContext("webgl2");
        supported = Boolean(context);
        context?.getExtension("WEBGL_lose_context")?.loseContext();
      } catch {
        supported = false;
      }
      return supported;
    },
    () => false,
  );
}
