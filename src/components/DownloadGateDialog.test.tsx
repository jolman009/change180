import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { useState } from "react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import DownloadGateDialog, { DOWNLOAD_UNLOCK_KEY, hasUnlockedDownloads } from "./DownloadGateDialog";

const resource = {
  id: "life-balance-assessment",
  title: "Life Balance & Wellness Assessment",
  type: "worksheet",
  url: "/downloads/life-balance-wellness-assessment.html",
};

// Mirrors how Resources.tsx uses it: a fresh resource object each render.
const Harness = ({ onUnlocked }: { onUnlocked: () => void }) => {
  const [, setTick] = useState(0);
  return (
    <LanguageProvider>
      <DownloadGateDialog
        resource={{ ...resource }}
        onClose={() => {}}
        onUnlocked={() => {
          onUnlocked();
          setTick((n) => n + 1);
        }}
      />
    </LanguageProvider>
  );
};

function fill(email = "ana@example.com") {
  fireEvent.change(screen.getByLabelText("First name"), { target: { value: "Ana" } });
  fireEvent.change(screen.getByLabelText("Email address"), { target: { value: email } });
  fireEvent.click(screen.getByRole("button", { name: /get my free download/i }));
}

describe("DownloadGateDialog", () => {
  const fetchMock = vi.fn();
  beforeEach(() => {
    localStorage.clear();
    fetchMock.mockReset();
    vi.stubGlobal("fetch", fetchMock);
  });
  afterEach(() => vi.unstubAllGlobals());

  it("saves the lead, remembers it, and shows the download link", async () => {
    fetchMock.mockResolvedValue({ ok: true });
    const onUnlocked = vi.fn();
    render(<Harness onUnlocked={onUnlocked} />);
    fill();

    const link = await screen.findByRole("link", { name: /open download/i });
    expect(link).toHaveAttribute("href", resource.url);
    expect(onUnlocked).toHaveBeenCalled();
    expect(hasUnlockedDownloads()).toBe(true);
    expect(localStorage.getItem(DOWNLOAD_UNLOCK_KEY)).toBe("true");

    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body).toMatchObject({ firstName: "Ana", email: "ana@example.com", resourceId: resource.id });
  });

  it("shows an error and does not unlock when saving fails", async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 502 });
    render(<Harness onUnlocked={vi.fn()} />);
    fill();
    expect(await screen.findByRole("alert")).toHaveTextContent(/try again/i);
    expect(hasUnlockedDownloads()).toBe(false);
    expect(screen.queryByRole("link", { name: /open download/i })).toBeNull();
  });

  it("rejects an invalid email without calling the server", async () => {
    render(<Harness onUnlocked={vi.fn()} />);
    fill("nope");
    expect(await screen.findByRole("alert")).toHaveTextContent(/valid email/i);
    await waitFor(() => expect(fetchMock).not.toHaveBeenCalled());
  });
});
