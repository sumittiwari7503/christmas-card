import { CARD_TEMPLATES } from '../../data/templates';
import { CardOrientation, ChristmasCard, TemplateId } from '../../types/card';

interface PersonalizationPanelProps {
  card: ChristmasCard;
  onUpdate: (patch: Partial<ChristmasCard>) => void;
  onSwitchTemplate: (templateId: TemplateId) => void;
}

export function PersonalizationPanel({
  card,
  onUpdate,
  onSwitchTemplate,
}: PersonalizationPanelProps) {
  return (
    <div className="editor-panel-stack">
      <div className="editor-field">
        <label htmlFor="tpl-switcher">Template Design</label>
        <select
          id="tpl-switcher"
          value={card.templateId}
          onChange={(e) => onSwitchTemplate(e.target.value as TemplateId)}
        >
          {CARD_TEMPLATES.map((tpl) => (
            <option key={tpl.id} value={tpl.id}>
              {tpl.name} ({tpl.category})
            </option>
          ))}
        </select>
        <span className="field-hint">Switching preserves your names, greeting, and photo.</span>
      </div>

      <div className="editor-field">
        <span className="editor-label">Card Orientation</span>
        <div className="segmented-control">
          {(['portrait', 'landscape'] as CardOrientation[]).map((ori) => (
            <button
              key={ori}
              type="button"
              className={`seg-btn ${card.orientation === ori ? 'is-active' : ''}`}
              onClick={() => onUpdate({ orientation: ori })}
            >
              {ori === 'portrait' ? '5 × 7 Portrait' : '7 × 5 Landscape'}
            </button>
          ))}
        </div>
      </div>

      <div className="editor-field">
        <label htmlFor="card-recipient">Recipient Name(s)</label>
        <input
          id="card-recipient"
          type="text"
          maxLength={80}
          placeholder="e.g., Dear Emma & Liam"
          value={card.recipient}
          onChange={(e) => onUpdate({ recipient: e.target.value })}
        />
      </div>

      <div className="editor-field">
        <label htmlFor="card-heading">Main Heading</label>
        <input
          id="card-heading"
          type="text"
          maxLength={70}
          placeholder="e.g., Merry Christmas"
          value={card.heading}
          onChange={(e) => onUpdate({ heading: e.target.value })}
        />
      </div>

      <div className="editor-field">
        <label htmlFor="card-message">Greeting Message</label>
        <textarea
          id="card-message"
          rows={4}
          maxLength={380}
          placeholder="Write your heartfelt holiday message..."
          value={card.message}
          onChange={(e) => onUpdate({ message: e.target.value })}
        />
        <span className="field-hint">{card.message.length}/380 characters</span>
      </div>

      <div className="editor-two-col">
        <div className="editor-field">
          <label htmlFor="card-footer">Closing Line</label>
          <input
            id="card-footer"
            type="text"
            maxLength={60}
            value={card.footer}
            onChange={(e) => onUpdate({ footer: e.target.value })}
          />
        </div>
        <div className="editor-field">
          <label htmlFor="card-year">Year</label>
          <input
            id="card-year"
            type="text"
            maxLength={10}
            value={card.year}
            onChange={(e) => onUpdate({ year: e.target.value })}
          />
        </div>
      </div>

      <div className="editor-field">
        <label htmlFor="card-sender">Sender Name / Signature</label>
        <input
          id="card-sender"
          type="text"
          maxLength={70}
          placeholder="e.g., The Anderson Family"
          value={card.sender}
          onChange={(e) => onUpdate({ sender: e.target.value })}
        />
      </div>
    </div>
  );
}
