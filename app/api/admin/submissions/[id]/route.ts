import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongoose";
import Registration from "@/lib/models/Registration";

export async function GET(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    await connectToDatabase();
    const doc = await Registration.findById(params.id).lean();
    if (!doc) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ ok: true, data: doc });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    await connectToDatabase();
    await Registration.findByIdAndDelete(params.id);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
