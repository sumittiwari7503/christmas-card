import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { RecipientCardView } from './components/RecipientCardView';
import { TemplateGallery } from './components/TemplateGallery';
import { CardEditor } from './components/editor/CardEditor';
import { useCardStudio } from './hooks/useCardStudio';
import { AppView, TemplateCategory, TemplateId } from './types/card';
import { parseSharedCardFromUrl } from './utils/shareLink';

interface ToastItem {
  id: number;
  message: string;
  kind: 'success' | 'error';
}

export function App() {
  const [sharedCardOnLoad] = useState(() => parseSharedCardFromUrl(window.location.search));
  const [view, setView] = useState<AppView>(() => (sharedCardOnLoad ? 'recipient' : 'landing'));
  const [galleryCategory, setGalleryCategory] = useState<TemplateCategory>('All');
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const {
    card,
    updateCard,
    switchTemplate,
    undo,
    redo,
    canUndo,
    canRedo,
    resetCustomization,
    saveDraft,
    restoreDraft,
    hasSavedDraft,
    lastSavedAt,
  } = useCardStudio('luxury-gold');

  // If opened from a ?card=... share link, hydrate the studio state once on mount
  useEffect(() => {
    if (sharedCardOnLoad) {
      updateCard(sharedCardOnLoad, false);
    }
  }, [sharedCardOnLoad, updateCard]);

  const notify = useCallback((message: string, kind: 'success' | 'error' = 'success') => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev.slice(-2), { id, message, kind }]);
  }, []);

  useEffect(() => {
    if (toasts.length === 0) return;
    const timer = window.setTimeout(() => {
      setToasts((prev) => prev.slice(1));
    }, 3800);
    return () => window.clearTimeout(timer);
  }, [toasts]);

  const handleStartDesigning = (templateId?: TemplateId) => {
    if (templateId) {
      switchTemplate(templateId, false);
    }
    setView('editor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCustomizeFromGallery = (templateId: TemplateId) => {
    switchTemplate(templateId, true);
    setView('editor');
    notify('Template loaded — your personal text was preserved.');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBrowseCategory = (category: TemplateCategory) => {
    setGalleryCategory(category);
    setView('gallery');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveDraft = () => {
    const res = saveDraft();
    if (res.ok) {
      notify('Draft saved locally in your browser.');
    } else {
      notify(res.error ?? 'Could not save draft.', 'error');
    }
  };

  const handleRestoreDraft = () => {
    const restored = restoreDraft();
    if (restored) {
      setView('editor');
      notify('Saved draft restored.');
    } else {
      notify('No saved draft found.', 'error');
    }
  };

  const handleReset = () => {
    resetCustomization();
    notify('Card reset to template defaults.');
  };

  return (
    <div className="studio-root">
      {view !== 'recipient' && (
        <Header
          currentView={view}
          onNavigate={setView}
          hasSavedDraft={hasSavedDraft}
          onRestoreDraft={handleRestoreDraft}
        />
      )}

      {view === 'recipient' && (
        <RecipientCardView
          card={card}
          onToggleAnimations={() => updateCard({ animationsEnabled: !card.animationsEnabled })}
          onOpenStudio={() => {
            if (window.location.search) {
              window.history.replaceState({}, '', window.location.pathname);
            }
            setView('editor');
          }}
        />
      )}

      {view === 'landing' && (
        <LandingPage
          onStartDesigning={handleStartDesigning}
          onBrowseCategory={handleBrowseCategory}
        />
      )}

      {view === 'gallery' && (
        <TemplateGallery
          activeCategory={galleryCategory}
          onSelectCategory={setGalleryCategory}
          onCustomizeTemplate={handleCustomizeFromGallery}
          selectedTemplateId={card.templateId}
        />
      )}

      {view === 'editor' && (
        <CardEditor
          card={card}
          onUpdate={updateCard}
          onSwitchTemplate={(id) => {
            switchTemplate(id, true);
            notify('Template switched.');
          }}
          onUndo={undo}
          onRedo={redo}
          canUndo={canUndo}
          canRedo={canRedo}
          onReset={handleReset}
          onSaveDraft={handleSaveDraft}
          onRestoreDraft={handleRestoreDraft}
          hasSavedDraft={hasSavedDraft}
          lastSavedAt={lastSavedAt}
          onOpenGallery={() => setView('gallery')}
          onOpenRecipientPreview={() => setView('recipient')}
          onNotify={notify}
        />
      )}

      {toasts.length > 0 && (
        <div
          className="toast-region no-print"
          role="status"
          aria-live="polite"
          style={{
            position: 'fixed',
            right: 20,
            bottom: 20,
            zIndex: 100,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            maxWidth: 360,
          }}
        >
          {toasts.map((toast) => (
            <div
              key={toast.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '12px 14px',
                borderRadius: 12,
                background: toast.kind === 'error' ? '#7f1d32' : '#0b3b2c',
                color: '#fbfaf7',
                border: '1px solid rgba(212, 175, 55, 0.45)',
                boxShadow: '0 14px 36px rgba(0,0,0,0.22)',
                fontSize: 13.5,
                fontWeight: 500,
              }}
            >
              {toast.kind === 'error' ? (
                <AlertCircle size={17} style={{ flexShrink: 0, color: '#fda4af' }} />
              ) : (
                <CheckCircle2 size={17} style={{ flexShrink: 0, color: '#e6c86e' }} />
              )}
              <span style={{ flex: 1 }}>{toast.message}</span>
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: '#fbfaf7',
                  padding: 2,
                  opacity: 0.75,
                }}
              >
                <X size={15} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
