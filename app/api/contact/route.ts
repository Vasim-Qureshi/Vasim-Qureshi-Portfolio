import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Contact } from "@/lib/db/models/Contact";
import { sendMail } from "@/lib/mail/transporter";
import { contactAdminEmail, contactClientAutoReply } from "@/lib/mail/templates";
import { getClientIp, isRateLimited } from "@/lib/rateLimit";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactBody {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  company?: string; // honeypot field — real users never fill this
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request.headers);
    if (isRateLimited(`contact:${ip}`)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = (await request.json()) as ContactBody;
    const { name, email, subject, message, company } = body;

    // Honeypot: bots tend to fill every field, humans never see this one.
    if (company) {
      return NextResponse.json({ ok: true });
    }

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: "Name, email and message are required." },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email.trim())) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (message.trim().length > 5000) {
      return NextResponse.json(
        { error: "Message is too long." },
        { status: 400 }
      );
    }

    await connectDB();

    const doc = await Contact.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject?.trim() || "",
      message: message.trim(),
      ip,
      userAgent: request.headers.get("user-agent") || "",
    });

    const adminEmail = process.env.ADMIN_NOTIFY_EMAIL;

    const mailTasks: Promise<unknown>[] = [];

    if (adminEmail) {
      const admin = contactAdminEmail({
        name: doc.name,
        email: doc.email,
        subject: doc.subject,
        message: doc.message,
      });
      mailTasks.push(
        sendMail({
          to: adminEmail,
          subject: admin.subject,
          html: admin.html,
          replyTo: doc.email,
        })
      );
    }

    const autoReply = contactClientAutoReply({ name: doc.name });
    mailTasks.push(
      sendMail({
        to: doc.email,
        subject: autoReply.subject,
        html: autoReply.html,
      })
    );

    // Emails should never block or fail the submission itself — the
    // message is already saved. Log failures for later inspection.
    const results = await Promise.allSettled(mailTasks);
    results.forEach((result) => {
      if (result.status === "rejected") {
        console.error("[contact] mail send failed:", result.reason);
      }
    });

    return NextResponse.json({ ok: true, id: doc._id });
  } catch (error) {
    console.error("[contact] submission failed:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again shortly." },
      { status: 500 }
    );
  }
}
