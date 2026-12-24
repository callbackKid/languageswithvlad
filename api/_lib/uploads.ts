import { asFields, HttpError } from './http.js';

export type ImageInput = {
  mediaType: 'image/jpeg' | 'image/png' | 'image/webp' | 'image/gif';
  data: string;
};

// Vercel caps the whole JSON request at 4.5 MB. Check the encoded size before decoding.
const MAX_TOTAL_BASE64 = 4_000_000;
const PNG_SIGNATURE = Buffer.from('89504e470d0a1a0a', 'hex');
const JPEG_SIGNATURE = Buffer.from('ffd8ff', 'hex');

// Buffer.from alone accepts whitespace, URL-safe characters and incomplete padding.
export const decodeBase64 = (data: string): Buffer | null => {
  const bytes = Buffer.from(data, 'base64');

  return bytes.length && bytes.toString('base64') === data ? bytes : null;
};

const imageType = (bytes: Buffer): ImageInput['mediaType'] | null => {
  if (bytes.subarray(0, JPEG_SIGNATURE.length).equals(JPEG_SIGNATURE)) {
    return 'image/jpeg';
  }

  if (bytes.subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE)) {
    return 'image/png';
  }

  if (bytes.toString('latin1', 0, 4) === 'RIFF' && bytes.toString('latin1', 8, 12) === 'WEBP') {
    return 'image/webp';
  }

  const header = bytes.toString('latin1', 0, 6);

  if (header === 'GIF87a' || header === 'GIF89a') {
    return 'image/gif';
  }

  return null;
};

export const readImages = (
  raw: unknown,
  maxCount: number,
  purpose: 'feedback' | 'paper'
): ImageInput[] => {
  if (raw !== undefined && !Array.isArray(raw)) {
    throw new HttpError(400, 'picture_type');
  }

  const list: unknown[] = raw ?? [];

  if (!list.length && purpose === 'paper') {
    throw new HttpError(400, 'nothing_sent');
  }

  if (list.length > maxCount) {
    throw new HttpError(400, 'too_many_pictures', { count: String(maxCount) });
  }

  const images: ImageInput[] = [];
  let total = 0;

  for (const entry of list) {
    const { mediaType, data } = asFields(entry);

    if (typeof data !== 'string') {
      throw new HttpError(400, 'picture_type');
    }

    total += data.length;

    if (total > MAX_TOTAL_BASE64) {
      throw new HttpError(413, 'pictures_too_large');
    }

    const bytes = decodeBase64(data);
    const detected = bytes && imageType(bytes);

    if (
      !detected ||
      detected !== mediaType ||
      (detected === 'image/gif' && purpose === 'feedback')
    ) {
      throw new HttpError(400, 'picture_type');
    }

    images.push({ mediaType: detected, data });
  }

  return images;
};
