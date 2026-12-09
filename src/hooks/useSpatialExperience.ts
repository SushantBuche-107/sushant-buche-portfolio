import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";

export function useSpatialExperience(): boolean {
  const desktop = useMediaQuery("(min-width: 900px) and (pointer: fine)");
  const reduced = usePrefersReducedMotion();
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  const constrained =
    (nav.deviceMemory ?? 8) <= 4 || (nav.hardwareConcurrency || 8) <= 4 || nav.connection?.saveData;
  return useWebGLSupport(desktop && !reduced && !constrained);
}
