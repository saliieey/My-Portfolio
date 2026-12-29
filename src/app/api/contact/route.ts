import { NextResponse } from "next/server";
import { Resend } from "resend";
import { PERSONAL_INFO } from "@/data/portfolioData";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(req: Request) {
  try {
    let body: Record<string, unknown>;
    try {
      const parsed: unknown = await req.json();
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return NextResponse.json(
          { error: "Invalid request payload." },
          { status: 400 }
        );
      }
      body = parsed as Record<string, unknown>;
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    // Honeypot anti-spam check: silently accept bot submissions without sending mail
    if (typeof body.botcheck === "string" && body.botcheck.trim().length > 0) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const subject = typeof body.subject === "string" ? stripHeaderBreaks(body.subject) : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (name.length > 100 || subject.length > 200) {
      return NextResponse.json(
        { error: "Name or subject is too long." },
        { status: 400 }
      );
    }

    if (message.length > 5000) {
      return NextResponse.json(
        { error: "Message is too long (max 5000 characters)." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("Contact API Error: RESEND_API_KEY is not configured.");
      return NextResponse.json(
        { error: "Email service is not configured yet. Please email me directly." },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);
    const fromAddress =
      process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br />");

    const { data, error } = await resend.emails.send({
      from: fromAddress,
      to: [PERSONAL_INFO.email],
      replyTo: email,
      subject: `Portfolio Inquiry: ${subject}`,
      text: [
        "New inquiry from your portfolio contact form",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #07080b; color: #f8fafc; padding: 32px 20px;">
          <div style="max-width: 600px; margin: 0 auto; background: #0e111a; border: 1px solid #1f2937; border-radius: 16px; overflow: hidden;">
            <div style="height: 4px; background: linear-gradient(90deg, #00f59b, #38bdf8);"></div>
            <div style="padding: 28px;">
              <p style="margin: 0 0 6px; font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: #00f59b; font-weight: 700;">
                Portfolio Inquiry
              </p>
              <h2 style="margin: 0 0 20px; font-size: 20px; color: #ffffff;">
                ${safeSubject}
              </h2>
              <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
                <tr>
                  <td style="padding: 8px 0; color: #94a3b8; width: 84px; vertical-align: top;">Name</td>
                  <td style="padding: 8px 0; color: #f8fafc; font-weight: 600;">${safeName}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #94a3b8; vertical-align: top;">Email</td>
                  <td style="padding: 8px 0;">
                    <a href="mailto:${safeEmail}" style="color: #38bdf8; text-decoration: none;">${safeEmail}</a>
                  </td>
                </tr>
              </table>
              <div style="padding: 16px; background: #07080b; border: 1px solid #1f2937; border-radius: 10px; font-size: 14px; line-height: 1.65; color: #e2e8f0;">
                ${safeMessage}
              </div>
              <p style="margin: 20px 0 0; font-size: 12px; color: #64748b;">
                Reply directly to this email to respond to ${safeName}.
              </p>
            </div>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("Resend Error:", error);
      return NextResponse.json(
        { error: "Unable to send your message right now. Please try again or email directly." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true, id: data?.id }, { status: 200 });
  } catch (error) {
    console.error("Contact Form Error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 }
    );
  }
}
