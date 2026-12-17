import {
  ArrowRight,
  CheckCircle2,
  Code2,
  FileText,
  Image as ImageIcon,
  Palette,
  Printer,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { createCardFromTemplate } from '../hooks/useCardStudio';
import { CardRenderer } from '../templates/CardRenderer';
import { TemplateCategory, TemplateId } from '../types/card';
import './LandingPage.css';

interface LandingPageProps {
  onStartDesigning: (templateId?: TemplateId) => void;
  onBrowseCategory: (category: TemplateCategory) => void;
}

const CATEGORY_CARDS: {
  category: Exclude<TemplateCategory, 'All'>;
  title: string;
  desc: string;
  swatches: [string, string, string];
}[] = [
  {
    category: 'Luxury',
    title: 'Luxury Foil & Couture',
    desc: 'Parisian champagne foil, Venetian gold medallions, and royal emerald crests.',
    swatches: ['#062118', '#4A0D1B', '#D4AF37'],
  },
  {
    category: 'Celestial',
    title: 'Celestial & Rising Snow',
    desc: 'Aurora Borealis ribbons, Lapland starlight, and upward-floating snow magic.',
    swatches: ['#041C24', '#0C192C', '#7BF1A8'],
  },
  {
    category: 'Classic',
    title: 'Classic & Vintage Keepsakes',
    desc: 'Crimson velvet medallions, frosted alpine twilight, and wax-sealed post.',
    swatches: ['#5C1222', '#1B3B5A', '#EBDAC3'],
  },
  {
    category: 'Modern',
    title: 'Modern & Editorial',
    desc: 'Gallery linen minimalism and architectural malachite arches.',
    swatches: ['#FCFBF8', '#0D3D2E', '#DFC16D'],
  },
  {
    category: 'Photo',
    title: 'Family Photo Cards',
    desc: 'Curated gallery mats with arch, circular, and classic portrait frames.',
    swatches: ['#FAF7F0', '#0F4C3A', '#8A1C2E'],
  },
  {
    category: 'Illustrated',
    title: 'Storybook Illustrations',
    desc: 'Hand-crafted SVG holiday trees, wrapped gifts, and cozy glowing lights.',
    swatches: ['#F6EFE2', '#1B5E43', '#C23B3B'],
  },
  {
    category: 'Corporate',
    title: 'Corporate Greetings',
    desc: 'Executive landscape layouts with refined monograms for clients & teams.',
    swatches: ['#101720', '#1B2735', '#D4AF37'],
  },
];

export function LandingPage({ onStartDesigning, onBrowseCategory }: LandingPageProps) {
  const heroMain = createCardFromTemplate('luxury-gold');
  const heroLeft = createCardFromTemplate('classic-red');
  const heroRight = createCardFromTemplate('midnight-blue');

  return (
    <div className="landing-page">
      {/* Hero */}
      <section className="landing-hero">
        <div className="landing-hero-inner">
          <div>
            <span className="hero-eyebrow">
              <Sparkles size={13} />
              2026 Holiday Collection
            </span>
            <h1 className="hero-headline">
              Make Christmas <em>Personal.</em>
            </h1>
            <p className="hero-description">
              Craft heirloom-grade animated holiday greeting cards in minutes. Personalize
              every word, upload family portraits, tune snowfall and twinkling lights, then
              export as a standalone editable HTML keepsake, high-res PNG, or print-ready 5×7 PDF.
            </p>
            <div className="hero-cta-row">
              <button
                type="button"
                className="btn-gold-primary"
                onClick={() => onStartDesigning('luxury-gold')}
              >
                <span>Start Designing</span>
                <ArrowRight size={17} />
              </button>
              <button
                type="button"
                className="btn-ghost-light"
                onClick={() => onBrowseCategory('All')}
              >
                <span>Browse 120 Templates</span>
              </button>
            </div>
            <div className="hero-trust-row">
              <span className="hero-trust-item">
                <CheckCircle2 size={15} /> No account required
              </span>
              <span className="hero-trust-item">
                <CheckCircle2 size={15} /> Offline editable HTML export
              </span>
              <span className="hero-trust-item">
                <CheckCircle2 size={15} /> 300 DPI Print &amp; 5×7 PDF
              </span>
            </div>
          </div>

          <div className="hero-showcase" aria-label="Live card previews">
            <div
              className="hero-mockup-back"
              onClick={() => onStartDesigning('classic-red')}
              style={{ cursor: 'pointer' }}
            >
              <CardRenderer card={heroLeft} compact />
            </div>
            <div
              className="hero-mockup-front"
              onClick={() => onStartDesigning('luxury-gold')}
              style={{ cursor: 'pointer' }}
            >
              <CardRenderer card={heroMain} compact />
            </div>
            <div
              className="hero-mockup-side"
              onClick={() => onStartDesigning('midnight-blue')}
              style={{ cursor: 'pointer' }}
            >
              <CardRenderer card={heroRight} compact />
            </div>
          </div>
        </div>
      </section>

      {/* Template Categories */}
      <section className="landing-section">
        <div className="section-header">
          <div>
            <div className="section-kicker">Curated Global Styles</div>
            <h2 className="section-title">120 Distinct World-Class Compositions</h2>
            <p className="section-subtitle">
              Inspired by Paris, Vienna, Tokyo, St. Moritz, and Lapland — featuring custom SVG
              artwork, rising &amp; falling snowfall animations, and tailored typography.
            </p>
          </div>
          <button
            type="button"
            className="header-draft-btn"
            onClick={() => onBrowseCategory('All')}
          >
            <span>Explore Full Gallery</span>
            <ArrowRight size={15} />
          </button>
        </div>

        <div className="category-grid">
          {CATEGORY_CARDS.map((item) => (
            <button
              key={item.category}
              type="button"
              className="category-card"
              onClick={() => onBrowseCategory(item.category)}
            >
              <div className="category-swatch-row" aria-hidden="true">
                {item.swatches.map((hex) => (
                  <span
                    key={hex}
                    className="category-swatch"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <span className="category-card-link">
                View {item.category} cards <ArrowRight size={14} />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="how-band">
        <div className="landing-section">
          <div className="section-header">
            <div>
              <div className="section-kicker">Effortless Workflow</div>
              <h2 className="section-title">From Blank Canvas to Keepsake in 4 Steps</h2>
            </div>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Choose a Design</h3>
              <p>
                Pick from 120 handcrafted luxury, celestial, classic, photo, illustrated, and
                corporate holiday templates.
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h3>Personalize &amp; Style</h3>
              <p>
                Edit names, greetings, fonts, colors, and upload a family photo with live
                focal positioning.
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Animate the Magic</h3>
              <p>
                Toggle gentle falling snow, twinkling stars, swaying ornaments, and glowing
                string lights.
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">4</div>
              <h3>Export Anywhere</h3>
              <p>
                Download an independent editable HTML card, crisp PNG, 5×7 print PDF, or
                print directly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="landing-section">
        <div className="section-header">
          <div>
            <div className="section-kicker">Built for Creators &amp; Families</div>
            <h2 className="section-title">Studio-Grade Features, Zero Complexity</h2>
          </div>
        </div>

        <div className="features-grid">
          <div className="feature-tile">
            <div className="feature-icon">
              <Code2 size={20} />
            </div>
            <h3>Standalone Editable HTML</h3>
            <p>
              Export a single self-contained HTML file with embedded photos, CSS animations,
              and built-in editing controls that runs offline in any browser.
            </p>
          </div>
          <div className="feature-tile">
            <div className="feature-icon">
              <ImageIcon size={20} />
            </div>
            <h3>Photo Frame &amp; Crop Studio</h3>
            <p>
              Upload portraits securely in-browser, choose arch, circle, or classic frames,
              and fine-tune zoom and focal point instantly.
            </p>
          </div>
          <div className="feature-tile">
            <div className="feature-icon">
              <Palette size={20} />
            </div>
            <h3>Full Typography &amp; Palette</h3>
            <p>
              Pair Cormorant Garamond, Playfair Display, Great Vibes, or Cinzel with custom
              colors, letter spacing, gradients, and SVG patterns.
            </p>
          </div>
          <div className="feature-tile">
            <div className="feature-icon">
              <Wand2 size={20} />
            </div>
            <h3>Lightweight CSS Animations</h3>
            <p>
              Smooth GPU-friendly snowfall, twinkling stars, and festoon lights with speed,
              intensity, and reduced-motion accessibility support.
            </p>
          </div>
          <div className="feature-tile">
            <div className="feature-icon">
              <FileText size={20} />
            </div>
            <h3>Print-Ready 5×7 PDF &amp; PNG</h3>
            <p>
              Generate 300 DPI print-ready 5×7 portrait or 7×5 landscape PDFs and crisp
              high-resolution PNGs with zero editor UI clutter.
            </p>
          </div>
          <div className="feature-tile">
            <div className="feature-icon">
              <Printer size={20} />
            </div>
            <h3>Local Drafts &amp; Undo/Redo</h3>
            <p>
              Switch templates without losing your greeting text, undo/redo up to 40 steps,
              and save or restore drafts privately in your browser.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="studio-footer no-print">
        <div className="studio-footer-inner">
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: '#FBF6E6', fontWeight: 700 }}>
              Christmas Card Studio
            </div>
            <div style={{ fontSize: 13, opacity: 0.75, marginTop: 4 }}>
              Premium Animated &amp; Personalized Greeting Card Builder • Runs 100% client-side
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <button
              type="button"
              className="btn-ghost-light"
              onClick={() => onBrowseCategory('All')}
            >
              Templates
            </button>
            <button
              type="button"
              className="btn-gold-primary"
              onClick={() => onStartDesigning('luxury-gold')}
            >
              Open Studio
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
