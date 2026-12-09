import { Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { setSounds, setTheme, useSounds, useTheme } from "@/lib/preferences";

export function Preferences(): React.ReactElement {
  const theme = useTheme();
  const sounds = useSounds();
  const themeLabel = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
  const soundLabel = sounds ? "Disable sounds" : "Enable sounds";
  return (
    <div className="flex shrink-0 gap-1">
      <button
        className="preference-button"
        type="button"
        title={themeLabel}
        aria-label={themeLabel}
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      >
        {theme === "dark" ? (
          <Sun size={18} aria-hidden="true" />
        ) : (
          <Moon size={18} aria-hidden="true" />
        )}
      </button>
      <button
        className={
          sounds
            ? "preference-button gap-2 2xl:flex 2xl:rounded-full 2xl:px-3"
            : "preference-button"
        }
        type="button"
        title={soundLabel}
        aria-label={soundLabel}
        onClick={() => setSounds(!sounds)}
      >
        {sounds ? (
          <Volume2 size={18} aria-hidden="true" />
        ) : (
          <VolumeX size={18} aria-hidden="true" />
        )}
        {sounds && (
          <span aria-hidden="true" className="hidden whitespace-nowrap text-xs 2xl:inline">
            Disable sounds
          </span>
        )}
      </button>
    </div>
  );
}
