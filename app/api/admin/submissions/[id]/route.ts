import { NextResponse, NextRequest } from "next/server";
import connectToDatabase from "@/lib/mongoose";
import Registration from "@/lib/models/Registration";

async function resolveParams(p: any) {
  if (!p) return undefined;
  // some Next versions may provide params as a Promise
  if (typeof p.then === "function") return await p;
  return p;
}

export async function GET(request: NextRequest, context: any) {
  const resolved = await resolveParams(context?.params);
  const id = resolved?.id as string | undefined;

  try {
    await connectToDatabase();
    const doc = await Registration.findById(id).lean();
    if (!doc) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ ok: true, data: doc });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, context: any) {
  const resolved = await resolveParams(context?.params);
  const id = resolved?.id as string | undefined;
  try {
    await connectToDatabase();
    await Registration.findByIdAndDelete(id);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
