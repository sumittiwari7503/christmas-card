import { useEffect, useMemo, useState } from 'react';
import { Eye, Search, Sparkles, ArrowUpCircle, X } from 'lucide-react';
import { CARD_TEMPLATES } from '../data/templates';
import { createCardFromTemplate } from '../hooks/useCardStudio';
import { CardRenderer } from '../templates/CardRenderer';
import { CardTemplateMeta, TemplateCategory, TemplateId } from '../types/card';
import './TemplateGallery.css';

interface TemplateGalleryProps {
  activeCategory: TemplateCategory;
  onSelectCategory: (category: TemplateCategory) => void;
  onCustomizeTemplate: (templateId: TemplateId) => void;
  selectedTemplateId: TemplateId;
}

const CATEGORIES: TemplateCategory[] = [
  'All',
  'Luxury',
  'Celestial',
  'Classic',
  'Modern',
  'Photo',
  'Illustrated',
  'Corporate',
];

const PAGE_SIZE = 24;

export function TemplateGallery({
  activeCategory,
  onSelectCategory,
  onCustomizeTemplate,
  selectedTemplateId,
}: TemplateGalleryProps) {
  const [previewTemplate, setPreviewTemplate] = useState<CardTemplateMeta | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [risingOnly, setRisingOnly] = useState(false);
  const [animatedOnly, setAnimatedOnly] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [activeCategory, searchQuery, risingOnly, animatedOnly]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: CARD_TEMPLATES.length };
    for (const tpl of CARD_TEMPLATES) {
      counts[tpl.category] = (counts[tpl.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredTemplates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CARD_TEMPLATES.filter((t) => {
      if (activeCategory !== 'All' && t.category !== activeCategory) return false;
      if (risingOnly && t.defaultSnowDirection !== 'up') return false;
      if (animatedOnly && !t.defaultAnimationsEnabled) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        (t.regionTag?.toLowerCase().includes(q) ?? false) ||
        t.defaultTheme.toLowerCase().includes(q) ||
        t.tagline.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery, risingOnly, animatedOnly]);

  const visibleTemplates = useMemo(
    () => filteredTemplates.slice(0, visibleCount),
    [filteredTemplates, visibleCount],
  );

  const clearFilters = () => {
    setSearchQuery('');
    setRisingOnly(false);
    setAnimatedOnly(false);
    onSelectCategory('All');
  };

  return (
    <section className="gallery-page">
      <div className="gallery-hero">
        <div>
          <div className="section-kicker">Global Luxury Collection</div>
          <h1 className="section-title">Explore {CARD_TEMPLATES.length} World-Class Card Designs</h1>
          <p className="section-subtitle">
            Curated designs inspired by Paris, Vienna, Tokyo, St. Moritz, Lapland, and New York —
            featuring downward snowfall, upward rising snow magic, and heirloom photo frames.
          </p>
        </div>
      </div>

      <div className="gallery-controls-bar">
        <div className="gallery-search-wrap">
          <Search size={16} className="gallery-search-icon" />
          <input
            type="search"
            className="gallery-search-input"
            placeholder="Search by city, theme, or style (e.g. Paris, Gold, Aurora)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search templates"
          />
        </div>

        <div className="gallery-quick-toggles">
          <button
            type="button"
            className={`filter-pill ${risingOnly ? 'is-active' : ''}`}
            onClick={() => setRisingOnly((v) => !v)}
          >
            <ArrowUpCircle size={13} style={{ display: 'inline', marginRight: 5, verticalAlign: '-2px' }} />
            Rising Snowfall
          </button>
          <button
            type="button"
            className={`filter-pill ${animatedOnly ? 'is-active' : ''}`}
            onClick={() => setAnimatedOnly((v) => !v)}
          >
            <Sparkles size={13} style={{ display: 'inline', marginRight: 5, verticalAlign: '-2px' }} />
            Animated Only
          </button>
        </div>
      </div>

      <div className="gallery-filters" role="tablist" aria-label="Filter templates by category">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={activeCategory === category}
            className={`filter-pill ${activeCategory === category ? 'is-active' : ''}`}
            onClick={() => onSelectCategory(category)}
          >
            {category} ({categoryCounts[category] ?? 0})
          </button>
        ))}
      </div>

      <div className="gallery-count-meta">
        Showing {visibleTemplates.length} of {filteredTemplates.length} matching templates
      </div>

      {filteredTemplates.length === 0 ? (
        <div className="gallery-empty-box">
          <h3 style={{ margin: '0 0 8px', fontSize: 26, color: 'var(--color-emerald-950)' }}>
            No matching templates found
          </h3>
          <p style={{ margin: '0 0 16px', color: 'var(--color-ink-500)' }}>
            Try clearing your search or toggling off one of the motion filters.
          </p>
          <button type="button" className="btn-primary-studio" onClick={clearFilters}>
            Clear All Filters
          </button>
        </div>
      ) : (
        <>
          <div className="gallery-grid">
            {visibleTemplates.map((tpl) => {
              const previewCard = createCardFromTemplate(tpl.id);
              const isCurrent = tpl.id === selectedTemplateId;
              const badgeLabel =
                tpl.badge ?? (tpl.defaultSnowDirection === 'up' ? 'Rising Snow' : undefined);
              return (
                <article key={tpl.id} className="template-card">
                  <div className="template-thumb-stage">
                    {badgeLabel && <span className="template-badge">{badgeLabel}</span>}
                    <div
                      className={`template-thumb-wrap ${
                        tpl.defaultOrientation === 'landscape' ? 'is-landscape-thumb' : ''
                      }`}
                    >
                      <CardRenderer card={previewCard} compact />
                    </div>
                  </div>

                  <div className="template-meta">
                    <div className="template-meta-top">
                      <span className="template-category-tag">
                        {tpl.category}
                        {tpl.regionTag ? ` · ${tpl.regionTag}` : ''}
                      </span>
                      <div className="category-swatch-row" aria-hidden="true">
                        {tpl.previewSwatches.map((hex) => (
                          <span
                            key={hex}
                            className="category-swatch"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>

                    <h3>{tpl.name}</h3>
                    <p>{tpl.tagline}</p>

                    <div className="template-actions">
                      <button
                        type="button"
                        className="btn-outline-studio"
                        onClick={() => setPreviewTemplate(tpl)}
                      >
                        <Eye size={14} />
                        <span>Preview</span>
                      </button>
                      <button
                        type="button"
                        className="btn-primary-studio"
                        onClick={() => onCustomizeTemplate(tpl.id)}
                      >
                        <Sparkles size={14} />
                        <span>{isCurrent ? 'Edit Current' : 'Customize'}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {visibleCount < filteredTemplates.length && (
            <div className="gallery-load-more">
              <button
                type="button"
                className="btn-primary-studio"
                style={{ flex: 'none', padding: '12px 24px' }}
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              >
                Load More (+{Math.min(PAGE_SIZE, filteredTemplates.length - visibleCount)})
              </button>
              <button
                type="button"
                className="btn-outline-studio"
                style={{ flex: 'none', padding: '12px 20px' }}
                onClick={() => setVisibleCount(filteredTemplates.length)}
              >
                Show All ({filteredTemplates.length})
              </button>
            </div>
          )}
        </>
      )}

      {previewTemplate && (
        <div
          className="preview-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-modal-title"
          onClick={() => setPreviewTemplate(null)}
        >
          <div className="preview-modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="preview-modal-canvas">
              <CardRenderer card={createCardFromTemplate(previewTemplate.id)} />
            </div>
            <div className="preview-modal-info">
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="template-category-tag">
                    {previewTemplate.category}
                    {previewTemplate.regionTag ? ` · ${previewTemplate.regionTag}` : ''}
                  </span>
                  <button
                    type="button"
                    aria-label="Close preview"
                    className="btn-outline-studio"
                    style={{ flex: 'none', padding: 7 }}
                    onClick={() => setPreviewTemplate(null)}
                  >
                    <X size={16} />
                  </button>
                </div>
                <h2
                  id="preview-modal-title"
                  style={{ fontSize: 32, margin: '8px 0 10px', color: 'var(--color-emerald-950)' }}
                >
                  {previewTemplate.name}
                </h2>
                <p style={{ color: 'var(--color-ink-700)', fontSize: 15, margin: '0 0 16px' }}>
                  {previewTemplate.description}
                </p>
                <div style={{ fontSize: 13, color: 'var(--color-ink-500)' }}>
                  <div>
                    <strong>Default Font:</strong> {previewTemplate.defaultFontFamily}
                  </div>
                  <div style={{ marginTop: 4 }}>
                    <strong>Orientation:</strong>{' '}
                    {previewTemplate.defaultOrientation === 'landscape' ? '7 × 5 Landscape' : '5 × 7 Portrait'}
                  </div>
                  <div style={{ marginTop: 4 }}>
                    <strong>Snowfall Motion:</strong>{' '}
                    {previewTemplate.defaultSnowDirection === 'up'
                      ? 'Rising Upward Magic'
                      : previewTemplate.defaultSnowDirection === 'swirl'
                        ? 'Magical Swirl'
                        : 'Gentle Falling Snow'}
                  </div>
                  <div style={{ marginTop: 4 }}>
                    <strong>Theme:</strong> {previewTemplate.defaultTheme}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 10 }}>
                <button
                  type="button"
                  className="btn-outline-studio"
                  onClick={() => setPreviewTemplate(null)}
                >
                  Back to Gallery
                </button>
                <button
                  type="button"
                  className="btn-primary-studio"
                  onClick={() => {
                    const id = previewTemplate.id;
                    setPreviewTemplate(null);
                    onCustomizeTemplate(id);
                  }}
                >
                  <Sparkles size={15} />
                  <span>Customize This Card</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
