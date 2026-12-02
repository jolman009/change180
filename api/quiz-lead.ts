import type { VercelRequest, VercelResponse } from "@vercel/node";
import { z } from "zod";
import { ensureSchema, insertQuizLead } from "./_lib/db.js";
import { sendQuizLeadEmail } from "./_lib/email.js";
import { isPost, sendJson } from "./_lib/http.js";

const packageId = z.enum(["discovery", "clarity", "rooted", "flourish", "family"]);

const requestSchema = z.object({
  firstName: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254),
  language: z.enum(["en", "es"]).default("en"),
  primaryPackage: packageId,
  secondaryPackage: packageId.optional(),
  scores: z.record(z.number()).optional(),
  answers: z
    .array(z.object({ questionId: z.string().max(100), optionId: z.string().max(100) }))
    .max(50)
    .optional(),
});

/**
 * Quiz email step: saves the lead in Postgres and emails Myra about it.
 * Either one is enough to count as success, so a database hiccup (or a
 * Resend outage) doesn't lose the lead or block the visitor's results.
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

  // Listed field by field (not spread) so this compiles under Vercel's
  // non-strict TypeScript, where zod marks every field optional.
  const { firstName, email, language, primaryPackage, secondaryPackage, scores, answers } = parsed.data;
  const lead = { firstName, email, language, primaryPackage, secondaryPackage: secondaryPackage ?? null };

  const [saved, emailed] = await Promise.allSettled([
    (async () => {
      await ensureSchema();
      await insertQuizLead({ ...lead, scores, answers });
    })(),
    sendQuizLeadEmail(lead),
  ]);

  if (saved.status === "rejected") console.error("Saving quiz lead failed:", saved.reason);
  if (emailed.status === "rejected") console.error("Quiz lead email failed:", emailed.reason);

  if (saved.status === "rejected" && emailed.status === "rejected") {
    sendJson(res, 502, { error: "Failed to save quiz lead" });
    return;
  }

  sendJson(res, 200, { ok: true });
}
