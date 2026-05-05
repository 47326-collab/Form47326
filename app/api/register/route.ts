import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongoose";
import Registration from "@/lib/models/Registration";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const required = [
      "email",
      "fullName",
      "education",
      "profession",
      "purpose",
      "fileData",
      "fileName",
      "fileType",
    ];
    for (const k of required) {
      if (!body[k]) {
        return NextResponse.json(
          { error: `${k} is required` },
          { status: 400 },
        );
      }
    }

    await connectToDatabase();

    const buffer = Buffer.from(body.fileData, "base64");

    const doc = await Registration.create({
      email: body.email,
      fullName: body.fullName,
      education: body.education,
      profession: body.profession,
      purpose: body.purpose,
      interest_admission: !!body.interest_admission,
      interest_sourcing: !!body.interest_sourcing,
      fileName: body.fileName,
      fileType: body.fileType,
      fileData: buffer,
    });

    return NextResponse.json({ ok: true, id: doc._id });
  } catch (err: any) {
    console.error("Register error:", err?.message || err);
    return NextResponse.json(
      { error: err?.message || "Internal error" },
      { status: 500 },
    );
  }
}
