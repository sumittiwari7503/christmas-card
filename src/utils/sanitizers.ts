const ALLOWED_IMAGE_MIME = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
]);

const SAFE_DATA_IMAGE_REGEX = /^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/i;

/**
 * Escapes user-provided strings for safe insertion into HTML text or attributes.
 */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Validates that a data URL is strictly a safe raster image data URL (no SVG/script payloads).
 */
export function isSafeImageDataUrl(value?: string): value is string {
  if (!value) return false;
  return SAFE_DATA_IMAGE_REGEX.test(value.trim());
}

/**
 * Validates that a CSS color or gradient value contains no unsafe injection characters.
 */
export function sanitizeCssValue(value: string, fallback = '#0B3B2C'): string {
  const cleaned = value.trim();
  if (!cleaned || /[;{}<>]|expression\(|url\(/i.test(cleaned)) {
    return fallback;
  }
  return cleaned;
}

/**
 * Reads, validates, and resizes an uploaded image file into an optimized JPEG/PNG data URL.
 */
export async function processUploadedImage(
  file: File,
  maxDimension = 1400,
  quality = 0.88,
): Promise<string> {
  if (!ALLOWED_IMAGE_MIME.has(file.type.toLowerCase())) {
    throw new Error('Please upload a JPG, PNG, WebP, or GIF image file.');
  }

  const maxBytes = 12 * 1024 * 1024;
  if (file.size > maxBytes) {
    throw new Error('Image file is larger than 12 MB. Please choose a smaller photo.');
  }

  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read the selected image file.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read the selected image file.'));
    reader.readAsDataURL(file);
  });

  // Load into an HTMLImageElement to downscale overly large photos for snappy previews & compact exports
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('The selected file could not be decoded as an image.'));
    el.src = rawDataUrl;
  });

  const { width, height } = img;
  if (width <= maxDimension && height <= maxDimension && file.size <= 1.2 * 1024 * 1024) {
    return rawDataUrl;
  }

  const scale = Math.min(1, maxDimension / Math.max(width, height));
  const targetWidth = Math.max(1, Math.round(width * scale));
  const targetHeight = Math.max(1, Math.round(height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return rawDataUrl;
  }

  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
  const outputType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
  return canvas.toDataURL(outputType, quality);
}

/**
 * Generates a safe filename slug for exported assets.
 */
export function makeExportFilename(recipient: string, templateId: string, ext: string): string {
  const cleanRecipient = recipient
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 28);
  const base = cleanRecipient ? `christmas-card-${cleanRecipient}` : `christmas-card-${templateId}`;
  return `${base}.${ext}`;
}
