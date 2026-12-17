import { ChangeEvent, useState } from 'react';
import { ImagePlus, RotateCcw } from 'lucide-react';
import {
  GRADIENT_BACKGROUNDS,
  PATTERN_OPTIONS,
  SOLID_BACKGROUNDS,
  TEMPLATE_BY_ID,
} from '../../data/templates';
import { BackgroundMode, ChristmasCard, PatternId } from '../../types/card';
import { processUploadedImage } from '../../utils/sanitizers';

interface BackgroundEditorProps {
  card: ChristmasCard;
  onUpdate: (patch: Partial<ChristmasCard>) => void;
}

export function BackgroundEditor({ card, onUpdate }: BackgroundEditorProps) {
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleModeChange = (mode: BackgroundMode) => {
    if (mode === 'template') {
      const tpl = TEMPLATE_BY_ID[card.templateId];
      onUpdate({
        backgroundMode: 'template',
        background: tpl.defaultBackground,
        backgroundPattern: tpl.defaultPattern,
      });
    } else if (mode === 'solid') {
      onUpdate({
        backgroundMode: 'solid',
        background: SOLID_BACKGROUNDS[0].value,
      });
    } else if (mode === 'gradient') {
      onUpdate({
        backgroundMode: 'gradient',
        background: GRADIENT_BACKGROUNDS[0].value,
      });
    } else {
      onUpdate({ backgroundMode: mode });
    }
  };

  const handleBgImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    setUploading(true);
    try {
      const dataUrl = await processUploadedImage(file, 1400, 0.86);
      onUpdate({
        backgroundMode: 'image',
        backgroundImage: dataUrl,
      });
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Failed to load background image.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="editor-panel-stack">
      <div className="editor-field">
        <span className="editor-label">Background Style</span>
        <div className="segmented-control" style={{ flexWrap: 'wrap' }}>
          {(
            [
              { id: 'template', label: 'Default' },
              { id: 'solid', label: 'Solid' },
              { id: 'gradient', label: 'Gradient' },
              { id: 'image', label: 'Image' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              className={`seg-btn ${card.backgroundMode === item.id ? 'is-active' : ''}`}
              onClick={() => handleModeChange(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {card.backgroundMode === 'solid' && (
        <div className="editor-field">
          <div className="slider-head">
            <label htmlFor="bg-solid-picker">Solid Color</label>
            <input
              id="bg-solid-picker"
              type="color"
              value={card.background.startsWith('#') ? card.background : '#0B3B2C'}
              onChange={(e) => onUpdate({ background: e.target.value, backgroundMode: 'solid' })}
            />
          </div>
          <div className="preset-grid">
            {SOLID_BACKGROUNDS.map((item) => (
              <button
                key={item.name}
                type="button"
                className={`bg-preset-tile ${card.background === item.value ? 'is-active' : ''}`}
                onClick={() => onUpdate({ background: item.value, backgroundMode: 'solid' })}
              >
                <span className="bg-tile-swatch" style={{ background: item.value }} />
                <span>{item.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {card.backgroundMode === 'gradient' && (
        <div className="editor-field">
          <span className="editor-label">Luxury Gradients</span>
          <div className="preset-grid">
            {GRADIENT_BACKGROUNDS.map((item) => (
              <button
                key={item.name}
                type="button"
                className={`bg-preset-tile ${card.background === item.value ? 'is-active' : ''}`}
                onClick={() => onUpdate({ background: item.value, backgroundMode: 'gradient' })}
              >
                <span className="bg-tile-swatch" style={{ background: item.value }} />
                <span>{item.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {card.backgroundMode === 'image' && (
        <div className="editor-field">
          <span className="editor-label">Custom Image Background</span>
          <label className="upload-dropzone">
            <ImagePlus size={18} />
            <span>{uploading ? 'Optimizing image...' : 'Upload background image (JPG, PNG, WebP)'}</span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              onChange={handleBgImageUpload}
              disabled={uploading}
              hidden
            />
          </label>
          {uploadError && <p className="field-error">{uploadError}</p>}
          {card.backgroundImage && (
            <button
              type="button"
              className="btn-outline-studio"
              onClick={() => handleModeChange('template')}
            >
              <RotateCcw size={14} />
              <span>Clear Background Image</span>
            </button>
          )}
        </div>
      )}

      <div className="editor-field">
        <label htmlFor="bg-pattern-select">Decorative Foil / Pattern Overlay</label>
        <select
          id="bg-pattern-select"
          value={card.backgroundPattern}
          onChange={(e) => onUpdate({ backgroundPattern: e.target.value as PatternId })}
        >
          {PATTERN_OPTIONS.map((pat) => (
            <option key={pat.id} value={pat.id}>
              {pat.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
