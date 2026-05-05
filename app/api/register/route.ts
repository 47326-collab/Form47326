import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongoose";
import Registration from "@/lib/models/Registration";
import { uploadBase64ToCloudinary } from "@/lib/cloudinary";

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

    let fileUrl = undefined;
    let fileBuffer = undefined;
    if (body.fileData) {
      try {
        const up = await uploadBase64ToCloudinary(
          body.fileData,
          body.fileName || `upload-${Date.now()}`,
          body.fileType || "image/png",
        );
        fileUrl = up.link;
      } catch (e) {
        console.warn("Cloudinary upload failed, saving to DB", e);
        fileBuffer = Buffer.from(body.fileData, "base64");
      }
    }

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
      fileData: fileBuffer,
      fileUrl,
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
