import { createContext, useContext, useEffect, useLayoutEffect, useState, ReactNode } from "react";
import { MotionConfig } from "framer-motion";

/**
 * Reduced-motion support.
 *
 * By default we follow the visitor's operating-system setting
 * ("Reduce motion" on macOS/iOS, "Show animations" off on Windows/Android).
 * The footer toggle lets them override it either way; that choice is saved
 * in localStorage so it sticks between visits.
 *
 * When motion is reduced we:
 *  - put the `reduce-motion` class on <html> (CSS in index.css stops
 *    CSS animations/transitions and smooth scrolling), and
 *  - tell framer-motion to skip movement animations via <MotionConfig>.
 */

const STORAGE_KEY = "change180-reduce-motion";
const MEDIA_QUERY = "(prefers-reduced-motion: reduce)";

interface MotionContextType {
  /** true when animations should be minimized */
  reduceMotion: boolean;
  setReduceMotion: (value: boolean) => void;
}

const MotionContext = createContext<MotionContextType | undefined>(undefined);

function readSavedOverride(): boolean | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "true") return true;
    if (saved === "false") return false;
  } catch {
    // storage blocked (private mode etc.): fall back to the system setting
  }
  return null;
}

function systemPrefersReduced(): boolean {
  return typeof window !== "undefined" && typeof window.matchMedia === "function"
    ? window.matchMedia(MEDIA_QUERY).matches
    : false;
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const [override, setOverride] = useState<boolean | null>(readSavedOverride);
  const [systemReduced, setSystemReduced] = useState<boolean>(systemPrefersReduced);

  // Keep up with the OS setting if it changes while the page is open.
  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const mql = window.matchMedia(MEDIA_QUERY);
    const onChange = () => setSystemReduced(mql.matches);
    mql.addEventListener?.("change", onChange);
    return () => mql.removeEventListener?.("change", onChange);
  }, []);

  const reduceMotion = override ?? systemReduced;

  // Layout effect so the class is in place before the first paint.
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("reduce-motion", reduceMotion);
  }, [reduceMotion]);

  const setReduceMotion = (value: boolean) => {
    setOverride(value);
    try {
      localStorage.setItem(STORAGE_KEY, String(value));
    } catch {
      // ignore: the choice just won't be remembered
    }
  };

  return (
    <MotionContext.Provider value={{ reduceMotion, setReduceMotion }}>
      <MotionConfig reducedMotion={reduceMotion ? "always" : "never"}>{children}</MotionConfig>
    </MotionContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useMotionPreference() {
  const context = useContext(MotionContext);
  if (context === undefined) {
    throw new Error("useMotionPreference must be used within a MotionProvider");
  }
  return context;
}
