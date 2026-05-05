import { google } from "googleapis";

const SERVICE_ACCOUNT_JSON = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
const DRIVE_FOLDER_ID = process.env.GOOGLE_DRIVE_FOLDER_ID || undefined;

export async function uploadBase64ToDrive(
  base64: string,
  filename: string,
  mimeType: string,
) {
  if (!SERVICE_ACCOUNT_JSON) {
    throw new Error("Google service account JSON not configured");
  }

  const key = JSON.parse(SERVICE_ACCOUNT_JSON);

  const jwtClient = new google.auth.JWT({
    email: key.client_email,
    key: key.private_key,
    scopes: ["https://www.googleapis.com/auth/drive"],
  });

  const drive = google.drive({ version: "v3", auth: jwtClient });

  const buffer = Buffer.from(base64, "base64");

  const res = await drive.files.create({
    requestBody: {
      name: filename,
      mimeType,
      parents: DRIVE_FOLDER_ID ? [DRIVE_FOLDER_ID] : undefined,
    },
    media: {
      mimeType,
      body: Buffer.from(buffer),
    } as any,
    fields: "id,webViewLink,webContentLink",
  });

  const fileId = res.data.id;
  if (!fileId) throw new Error("Failed to upload file to Drive");

  // Make file publicly readable
  await drive.permissions.create({
    fileId,
    requestBody: { role: "reader", type: "anyone" },
  });

  // Get file metadata
  const meta = await drive.files.get({
    fileId,
    fields: "id,webViewLink,webContentLink",
  });
  const link = meta.data.webViewLink || meta.data.webContentLink;
  return { id: fileId, link };
}
