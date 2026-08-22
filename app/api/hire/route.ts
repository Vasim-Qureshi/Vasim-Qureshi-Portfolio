import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Hire } from "@/lib/db/models/Hire";
import { sendMail } from "@/lib/mail/transporter";
import { hireAdminEmail, hireClientAutoReply } from "@/lib/mail/templates";
import { getClientIp, isRateLimited } from "@/lib/rateLimit";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PROJECT_TYPES = [
  "new-website",
  "web-app",
  "e-commerce",
  "saas-platform",
  "landing-page",
  "redesign",
  "maintenance",
  "other",
];
const BUDGETS = ["under-25k", "25k-75k", "75k-1.5l", "1.5l-5l", "5l-plus", "not-sure"];
const TIMELINES = ["asap", "1-2-weeks", "1-month", "1-3-months", "flexible"];
const ENGAGEMENTS = ["one-time", "part-time", "full-time", "retainer"];

interface HireBody {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  role?: string;
  projectType?: string;
  budget?: string;
  timeline?: string;
  engagementType?: string;
  message?: string;
  referenceLinks?: string;
  website?: string; // honeypot field
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request.headers);
    if (isRateLimited(`hire:${ip}`)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = (await request.json()) as HireBody;
    const {
      name,
      email,
      phone,
      company,
      role,
      projectType,
      budget,
      timeline,
      engagementType,
      message,
      referenceLinks,
      website,
    } = body;

    // Honeypot: real hirers never fill this hidden field.
    if (website) {
      return NextResponse.json({ ok: true });
    }

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: "Name, email and project details are required." },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email.trim())) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!projectType || !PROJECT_TYPES.includes(projectType)) {
      return NextResponse.json({ error: "Please select a project type." }, { status: 400 });
    }
    if (!budget || !BUDGETS.includes(budget)) {
      return NextResponse.json({ error: "Please select a budget range." }, { status: 400 });
    }
    if (!timeline || !TIMELINES.includes(timeline)) {
      return NextResponse.json({ error: "Please select a timeline." }, { status: 400 });
    }
    if (!engagementType || !ENGAGEMENTS.includes(engagementType)) {
      return NextResponse.json({ error: "Please select an engagement type." }, { status: 400 });
    }

    if (message.trim().length > 6000) {
      return NextResponse.json({ error: "Project details are too long." }, { status: 400 });
    }

    await connectDB();

    const doc = await Hire.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone?.trim() || "",
      company: company?.trim() || "",
      role: role?.trim() || "",
      projectType,
      budget,
      timeline,
      engagementType,
      message: message.trim(),
      referenceLinks: referenceLinks?.trim() || "",
      ip,
      userAgent: request.headers.get("user-agent") || "",
    });

    const adminEmail = process.env.ADMIN_NOTIFY_EMAIL;
    const mailTasks: Promise<unknown>[] = [];

    if (adminEmail) {
      const admin = hireAdminEmail({
        name: doc.name,
        email: doc.email,
        phone: doc.phone,
        company: doc.company,
        role: doc.role,
        projectType: doc.projectType,
        budget: doc.budget,
        timeline: doc.timeline,
        engagementType: doc.engagementType,
        message: doc.message,
        referenceLinks: doc.referenceLinks,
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

    const autoReply = hireClientAutoReply({ name: doc.name, projectType: doc.projectType });
    mailTasks.push(
      sendMail({
        to: doc.email,
        subject: autoReply.subject,
        html: autoReply.html,
      })
    );

    const results = await Promise.allSettled(mailTasks);
    results.forEach((result) => {
      if (result.status === "rejected") {
        console.error("[hire] mail send failed:", result.reason);
      }
    });

    return NextResponse.json({ ok: true, id: doc._id });
  } catch (error) {
    console.error("[hire] submission failed:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again shortly." },
      { status: 500 }
    );
  }
}
