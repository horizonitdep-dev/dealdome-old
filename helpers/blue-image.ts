"use server";
import sharp from "sharp";
import { promises as fs } from "fs";
import path from "path";
import { getPlaiceholder } from "plaiceholder";

function bufferToBase64(buffer: Buffer): string {
  return `data:image/png;base64,${buffer.toString("base64")}`;
}

async function getFileBufferLocal(filepath: string) {
  // filepath is file addess exactly how is used in Image component (/ = public/)
  const realFilepath = path.join(process.cwd(), "public", filepath);
  return fs.readFile(realFilepath);
}

export async function getPlaceholderImage(filepath: string) {
  try {
    const originalBuffer = await getFileBufferLocal(filepath);
    const resizedBuffer = await sharp(originalBuffer).resize(20).toBuffer();
    return {
      src: filepath,
      placeholder: bufferToBase64(resizedBuffer),
    };
  } catch {
    return {
      src: filepath,
      placeholder:
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mOsa2yqBwAFCAICLICSyQAAAABJRU5ErkJggg==",
    };
  }
}

export const getBlurDataUrl = async (file: File) => {
  const buffer = Buffer.from(await file.arrayBuffer());

  const blurredBuffer = await sharp(buffer)
    .resize(10) // Small width for base64 preview
    .blur() // Apply blur
    .toFormat("jpeg")
    .toBuffer();

  const base64 = blurredBuffer.toString("base64");
  return `data:image/jpeg;base64,${base64}`;
};

const DEFAULT_BLUR =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkqAcAAIUAgUW0RjgAAAAASUVORK5CYII=";

// Helper function to validate URLs
const isValidUrl = (urlString: string) => {
  try {
    new URL(urlString);
    return true;
  } catch {
    return false;
  }
};
// Generic blur data generator
export async function getBlurData(url: string) {
  if (!isValidUrl(url)) return DEFAULT_BLUR;

  try {
    const res = await fetch(url);
    const arrayBuffer = await res.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const { base64 } = await getPlaiceholder(buffer);
    return base64;
  } catch {
    return DEFAULT_BLUR;
  }
}
