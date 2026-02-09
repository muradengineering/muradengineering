export const runtime = "nodejs";

import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const TO_EMAIL =
  "customer-support@547a2009-121d-4ded-af82-cc4ebe5ba5d5.mail.conversations.godaddy.com";

function clean(v: unknown) {
  return String(v ?? "").trim();
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const name = clean(body?.name);
    const fromEmail = clean(body?.email);
    const service = clean(body?.service) || "General";
    const message = clean(body?.message);

    if (!name || !fromEmail || !message) {
      return NextResponse.json(
        { success: false, error: "Missing required fields (name, email, message)." },
        { status: 400 }
      );
    }

    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (!smtpUser || !smtpPass) {
      return NextResponse.json(
        { success: false, error: "Missing SMTP_USER or SMTP_PASS in env." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: { user: smtpUser, pass: smtpPass },
    });

    // Helpful: verify connection (optional)
    // await transporter.verify();

    await transporter.sendMail({
      from: `"Murad Engineering" <${smtpUser}>`,
      to: TO_EMAIL,
      replyTo: fromEmail,
      subject: `New Contact Request — ${service}`,
      text: `Name: ${name}\nEmail: ${fromEmail}\nService: ${service}\n\nMessage:\n${message}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${fromEmail}</p>
        <p><strong>Service:</strong> ${service}</p>
        <p><strong>Message:</strong></p>
        <p style="white-space: pre-line;">${message}</p>
      `,
    });

    console.log("✅ Lead email sent to:", TO_EMAIL);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error: any) {
    console.error("❌ Lead email route error:", error?.message || error, error);
    return NextResponse.json(
      { success: false, error: error?.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
