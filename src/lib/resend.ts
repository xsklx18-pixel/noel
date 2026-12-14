import { Resend } from "resend";
import { siteConfig } from "@/content/courses";

export function isResendConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.RESEND_FROM_EMAIL);
}

export function getResend(): Resend | null {
  if (!isResendConfigured()) return null;
  return new Resend(process.env.RESEND_API_KEY!);
}

export async function sendTrialEmails(input: {
  name: string;
  email: string;
  nativeLanguage: string;
  preferredSlot: string;
  learnLanguage: string;
  messenger?: string | null;
  locale: string;
}): Promise<{ ok: boolean; skipped?: boolean; error?: string }> {
  const resend = getResend();
  if (!resend) {
    return { ok: true, skipped: true };
  }

  const from = process.env.RESEND_FROM_EMAIL!;
  const adminTo = process.env.ADMIN_EMAIL || siteConfig.contactEmail;

  try {
    const studentSubject =
      input.locale === "ru"
        ? "Noel — заявка на пробный урок принята"
        : "Noel — free trial request received";

    const studentHtml =
      input.locale === "ru"
        ? `<p>Здравствуйте, ${escapeHtml(input.name)}!</p>
           <p>Мы получили вашу заявку на бесплатный пробный урок в Noel.</p>
           <p>Язык: <strong>${escapeHtml(input.learnLanguage)}</strong><br/>
           Слот: <strong>${escapeHtml(input.preferredSlot)}</strong></p>
           <p>Скоро свяжемся по email${input.messenger ? " или в мессенджере" : ""}.</p>
           <p>— Команда Noel</p>`
        : `<p>Hi ${escapeHtml(input.name)},</p>
           <p>We received your free trial request at Noel.</p>
           <p>Language: <strong>${escapeHtml(input.learnLanguage)}</strong><br/>
           Preferred slot: <strong>${escapeHtml(input.preferredSlot)}</strong></p>
           <p>We will follow up by email${input.messenger ? " or messenger" : ""} soon.</p>
           <p>— The Noel team</p>`;

    const adminHtml = `
      <h2>New trial booking</h2>
      <ul>
        <li><strong>Name:</strong> ${escapeHtml(input.name)}</li>
        <li><strong>Email:</strong> ${escapeHtml(input.email)}</li>
        <li><strong>Native language:</strong> ${escapeHtml(input.nativeLanguage)}</li>
        <li><strong>Learn:</strong> ${escapeHtml(input.learnLanguage)}</li>
        <li><strong>Slot:</strong> ${escapeHtml(input.preferredSlot)}</li>
        <li><strong>Messenger:</strong> ${escapeHtml(input.messenger || "—")}</li>
        <li><strong>Locale:</strong> ${escapeHtml(input.locale)}</li>
      </ul>
    `;

    await Promise.all([
      resend.emails.send({
        from,
        to: input.email,
        subject: studentSubject,
        html: studentHtml,
      }),
      resend.emails.send({
        from,
        to: adminTo,
        subject: `Noel trial: ${input.name} (${input.learnLanguage})`,
        html: adminHtml,
      }),
    ]);

    return { ok: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Email send failed";
    console.error("[resend]", message);
    return { ok: false, error: message };
  }
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
