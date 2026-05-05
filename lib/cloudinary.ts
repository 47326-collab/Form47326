import { v2 as cloudinary } from "cloudinary";

const CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME;
const API_KEY = process.env.CLOUDINARY_API_KEY;
const API_SECRET = process.env.CLOUDINARY_API_SECRET;

if (CLOUD_NAME && API_KEY && API_SECRET) {
  cloudinary.config({
    cloud_name: CLOUD_NAME,
    api_key: API_KEY,
    api_secret: API_SECRET,
  });
}

export async function uploadBase64ToCloudinary(
  base64: string,
  filename: string,
  mimeType?: string,
) {
  if (!CLOUD_NAME || !API_KEY || !API_SECRET) {
    throw new Error("Cloudinary not configured");
  }

  const publicId = filename.replace(/\.[^/.]+$/, "");
  const dataUri = `data:${mimeType || "application/octet-stream"};base64,${base64}`;

  const res = await cloudinary.uploader.upload(dataUri, {
    public_id: publicId,
    overwrite: true,
    resource_type: "auto",
  });

  return { id: res.public_id, link: res.secure_url };
}
