import { useRef, useState } from 'react';
import {
  Download,
  History,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  Palette,
  PenLine,
  Redo2,
  RotateCcw,
  Save,
  Sparkles,
  Type,
  Undo2,
  Wand2,
} from 'lucide-react';
import { TEMPLATE_BY_ID } from '../../data/templates';
import { CardRenderer } from '../../templates/CardRenderer';
import { ChristmasCard, EditorTab, TemplateId } from '../../types/card';
import { AnimationControls } from './AnimationControls';
import { BackgroundEditor } from './BackgroundEditor';
import './CardEditor.css';
import { ExportPanel } from './ExportPanel';
import { PersonalizationPanel } from './PersonalizationPanel';
import { PhotoUploader } from './PhotoUploader';
import { TypographyEditor } from './TypographyEditor';

interface CardEditorProps {
  card: ChristmasCard;
  onUpdate: (patch: Partial<ChristmasCard>) => void;
  onSwitchTemplate: (templateId: TemplateId) => void;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onReset: () => void;
  onSaveDraft: () => void;
  onRestoreDraft: () => void;
  hasSavedDraft: boolean;
  lastSavedAt: string | null;
  onOpenGallery: () => void;
  onOpenRecipientPreview: () => void;
  onNotify: (message: string, kind?: 'success' | 'error') => void;
}

const TABS: { id: EditorTab; label: string; icon: typeof PenLine }[] = [
  { id: 'personalize', label: 'Text', icon: PenLine },
  { id: 'typography', label: 'Style', icon: Type },
  { id: 'background', label: 'Canvas', icon: Palette },
  { id: 'photo', label: 'Photo', icon: ImageIcon },
  { id: 'decorations', label: 'Decor', icon: Layers },
  { id: 'animations', label: 'Motion', icon: Wand2 },
  { id: 'export', label: 'Export', icon: Download },
];

export function CardEditor({
  card,
  onUpdate,
  onSwitchTemplate,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  onReset,
  onSaveDraft,
  onRestoreDraft,
  hasSavedDraft,
  lastSavedAt,
  onOpenGallery,
  onOpenRecipientPreview,
  onNotify,
}: CardEditorProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>('personalize');
  const [previewZoom, setPreviewZoom] = useState<number>(1);
  const cardRef = useRef<HTMLDivElement>(null);

  const templateMeta = TEMPLATE_BY_ID[card.templateId];

  return (
    <div className="editor-shell">
      {/* Studio Action Toolbar */}
      <div className="editor-toolbar no-print">
        <div className="toolbar-group">
          <span className="toolbar-template-pill">
            <Sparkles size={14} />
            <span>{templateMeta.name}</span>
          </span>
          <button type="button" className="tool-btn" onClick={onOpenGallery}>
            <LayoutGrid size={14} />
            <span>Switch Template</span>
          </button>
        </div>

        <div className="toolbar-group">
          <button
            type="button"
            className="tool-btn"
            onClick={onUndo}
            disabled={!canUndo}
            title="Undo (Ctrl/Cmd+Z)"
          >
            <Undo2 size={14} />
            <span>Undo</span>
          </button>
          <button
            type="button"
            className="tool-btn"
            onClick={onRedo}
            disabled={!canRedo}
            title="Redo (Ctrl/Cmd+Shift+Z)"
          >
            <Redo2 size={14} />
            <span>Redo</span>
          </button>
          <button type="button" className="tool-btn" onClick={onReset}>
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>
          {hasSavedDraft && (
            <button type="button" className="tool-btn" onClick={onRestoreDraft}>
              <History size={14} />
              <span>Restore</span>
            </button>
          )}
          <button type="button" className="tool-btn is-save" onClick={onSaveDraft}>
            <Save size={14} />
            <span>Save Draft</span>
          </button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="editor-layout">
        <aside className="editor-sidebar no-print" aria-label="Card customization controls">
          <div className="editor-tabs" role="tablist">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={activeTab === id}
                className={`editor-tab-btn ${activeTab === id ? 'is-active' : ''}`}
                onClick={() => setActiveTab(id)}
              >
                <Icon size={16} />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="editor-sidebar-body">
            {activeTab === 'personalize' && (
              <PersonalizationPanel
                card={card}
                onUpdate={onUpdate}
                onSwitchTemplate={onSwitchTemplate}
              />
            )}
            {activeTab === 'typography' && (
              <TypographyEditor card={card} onUpdate={onUpdate} />
            )}
            {activeTab === 'background' && (
              <BackgroundEditor card={card} onUpdate={onUpdate} />
            )}
            {activeTab === 'photo' && (
              <PhotoUploader card={card} onUpdate={onUpdate} onNotify={onNotify} />
            )}
            {activeTab === 'decorations' && (
              <AnimationControls card={card} onUpdate={onUpdate} mode="decorations" />
            )}
            {activeTab === 'animations' && (
              <AnimationControls card={card} onUpdate={onUpdate} mode="animations" />
            )}
            {activeTab === 'export' && (
              <ExportPanel
                card={card}
                cardElementRef={cardRef}
                onNotify={onNotify}
                onOpenRecipientPreview={onOpenRecipientPreview}
              />
            )}
          </div>
        </aside>

        {/* Live Card Preview */}
        <section className="preview-stage" aria-label="Live card preview">
          <div className="preview-chrome no-print">
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              <span className="preview-pill">
                {card.orientation === 'landscape' ? '7 × 5 Landscape' : '5 × 7 Portrait'}
              </span>
              {lastSavedAt && (
                <span className="preview-pill">
                  Draft saved {new Date(lastSavedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              )}
            </div>

            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <button
                type="button"
                className="tool-btn"
                onClick={() => onUpdate({ animationsEnabled: !card.animationsEnabled })}
              >
                <Wand2 size={14} />
                <span>{card.animationsEnabled ? 'Animations: On' : 'Animations: Off'}</span>
              </button>
              <div className="segmented-control" style={{ background: 'rgba(255,255,255,0.85)' }}>
                {[0.85, 1, 1.12].map((z) => (
                  <button
                    key={z}
                    type="button"
                    className={`seg-btn ${previewZoom === z ? 'is-active' : ''}`}
                    onClick={() => setPreviewZoom(z)}
                    style={{ padding: '4px 8px', fontSize: 11.5 }}
                  >
                    {Math.round(z * 100)}%
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div
            className="preview-card-holder"
            style={{
              transform: `scale(${previewZoom})`,
              transformOrigin: 'top center',
            }}
          >
            <CardRenderer card={card} cardRef={cardRef} />
          </div>
        </section>
      </div>
    </div>
  );
}
