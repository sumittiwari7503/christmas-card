import { useState } from 'react';
import { Code2, Download, FileText, Image as ImageIcon, Link2, Loader2, Printer } from 'lucide-react';
import { ChristmasCard } from '../../types/card';
import { downloadHtmlFile, generateStandaloneCardHtml } from '../../utils/exportHtml';
import { exportCardAsPdf, exportCardAsPng } from '../../utils/exportMedia';
import { makeExportFilename } from '../../utils/sanitizers';
import { buildShareableCardUrl } from '../../utils/shareLink';

interface ExportPanelProps {
  card: ChristmasCard;
  cardElementRef: React.RefObject<HTMLDivElement>;
  onNotify: (message: string, kind?: 'success' | 'error') => void;
  onOpenRecipientPreview?: () => void;
}

export function ExportPanel({
  card,
  cardElementRef,
  onNotify,
  onOpenRecipientPreview,
}: ExportPanelProps) {
  const [busyType, setBusyType] = useState<'html' | 'png' | 'pdf' | null>(null);

  const validateCardBeforeExport = (): boolean => {
    if (!card.heading.trim() || !card.message.trim()) {
      onNotify('Please provide a card heading and greeting message before exporting.', 'error');
      return false;
    }
    return true;
  };

  const handleExportHtml = () => {
    if (!validateCardBeforeExport()) return;
    setBusyType('html');
    try {
      const html = generateStandaloneCardHtml(card);
      const filename = makeExportFilename(card.recipient, card.templateId, 'html');
      downloadHtmlFile(html, filename);
      onNotify(`Downloaded standalone editable card: ${filename}`);
    } catch {
      onNotify('Could not generate standalone HTML file.', 'error');
    } finally {
      setBusyType(null);
    }
  };

  const handleExportPng = async () => {
    if (!validateCardBeforeExport()) return;
    if (!cardElementRef.current) {
      onNotify('Card preview is not ready yet.', 'error');
      return;
    }
    setBusyType('png');
    try {
      const filename = makeExportFilename(card.recipient, card.templateId, 'png');
      await exportCardAsPng(cardElementRef.current, filename);
      onNotify(`Exported high-resolution PNG: ${filename}`);
    } catch (err) {
      console.error(err);
      onNotify('PNG export failed. Please try again.', 'error');
    } finally {
      setBusyType(null);
    }
  };

  const handleExportPdf = async () => {
    if (!validateCardBeforeExport()) return;
    if (!cardElementRef.current) {
      onNotify('Card preview is not ready yet.', 'error');
      return;
    }
    setBusyType('pdf');
    try {
      const filename = makeExportFilename(card.recipient, card.templateId, 'pdf');
      await exportCardAsPdf(cardElementRef.current, card.orientation, filename);
      onNotify(
        `Exported print-ready ${card.orientation === 'landscape' ? '7×5' : '5×7'} PDF: ${filename}`,
      );
    } catch (err) {
      console.error(err);
      onNotify('PDF export failed. Please try again.', 'error');
    } finally {
      setBusyType(null);
    }
  };

  const handlePrint = () => {
    if (!validateCardBeforeExport()) return;
    window.print();
  };

  const handleCopyShareLink = async () => {
    if (!validateCardBeforeExport()) return;
    const { url, photoOmitted } = buildShareableCardUrl(card);
    try {
      await navigator.clipboard.writeText(url);
      onNotify(
        photoOmitted
          ? 'Shareable card link copied! (Note: uploaded photos require Editable HTML export to embed.)'
          : 'Shareable live card link copied to clipboard!',
      );
    } catch {
      onNotify('Could not copy automatically. Use Editable HTML export for offline sharing.', 'error');
    }
  };

  return (
    <div className="editor-panel-stack">
      <div className="export-summary-box">
        <strong>Ready to Share or Print</strong>
        <p>
          Format:{' '}
          {card.orientation === 'landscape' ? '7 × 5 in (Landscape)' : '5 × 7 in (Portrait)'} •{' '}
          {card.animationsEnabled ? 'Animations On' : 'Static Print Mode'}
        </p>
      </div>

      <button
        type="button"
        className="export-action-card is-primary"
        onClick={handleExportHtml}
        disabled={busyType !== null}
      >
        <div className="export-action-icon">
          {busyType === 'html' ? <Loader2 size={18} className="spin" /> : <Code2 size={18} />}
        </div>
        <div className="export-action-text">
          <strong>Download Editable HTML</strong>
          <span>Self-contained interactive card with live editing &amp; offline support</span>
        </div>
        <Download size={16} />
      </button>

      <button
        type="button"
        className="export-action-card"
        onClick={handleExportPng}
        disabled={busyType !== null}
      >
        <div className="export-action-icon">
          {busyType === 'png' ? <Loader2 size={18} className="spin" /> : <ImageIcon size={18} />}
        </div>
        <div className="export-action-text">
          <strong>Export High-Res PNG</strong>
          <span>300 DPI-grade crisp image for WhatsApp, email, or social sharing</span>
        </div>
        <Download size={16} />
      </button>

      <button
        type="button"
        className="export-action-card"
        onClick={handleExportPdf}
        disabled={busyType !== null}
      >
        <div className="export-action-icon">
          {busyType === 'pdf' ? <Loader2 size={18} className="spin" /> : <FileText size={18} />}
        </div>
        <div className="export-action-text">
          <strong>Export Print-Ready PDF</strong>
          <span>
            Exact {card.orientation === 'landscape' ? '7 × 5' : '5 × 7'} inch print dimensions
          </span>
        </div>
        <Download size={16} />
      </button>

      <button
        type="button"
        className="export-action-card"
        onClick={handleCopyShareLink}
        disabled={busyType !== null}
      >
        <div className="export-action-icon">
          <Link2 size={18} />
        </div>
        <div className="export-action-text">
          <strong>Copy Shareable Live Link</strong>
          <span>Send a hosted URL that opens full-screen with animations</span>
        </div>
      </button>

      {onOpenRecipientPreview && (
        <button
          type="button"
          className="btn-outline-studio"
          onClick={onOpenRecipientPreview}
          disabled={busyType !== null}
        >
          <span>Preview Full-Screen Recipient View</span>
        </button>
      )}

      <button
        type="button"
        className="export-action-card"
        onClick={handlePrint}
        disabled={busyType !== null}
      >
        <div className="export-action-icon">
          <Printer size={18} />
        </div>
        <div className="export-action-text">
          <strong>Print Card Now</strong>
          <span>Dedicated print layout hides all editor controls automatically</span>
        </div>
      </button>
    </div>
  );
}
