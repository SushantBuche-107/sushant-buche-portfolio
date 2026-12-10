import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

export function ScrollToTop(): null {
  const { pathname, hash } = useLocation();
  const navigation = useNavigationType();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView({ block: "start" });
      return;
    }

    // Leave reloads and backward/forward entries to the browser's history restoration.
    if (navigation !== "POP") window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [hash, pathname, navigation]);

  return null;
}
