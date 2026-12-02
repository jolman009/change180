// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { VercelRequest, VercelResponse } from "@vercel/node";
import handler from "../quiz-lead.js";

const mocks = vi.hoisted(() => ({
  mockEnsureSchema: vi.fn(),
  mockInsertQuizLead: vi.fn(),
  mockSendQuizLeadEmail: vi.fn(),
}));

vi.mock("../_lib/db.js", () => ({
  ensureSchema: mocks.mockEnsureSchema,
  insertQuizLead: mocks.mockInsertQuizLead,
}));

vi.mock("../_lib/email.js", () => ({
  sendQuizLeadEmail: mocks.mockSendQuizLeadEmail,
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
  primaryPackage: "family",
  secondaryPackage: "rooted",
  scores: { discovery: 3, clarity: 5, rooted: 9, flourish: 7, family: 12 },
  answers: [{ questionId: "life-stage", optionId: "parent-young" }],
};

async function post(body: unknown, method = "POST") {
  const req = { method, body } as unknown as VercelRequest;
  const res = createMockResponse();
  await handler(req, res as unknown as VercelResponse);
  return res;
}

describe("quiz lead handler", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, "error").mockImplementation(() => {});
    mocks.mockEnsureSchema.mockResolvedValue(undefined);
    mocks.mockInsertQuizLead.mockResolvedValue(undefined);
    mocks.mockSendQuizLeadEmail.mockResolvedValue(undefined);
  });

  it("saves the lead and emails Myra", async () => {
    const res = await post(validBody);
    expect(res.statusCode).toBe(200);
    expect(mocks.mockInsertQuizLead).toHaveBeenCalledWith(
      expect.objectContaining({ firstName: "Ana", email: "ana@example.com", primaryPackage: "family" })
    );
    expect(mocks.mockSendQuizLeadEmail).toHaveBeenCalledWith(
      expect.objectContaining({ firstName: "Ana", secondaryPackage: "rooted", language: "es" })
    );
  });

  it("still succeeds when only the database save fails", async () => {
    mocks.mockInsertQuizLead.mockRejectedValue(new Error("db down"));
    const res = await post(validBody);
    expect(res.statusCode).toBe(200);
  });

  it("still succeeds when only the email fails", async () => {
    mocks.mockSendQuizLeadEmail.mockRejectedValue(new Error("resend down"));
    const res = await post(validBody);
    expect(res.statusCode).toBe(200);
  });

  it("returns 502 when both the save and the email fail", async () => {
    mocks.mockInsertQuizLead.mockRejectedValue(new Error("db down"));
    mocks.mockSendQuizLeadEmail.mockRejectedValue(new Error("resend down"));
    const res = await post(validBody);
    expect(res.statusCode).toBe(502);
  });

  it("rejects a bad email or unknown package", async () => {
    expect((await post({ ...validBody, email: "not-an-email" })).statusCode).toBe(400);
    expect((await post({ ...validBody, primaryPackage: "gold" })).statusCode).toBe(400);
    expect(mocks.mockInsertQuizLead).not.toHaveBeenCalled();
  });

  it("rejects non-POST requests", async () => {
    expect((await post(validBody, "GET")).statusCode).toBe(405);
  });
});
