import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { Contact } from "@/lib/db/models/Contact";

export const runtime = "nodejs";

// Auth is enforced in middleware.ts for every /api/admin/** route.

export async function GET() {
  await connectDB();
  const items = await Contact.find().sort({ createdAt: -1 }).lean();
  return NextResponse.json({ items });
}

export async function PATCH(request: NextRequest) {
  const { id, status } = (await request.json()) as { id?: string; status?: string };

  if (!id || !status || !["unread", "read"].includes(status)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  await connectDB();
  const updated = await Contact.findByIdAndUpdate(id, { status }, { new: true }).lean();

  if (!updated) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  return NextResponse.json({ item: updated });
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "Missing id." }, { status: 400 });
  }

  await connectDB();
  await Contact.findByIdAndDelete(id);

  return NextResponse.json({ ok: true });
}
