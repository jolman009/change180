// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { VercelRequest, VercelResponse } from "@vercel/node";
import handler from "../download-lead.js";

const mocks = vi.hoisted(() => ({
  mockEnsureSchema: vi.fn(),
  mockInsertDownloadLead: vi.fn(),
  mockSendDownloadLeadEmail: vi.fn(),
}));

vi.mock("../_lib/db.js", () => ({
  ensureSchema: mocks.mockEnsureSchema,
  insertDownloadLead: mocks.mockInsertDownloadLead,
}));

vi.mock("../_lib/email.js", () => ({
  sendDownloadLeadEmail: mocks.mockSendDownloadLeadEmail,
}));

function createMockResponse() {
  return {
    statusCode: 200,
    payload: null as unknown,
    status(code: number) {
      this.statusCode = code;
      return this;
    },
    json(payload: unknown) {
      this.payload = payload;
      return this;
    },
  };
}

const validBody = {
  firstName: "Ana",
  email: "ana@example.com",
  language: "es",
  resourceId: "life-balance-assessment",
};

async function post(body: unknown, method = "POST") {
  const req = { method, body } as unknown as VercelRequest;
  const res = createMockResponse();
  await handler(req, res as unknown as VercelResponse);
  return res;
}

describe("download lead handler", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, "error").mockImplementation(() => {});
    mocks.mockEnsureSchema.mockResolvedValue(undefined);
    mocks.mockInsertDownloadLead.mockResolvedValue(undefined);
    mocks.mockSendDownloadLeadEmail.mockResolvedValue(undefined);
  });

  it("saves the lead and emails Myra", async () => {
    const res = await post(validBody);
    expect(res.statusCode).toBe(200);
    expect(mocks.mockInsertDownloadLead).toHaveBeenCalledWith(
      expect.objectContaining({ firstName: "Ana", email: "ana@example.com", resourceId: "life-balance-assessment" })
    );
    expect(mocks.mockSendDownloadLeadEmail).toHaveBeenCalledWith(
      expect.objectContaining({ firstName: "Ana", language: "es" })
    );
  });

  it("still succeeds when only the database save fails", async () => {
    mocks.mockInsertDownloadLead.mockRejectedValue(new Error("db down"));
    const res = await post(validBody);
    expect(res.statusCode).toBe(200);
  });

  it("still succeeds when only the email fails", async () => {
    mocks.mockSendDownloadLeadEmail.mockRejectedValue(new Error("resend down"));
    const res = await post(validBody);
    expect(res.statusCode).toBe(200);
  });

  it("returns 502 when both the save and the email fail", async () => {
    mocks.mockInsertDownloadLead.mockRejectedValue(new Error("db down"));
    mocks.mockSendDownloadLeadEmail.mockRejectedValue(new Error("resend down"));
    const res = await post(validBody);
    expect(res.statusCode).toBe(502);
  });

  it("rejects a bad email or a resource that is not gated", async () => {
    expect((await post({ ...validBody, email: "not-an-email" })).statusCode).toBe(400);
    expect((await post({ ...validBody, resourceId: "coaching-packages-flyer" })).statusCode).toBe(400);
    expect(mocks.mockInsertDownloadLead).not.toHaveBeenCalled();
  });

  it("rejects non-POST requests", async () => {
    expect((await post(validBody, "GET")).statusCode).toBe(405);
  });
});
