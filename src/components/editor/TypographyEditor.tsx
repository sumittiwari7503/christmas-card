import { AlignCenter, AlignLeft, AlignRight } from 'lucide-react';
import {
  ACCENT_COLOR_PRESETS,
  FONT_OPTIONS,
  TEXT_COLOR_PRESETS,
} from '../../data/templates';
import { CardFontFamily, ChristmasCard } from '../../types/card';

interface TypographyEditorProps {
  card: ChristmasCard;
  onUpdate: (patch: Partial<ChristmasCard>) => void;
}

export function TypographyEditor({ card, onUpdate }: TypographyEditorProps) {
  return (
    <div className="editor-panel-stack">
      <div className="editor-field">
        <label htmlFor="typo-font">Font Family</label>
        <select
          id="typo-font"
          value={card.fontFamily}
          onChange={(e) => onUpdate({ fontFamily: e.target.value as CardFontFamily })}
        >
          {FONT_OPTIONS.map((font) => (
            <option key={font.value} value={font.value}>
              {font.label} — {font.styleTag}
            </option>
          ))}
        </select>
      </div>

      <div className="editor-two-col">
        <div className="editor-field">
          <label htmlFor="typo-weight">Font Weight</label>
          <select
            id="typo-weight"
            value={card.fontWeight}
            onChange={(e) =>
              onUpdate({ fontWeight: e.target.value as ChristmasCard['fontWeight'] })
            }
          >
            <option value="400">Regular (400)</option>
            <option value="500">Medium (500)</option>
            <option value="600">SemiBold (600)</option>
            <option value="700">Bold (700)</option>
          </select>
        </div>

        <div className="editor-field">
          <span className="editor-label">Alignment</span>
          <div className="segmented-control">
            {(
              [
                { value: 'left', icon: AlignLeft, label: 'Align left' },
                { value: 'center', icon: AlignCenter, label: 'Align center' },
                { value: 'right', icon: AlignRight, label: 'Align right' },
              ] as const
            ).map(({ value, icon: Icon, label }) => (
              <button
                key={value}
                type="button"
                aria-label={label}
                className={`seg-btn ${card.textAlign === value ? 'is-active' : ''}`}
                onClick={() => onUpdate({ textAlign: value })}
              >
                <Icon size={15} />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="editor-field">
        <div className="slider-head">
          <label htmlFor="typo-size">Base Font Size</label>
          <span>{card.fontSize}px</span>
        </div>
        <input
          id="typo-size"
          type="range"
          min={12}
          max={21}
          step={1}
          value={card.fontSize}
          onChange={(e) => onUpdate({ fontSize: Number(e.target.value) })}
        />
      </div>

      <div className="editor-field">
        <div className="slider-head">
          <label htmlFor="typo-spacing">Letter Spacing</label>
          <span>{card.letterSpacing.toFixed(2)}em</span>
        </div>
        <input
          id="typo-spacing"
          type="range"
          min={-0.02}
          max={0.12}
          step={0.01}
          value={card.letterSpacing}
          onChange={(e) => onUpdate({ letterSpacing: Number(e.target.value) })}
        />
      </div>

      <div className="editor-field">
        <div className="slider-head">
          <label htmlFor="typo-leading">Line Height</label>
          <span>{card.lineHeight.toFixed(2)}</span>
        </div>
        <input
          id="typo-leading"
          type="range"
          min={1.2}
          max={2.0}
          step={0.05}
          value={card.lineHeight}
          onChange={(e) => onUpdate({ lineHeight: Number(e.target.value) })}
        />
      </div>

      <div className="editor-field">
        <div className="slider-head">
          <label htmlFor="typo-text-color">Text Color</label>
          <input
            id="typo-text-color"
            type="color"
            value={card.textColor}
            onChange={(e) => onUpdate({ textColor: e.target.value })}
            aria-label="Custom text color picker"
          />
        </div>
        <div className="swatch-row">
          {TEXT_COLOR_PRESETS.map((preset) => (
            <button
              key={preset.value}
              type="button"
              title={preset.name}
              aria-label={`Text color ${preset.name}`}
              className={`swatch-btn ${card.textColor.toLowerCase() === preset.value.toLowerCase() ? 'is-selected' : ''}`}
              style={{ backgroundColor: preset.value }}
              onClick={() => onUpdate({ textColor: preset.value })}
            />
          ))}
        </div>
      </div>

      <div className="editor-field">
        <div className="slider-head">
          <label htmlFor="typo-accent-color">Foil &amp; Accent Color</label>
          <input
            id="typo-accent-color"
            type="color"
            value={card.accentColor}
            onChange={(e) => onUpdate({ accentColor: e.target.value })}
            aria-label="Custom accent color picker"
          />
        </div>
        <div className="swatch-row">
          {ACCENT_COLOR_PRESETS.map((preset) => (
            <button
              key={preset.value}
              type="button"
              title={preset.name}
              aria-label={`Accent color ${preset.name}`}
              className={`swatch-btn ${card.accentColor.toLowerCase() === preset.value.toLowerCase() ? 'is-selected' : ''}`}
              style={{ backgroundColor: preset.value }}
              onClick={() => onUpdate({ accentColor: preset.value })}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
