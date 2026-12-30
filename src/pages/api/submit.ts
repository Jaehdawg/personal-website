import type { NextApiRequest, NextApiResponse } from "next";
import { google } from "googleapis";
import { validateInquiry } from "@/utils/inquiries";

export const config = { api: { bodyParser: { sizeLimit: "16kb" } } };

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ message: "Only POST requests allowed" });
  }
  if (
    req.headers["content-type"]?.split(";")[0]?.trim() !== "application/json"
  ) {
    return res.status(415).json({ message: "Expected JSON" });
  }
  if (req.body?.website) return res.status(201).json({ accepted: true });
  const inquiry = validateInquiry(req.body);
  if (!inquiry)
    return res.status(400).json({ message: "Check the required fields" });

  try {
    const { GOOGLE_CLIENT_EMAIL, GOOGLE_PRIVATE_KEY, GOOGLE_SHEET_ID } =
      process.env;
    if (!GOOGLE_CLIENT_EMAIL || !GOOGLE_PRIVATE_KEY || !GOOGLE_SHEET_ID)
      throw new Error("Missing sheet configuration");
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: GOOGLE_CLIENT_EMAIL,
        private_key: GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
      },
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });
    const sheets = google.sheets({ auth, version: "v4" });
    const response = await sheets.spreadsheets.values.append({
      spreadsheetId: GOOGLE_SHEET_ID,
      range: "A1:E1",
      valueInputOption: "RAW",
      insertDataOption: "INSERT_ROWS",
      requestBody: {
        values: [
          [
            inquiry.name,
            inquiry.email,
            inquiry.phone,
            inquiry.message,
            new Date().toISOString(),
          ],
        ],
      },
    });
    if (response.data.updates?.updatedRows !== 1)
      throw new Error("Missing append acknowledgement");
    return res.status(201).json({ accepted: true });
  } catch {
    console.error("Inquiry spreadsheet append failed");
    return res
      .status(503)
      .json({ message: "Unable to accept your message right now" });
  }
}
