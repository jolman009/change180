import type { VercelRequest, VercelResponse } from "@vercel/node";
import { z } from "zod";
import { ensureSchema, insertDownloadLead } from "./_lib/db.js";
import { sendDownloadLeadEmail } from "./_lib/email.js";
import { isPost, sendJson } from "./_lib/http.js";

// Only the free resources that sit behind the email form.
const resourceId = z.enum(["faith-reflection-journal", "life-balance-assessment"]);

const requestSchema = z.object({
  firstName: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254),
  resourceId,
  language: z.enum(["en", "es"]).default("en"),
});

/**
 * Free-download email gate: saves the lead in Postgres and emails Myra.
 * Either one is enough to count as success (same rule as quiz-lead.ts).
 */
export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (!isPost(req)) {
    sendJson(res, 405, { error: "Method not allowed" });
    return;
  }

  const parsed = requestSchema.safeParse(req.body);
  if (!parsed.success) {
    sendJson(res, 400, { error: "Invalid request payload" });
    return;
  }

  // Listed field by field so this compiles under Vercel's non-strict TypeScript.
  const { firstName, email, resourceId: id, language } = parsed.data;
  const lead = { firstName, email, resourceId: id, language };

  const [saved, emailed] = await Promise.allSettled([
    (async () => {
      await ensureSchema();
      await insertDownloadLead(lead);
    })(),
    sendDownloadLeadEmail(lead),
  ]);

  if (saved.status === "rejected") console.error("Saving download lead failed:", saved.reason);
  if (emailed.status === "rejected") console.error("Download lead email failed:", emailed.reason);

  if (saved.status === "rejected" && emailed.status === "rejected") {
    sendJson(res, 502, { error: "Failed to save download lead" });
    return;
  }

  sendJson(res, 200, { ok: true });
}
