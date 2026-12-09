import { useSyncExternalStore } from "react";

const themeQuery = "(prefers-color-scheme: dark)";
const event = "portfolio-preferences";
let audio: AudioContext | undefined;

export function readPreference(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function save(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* current theme still applies */
  }
}

function subscribe(listener: () => void): () => void {
  const query = window.matchMedia(themeQuery);
  const sync = (): void => {
    if (!readPreference("sb-theme")) {
      document.documentElement.dataset.theme = query.matches ? "dark" : "light";
    }
    updateThemeColor();
    listener();
  };
  query.addEventListener("change", sync);
  window.addEventListener(event, listener);
  return () => {
    query.removeEventListener("change", sync);
    window.removeEventListener(event, listener);
  };
}

function updateThemeColor(): void {
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute(
      "content",
      document.documentElement.dataset.theme === "dark" ? "#1a1c19" : "#faf7f0",
    );
}

export function useTheme(): "light" | "dark" {
  return useSyncExternalStore(subscribe, () =>
    document.documentElement.dataset.theme === "dark" ? "dark" : "light",
  );
}

export function setTheme(theme: "light" | "dark"): void {
  document.documentElement.dataset.theme = theme;
  save("sb-theme", theme);
  updateThemeColor();
  window.dispatchEvent(new Event(event));
  playClick();
}

export function useSounds(): boolean {
  return useSyncExternalStore(subscribe, () => readPreference("sb-sounds") === "on");
}

export function setSounds(enabled: boolean): void {
  save("sb-sounds", enabled ? "on" : "off");
  window.dispatchEvent(new Event(event));
  if (enabled) playClick();
}

export function playClick(): void {
  if (readPreference("sb-sounds") !== "on" || !window.AudioContext) return;
  audio ??= new AudioContext();
  if (audio.state === "suspended") void audio.resume().catch(() => undefined);
  const now = audio.currentTime;
  const tone = audio.createOscillator();
  const gain = audio.createGain();
  tone.frequency.setValueAtTime(540, now);
  tone.frequency.exponentialRampToValueAtTime(280, now + 0.09);
  gain.gain.setValueAtTime(0.035, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
  tone.connect(gain).connect(audio.destination);
  tone.start(now);
  tone.stop(now + 0.11);
}
