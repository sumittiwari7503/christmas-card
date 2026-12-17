import { useState } from 'react';
import { History, Menu, Sparkles, X } from 'lucide-react';
import { AppView } from '../types/card';
import './Header.css';

interface HeaderProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  hasSavedDraft: boolean;
  onRestoreDraft: () => void;
}

export function Header({
  currentView,
  onNavigate,
  hasSavedDraft,
  onRestoreDraft,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (view: AppView) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  return (
    <header className="studio-header no-print">
      <div className="studio-header-inner">
        <button
          type="button"
          className="brand-mark"
          onClick={() => handleNav('landing')}
          aria-label="Christmas Card Studio Home"
        >
          <span className="brand-emblem" aria-hidden="true">
            <Sparkles size={18} />
          </span>
          <span>
            <span className="brand-title" style={{ display: 'block' }}>
              Christmas Card Studio
            </span>
            <span className="brand-subtitle" style={{ display: 'block' }}>
              Bespoke Holiday Atelier
            </span>
          </span>
        </button>

        <nav className={`header-nav ${mobileMenuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          <button
            type="button"
            className={`nav-link-btn ${currentView === 'landing' ? 'is-active' : ''}`}
            onClick={() => handleNav('landing')}
          >
            Home
          </button>
          <button
            type="button"
            className={`nav-link-btn ${currentView === 'gallery' ? 'is-active' : ''}`}
            onClick={() => handleNav('gallery')}
          >
            Templates
          </button>
          <button
            type="button"
            className={`nav-link-btn ${currentView === 'editor' ? 'is-active' : ''}`}
            onClick={() => handleNav('editor')}
          >
            Card Studio
          </button>
        </nav>

        <div className="header-actions">
          {hasSavedDraft && (
            <button
              type="button"
              className="header-draft-btn"
              onClick={onRestoreDraft}
              title="Restore saved draft"
            >
              <History size={15} />
              <span>Restore Draft</span>
            </button>
          )}
          <button
            type="button"
            className="header-cta-btn"
            onClick={() => handleNav('editor')}
          >
            <Sparkles size={15} />
            <span>Start Designing</span>
          </button>
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
