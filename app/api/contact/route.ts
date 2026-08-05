import { NextResponse } from "next/server";
import { getResend } from "@/lib/resend";
import { site } from "@/lib/site";
import { contactSchema, type ContactInput } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  // 1. Parse body
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // 2. Spam honeypot — bots fill the hidden "website" field, humans never do
  if (body.website) {
    return NextResponse.json({ error: "Message rejected." }, { status: 400 });
  }

  // 3. Validate
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      errors[String(issue.path[0])] = issue.message;
    }
    return NextResponse.json({ error: "Please check your details.", details: errors }, { status: 400 });
  }

  const data = parsed.data;

  // 4. Send
  const to = process.env.RESEND_TO_EMAIL?.trim() || site.email;
  // Until you verify a sending domain on resend.com, `from` must be onboarding@resend.dev
  const from = process.env.RESEND_FROM_EMAIL?.trim() || `Portfolio <onboarding@resend.dev>`;

  try {
    const resend = getResend();
    await Promise.all([
      resend.emails.send({
        from,
        to,
        replyTo: data.email,
        subject: `New enquiry from ${data.name} — ${data.projectType}`,
        html: leadEmailHtml(data),
      }),
      resend.emails.send({
        from,
        to: data.email,
        subject: `We received your message, ${data.name}`,
        html: autoReplyHtml(data),
      }),
    ]);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact email send failed:", err);
    return NextResponse.json(
      { error: "We couldn't send your message right now. Please try again in a moment." },
      { status: 500 },
    );
  }
}

function leadEmailHtml(d: ContactInput): string {
  return `
  <div style="font-family: Arial, Helvetica, sans-serif; max-width: 560px; margin: 0 auto; color: #111;">
    <h2 style="margin-bottom: 4px;">New enquiry</h2>
    <p style="color: #666; margin-top: 0;">via ${site.name} portfolio</p>
    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
      ${row("Name", d.name)}
      ${row("Email", d.email)}
      ${row("Project type", d.projectType)}
      ${row("Location", d.location || "—")}
      ${row("Preferred date", d.preferredDate || "—")}
      ${row("Budget", d.budget || "—")}
    </table>
    <h3 style="margin-top: 24px;">Message</h3>
    <p style="white-space: pre-wrap; line-height: 1.6;">${escapeHtml(d.message)}</p>
    <p style="color: #888; font-size: 12px; margin-top: 32px;">Reply to ${d.email} to respond.</p>
  </div>`;
}

function autoReplyHtml(d: ContactInput): string {
  return `
  <div style="font-family: Arial, Helvetica, sans-serif; max-width: 560px; margin: 0 auto; color: #111; line-height: 1.6;">
    <h2>Thanks, ${escapeHtml(d.name)}!</h2>
    <p>We've received your message about a <strong>${escapeHtml(d.projectType)}</strong> project and will
    get back to you within 48 hours (usually much sooner).</p>
    <p>If your enquiry is urgent, you can also reach us at
    <a href="mailto:${site.email}">${site.email}</a> or call ${site.phone}.</p>
    <hr style="border: none; border-top: 1px solid #eee; margin: 24px 0;" />
    <p style="color: #888; font-size: 12px;">This is an automated confirmation from ${site.name}.</p>
  </div>`;
}

function row(label: string, value: string): string {
  return `
  <tr>
    <td style="padding: 8px 0; color: #888; width: 40%; vertical-align: top;">${label}</td>
    <td style="padding: 8px 0;">${escapeHtml(value)}</td>
  </tr>`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}