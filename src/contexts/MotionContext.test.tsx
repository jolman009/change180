import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MotionProvider, useMotionPreference } from "./MotionContext";

const Toggle = () => {
  const { reduceMotion, setReduceMotion } = useMotionPreference();
  return (
    <button role="switch" aria-checked={reduceMotion} onClick={() => setReduceMotion(!reduceMotion)}>
      toggle
    </button>
  );
};

const originalMatchMedia = window.matchMedia;
function mockSystemSetting(reduce: boolean) {
  window.matchMedia = ((query: string) => ({
    ...originalMatchMedia(query),
    matches: reduce && query.includes("reduce"),
  })) as typeof window.matchMedia;
}

describe("MotionProvider", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove("reduce-motion");
  });
  afterEach(() => {
    window.matchMedia = originalMatchMedia;
  });

  it("allows motion when the system setting is off", () => {
    mockSystemSetting(false);
    render(<MotionProvider><Toggle /></MotionProvider>);
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "false");
    expect(document.documentElement).not.toHaveClass("reduce-motion");
  });

  it("follows the system 'reduce motion' setting", () => {
    mockSystemSetting(true);
    render(<MotionProvider><Toggle /></MotionProvider>);
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
    expect(document.documentElement).toHaveClass("reduce-motion");
  });

  it("lets the toggle override the system setting and remembers it", () => {
    mockSystemSetting(false);
    const { unmount } = render(<MotionProvider><Toggle /></MotionProvider>);
    fireEvent.click(screen.getByRole("switch"));
    expect(document.documentElement).toHaveClass("reduce-motion");
    expect(localStorage.getItem("change180-reduce-motion")).toBe("true");
    unmount();

    // A later visit starts with the saved choice.
    render(<MotionProvider><Toggle /></MotionProvider>);
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
  });

  it("can turn motion back on for someone whose system reduces it", () => {
    mockSystemSetting(true);
    render(<MotionProvider><Toggle /></MotionProvider>);
    fireEvent.click(screen.getByRole("switch"));
    expect(document.documentElement).not.toHaveClass("reduce-motion");
  });
});
