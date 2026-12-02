import { describe, it, expect, vi, afterEach } from "vitest";
import { trackEvent } from "./analytics";

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

describe("trackEvent", () => {
  afterEach(() => {
    delete (window as GtagWindow).gtag;
  });

  it("sends the event to GA4 when gtag is loaded", () => {
    const gtag = vi.fn();
    (window as GtagWindow).gtag = gtag;
    trackEvent("generate_lead", { lead_source: "quiz" });
    expect(gtag).toHaveBeenCalledWith("event", "generate_lead", { lead_source: "quiz" });
  });

  it("does nothing (and doesn't crash) when GA4 is blocked or not loaded", () => {
    expect(() => trackEvent("quiz_start")).not.toThrow();
  });
});
