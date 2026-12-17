import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { CardOrientation } from '../types/card';

/**
 * Renders the target card DOM node to a high-resolution PNG data URL (~300 DPI for 5x7).
 */
async function renderCardPngDataUrl(element: HTMLElement): Promise<string> {
  // Compute pixelRatio to target ~1500px on the 5-inch side (300 DPI)
  const rect = element.getBoundingClientRect();
  const shortSide = Math.max(1, Math.min(rect.width, rect.height));
  const targetRatio = Math.min(4, Math.max(2.5, 1500 / shortSide));

  try {
    return await toPng(element, {
      pixelRatio: targetRatio,
      cacheBust: true,
    });
  } catch {
    // Fallback if cross-origin Google Font stylesheets block cssRules inspection
    return await toPng(element, {
      pixelRatio: targetRatio,
      cacheBust: true,
      skipFonts: true,
    });
  }
}

export async function exportCardAsPng(element: HTMLElement, filename: string): Promise<void> {
  const dataUrl = await renderCardPngDataUrl(element);
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function exportCardAsPdf(
  element: HTMLElement,
  orientation: CardOrientation,
  filename: string,
): Promise<void> {
  const dataUrl = await renderCardPngDataUrl(element);
  const isLandscape = orientation === 'landscape';
  const widthIn = isLandscape ? 7 : 5;
  const heightIn = isLandscape ? 5 : 7;

  const pdf = new jsPDF({
    orientation: isLandscape ? 'landscape' : 'portrait',
    unit: 'in',
    format: [widthIn, heightIn],
    compress: true,
  });

  pdf.addImage(dataUrl, 'PNG', 0, 0, widthIn, heightIn, undefined, 'FAST');
  pdf.save(filename);
}
