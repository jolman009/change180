import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import QuizEmailCapture from "./QuizEmailCapture";

function fillAndSubmit() {
  fireEvent.change(screen.getByLabelText("First Name"), { target: { value: "Ana" } });
  fireEvent.change(screen.getByLabelText("Email Address"), { target: { value: "ana@example.com" } });
  fireEvent.click(screen.getByRole("button", { name: /see my results/i }));
}

describe("QuizEmailCapture", () => {
  it("passes the trimmed email and name to onSubmit", async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(<LanguageProvider><QuizEmailCapture onSubmit={onSubmit} /></LanguageProvider>);
    fillAndSubmit();
    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith("ana@example.com", "Ana"));
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("shows an error and re-enables the button when saving fails", async () => {
    const onSubmit = vi.fn().mockRejectedValue(new Error("network"));
    render(<LanguageProvider><QuizEmailCapture onSubmit={onSubmit} /></LanguageProvider>);
    fillAndSubmit();
    expect(await screen.findByRole("alert")).toHaveTextContent(/please try again/i);
    expect(screen.getByRole("button", { name: /see my results/i })).not.toBeDisabled();
  });
});
