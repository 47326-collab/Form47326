import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongoose";
import Registration from "@/lib/models/Registration";

export async function GET() {
  try {
    await connectToDatabase();
    const docs = await Registration.find()
      .sort({ createdAt: -1 })
      .limit(200)
      .lean();
    return NextResponse.json({ ok: true, data: docs });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
