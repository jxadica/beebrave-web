import "server-only";
import nodemailer from "nodemailer";

/**
 * Outgoing mail through the Hostinger mailbox (info@beebrave.org).
 * Env: SMTP_PASS is required; the rest have Hostinger defaults.
 *   SMTP_HOST=smtp.hostinger.com  SMTP_PORT=465 (SSL)  SMTP_USER=info@beebrave.org
 *   MAIL_FROM=info@beebrave.org   MAIL_TO=jasur.madatzade@beebrave.org,kjanalyeffa@gmail.com (comma-separated)
 */
const user = process.env.SMTP_USER ?? "info@beebrave.org";
const FROM = process.env.MAIL_FROM ?? user;
/** Comma-separated list of recipients. */
export const MAIL_TO = process.env.MAIL_TO ?? "jasur.madatzade@beebrave.org,kjanalyeffa@gmail.com";

type Msg = { subject: string; text: string; replyTo?: string; attachments?: { filename: string; content: Buffer }[] };

/** Returns true when the mail was handed to the SMTP server. Never throws: a mail problem must not lose an application. */
export async function sendMail(m: Msg): Promise<boolean> {
  const pass = process.env.SMTP_PASS;
  if (!pass) {
    console.warn("[mail] SMTP_PASS is not set: email not sent:", m.subject);
    return false;
  }
  try {
    const port = Number(process.env.SMTP_PORT ?? 465);
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST ?? "smtp.hostinger.com",
      port,
      secure: port === 465,
      auth: { user, pass },
    });
    await transport.sendMail({ from: `"BeBrave website" <${FROM}>`, to: MAIL_TO, replyTo: m.replyTo, subject: m.subject, text: m.text, attachments: m.attachments });
    return true;
  } catch (err) {
    console.error("[mail] failed:", err instanceof Error ? err.message : err);
    return false;
  }
}
