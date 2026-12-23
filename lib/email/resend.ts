import { Resend } from "resend";

const apiKey = process.env.RESEND_API_KEY;
export const resend = apiKey && !apiKey.includes("placeholder") ? new Resend(apiKey) : null;

// Resend only sends from a domain that has been verified in its dashboard, so
// EMAIL_FROM has to be an address at palsacademy.ca. It rejects gmail.com.
export const FROM = process.env.EMAIL_FROM || "PAL's Academy <hello@palsacademy.ca>";
export const REPLY_TO = process.env.EMAIL_REPLY_TO || "palseduacademy@gmail.com";
export const ADMIN_TO = process.env.ADMIN_NOTIFY_EMAIL || "palseduacademy@gmail.com";

// Resend's shared test sender. It needs no domain setup, but it only delivers to
// the address that owns the Resend account.
const FALLBACK_FROM = "PAL's Academy website <onboarding@resend.dev>";

type Email = {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
  from?: string;
  /** `content` is the file in base64. */
  attachments?: { filename: string; content: string }[];
};

/**
 * Sends one email and throws if it was not accepted. Without an API key it logs
 * and carries on in development, but fails in production, where a silent no-op
 * would mean losing a family's enquiry.
 */
export async function sendEmail({ to, subject, html, replyTo = REPLY_TO, from = FROM, attachments }: Email) {
  if (!resend) {
    if (process.env.NODE_ENV === "production") throw new Error("RESEND_API_KEY is not set");
    console.log("[email:dev-noop]", subject);
    return { id: "dev-noop" };
  }
  const res = await resend.emails.send({ from, to, subject, html, replyTo, attachments });
  if (res.error) throw new Error(res.error.message);
  return { id: res.data?.id };
}

/** Emails the owner, falling back to Resend's shared sender if ours is refused. */
export async function sendToOwner(email: Omit<Email, "to" | "from">) {
  try {
    return await sendEmail({ ...email, to: ADMIN_TO });
  } catch (first) {
    console.error("[email] could not send from", FROM, first);
    return sendEmail({ ...email, to: ADMIN_TO, from: FALLBACK_FROM });
  }
}
