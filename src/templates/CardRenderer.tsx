import { CSSProperties } from 'react';
import { ChristmasCard } from '../types/card';
import { sanitizeCssValue, isSafeImageDataUrl } from '../utils/sanitizers';
import { CardDecorations } from './decorations';
import { MotifArtwork } from './motifs';
import { CardPatternOverlay } from './patterns';
import './cardRenderer.css';

interface CardRendererProps {
  card: ChristmasCard;
  compact?: boolean;
  forExport?: boolean;
  cardRef?: React.RefObject<HTMLDivElement>;
}

export function CardRenderer({
  card,
  compact = false,
  forExport = false,
  cardRef,
}: CardRendererProps) {
  const scale = compact ? 0.52 : 1;
  const baseFontSize = Math.max(8, Math.round(card.fontSize * scale));
  const headingSize = Math.round(baseFontSize * 1.95);
  const accent = sanitizeCssValue(card.accentColor, '#D4AF37');
  const textColor = sanitizeCssValue(card.textColor, '#FBF6E6');

  const resolvedBackground = (() => {
    if (card.backgroundMode === 'image' && isSafeImageDataUrl(card.backgroundImage)) {
      return `linear-gradient(rgba(10,16,20,0.42), rgba(10,16,20,0.48)), url("${card.backgroundImage}") center/cover no-repeat`;
    }
    return sanitizeCssValue(card.background, '#0B3B2C');
  })();

  const fontStack = `'${card.fontFamily}', Georgia, serif`;
  const speedClass = `card-anim-speed-${card.animationSpeed}`;
  const animClass = card.animationsEnabled && !forExport ? 'ccs-animated' : '';
  const orientClass = card.orientation === 'landscape' ? 'is-landscape' : 'is-portrait';

  const containerStyle: CSSProperties = {
    background: resolvedBackground,
    color: textColor,
    fontFamily: fontStack,
    textAlign: card.textAlign,
    letterSpacing: `${card.letterSpacing}em`,
    lineHeight: card.lineHeight,
    padding: compact ? '14px' : '24px',
  };

  const hasPhoto = isSafeImageDataUrl(card.photo);

  const renderPhotoElement = (sizeStyle: CSSProperties, borderColor = accent) => {
    if (!hasPhoto) return null;
    return (
      <div
        className={`ccs-photo-box shape-${card.photoShape}`}
        style={{
          border: `${compact ? 1.5 : 2.5}px solid ${borderColor}`,
          boxShadow: '0 8px 20px rgba(0,0,0,0.22)',
          ...sizeStyle,
        }}
      >
        <img
          src={card.photo}
          alt="Uploaded holiday memory"
          style={{
            objectPosition: `${card.photoPosX}% ${card.photoPosY}%`,
            transform: `scale(${card.photoZoom})`,
            transformOrigin: `${card.photoPosX}% ${card.photoPosY}%`,
          }}
        />
      </div>
    );
  };

  const renderTemplateBody = () => {
    switch (card.layoutArchetype) {
      case 'double-foil':
        return (
          <div
            style={{
              height: '100%',
              border: `1.5px solid ${accent}`,
              padding: compact ? 10 : 20,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              background: 'rgba(0,0,0,0.08)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: compact ? 4 : 6,
                border: `0.75px solid ${accent}66`,
                pointerEvents: 'none',
              }}
            />
            <div style={{ textAlign: 'center' }}>
              <MotifArtwork motifId={card.motifId} accentColor={accent} compact={compact} />
              <div
                style={{
                  fontSize: Math.max(7, Math.round(baseFontSize * 0.65)),
                  letterSpacing: '0.26em',
                  textTransform: 'uppercase',
                  color: accent,
                  marginTop: compact ? 2 : 4,
                }}
              >
                NOËL • {card.year}
              </div>
            </div>

            {hasPhoto && (
              <div style={{ display: 'flex', justifyContent: 'center', margin: compact ? '4px 0' : '8px 0' }}>
                {renderPhotoElement({
                  width: compact ? 74 : 138,
                  height: compact ? 58 : 114,
                })}
              </div>
            )}

            <div className="ccs-fade-text" style={{ padding: compact ? '4px 0' : '8px 6px' }}>
              <div
                style={{
                  fontSize: Math.max(7, Math.round(baseFontSize * 0.72)),
                  color: accent,
                  marginBottom: compact ? 2 : 6,
                  fontStyle: 'italic',
                }}
              >
                To {card.recipient}
              </div>
              <h2
                className="ccs-heading-text"
                style={{
                  fontSize: headingSize,
                  fontWeight: card.fontWeight,
                  color: textColor,
                  lineHeight: 1.12,
                }}
              >
                {card.heading}
              </h2>
              <div
                style={{
                  width: compact ? 32 : 56,
                  height: 1,
                  background: accent,
                  margin:
                    card.textAlign === 'center'
                      ? '8px auto'
                      : card.textAlign === 'right'
                        ? '8px 0 8px auto'
                        : '8px 0',
                  opacity: 0.85,
                }}
              />
              <p
                className="ccs-message-text"
                style={{
                  fontSize: Math.max(7.5, Math.round(baseFontSize * 0.86)),
                  opacity: 0.92,
                }}
              >
                {card.message}
              </p>
            </div>

            <div style={{ borderTop: `1px solid ${accent}44`, paddingTop: compact ? 5 : 10 }}>
              <div style={{ fontSize: Math.max(6.5, Math.round(baseFontSize * 0.68)), color: accent }}>
                {card.footer}
              </div>
              <div
                style={{
                  fontSize: Math.max(7.5, Math.round(baseFontSize * 0.82)),
                  fontWeight: 600,
                  marginTop: 2,
                }}
              >
                {card.sender}
              </div>
            </div>
          </div>
        );

      case 'classic-arch': {
        const innerText = card.textColor === '#FBF6E6' ? '#3B0A16' : textColor;
        return (
          <div
            className="tpl-classic-arch"
            style={{ color: innerText, padding: compact ? '12px 10px' : '26px 22px 18px' }}
          >
            <div style={{ textAlign: 'center' }}>
              <MotifArtwork motifId={card.motifId} accentColor="#8B1E2B" compact={compact} />
              <div
                style={{
                  fontSize: Math.max(6.5, Math.round(baseFontSize * 0.65)),
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: '#8B1E2B',
                  fontWeight: 600,
                  marginTop: 2,
                }}
              >
                {card.year} Holiday Edition
              </div>
            </div>

            {hasPhoto && (
              <div style={{ display: 'flex', justifyContent: 'center', margin: compact ? '4px 0' : '8px 0' }}>
                {renderPhotoElement(
                  {
                    width: compact ? 70 : 132,
                    height: compact ? 52 : 102,
                  },
                  '#8B1E2B',
                )}
              </div>
            )}

            <div className="ccs-fade-text">
              <div style={{ fontSize: Math.max(7, Math.round(baseFontSize * 0.72)), color: '#7F1D32', fontStyle: 'italic' }}>
                {card.recipient}
              </div>
              <h2
                className="ccs-heading-text"
                style={{
                  fontSize: Math.round(headingSize * 0.94),
                  fontWeight: card.fontWeight,
                  color: '#4A0D1B',
                  lineHeight: 1.12,
                  marginTop: 2,
                }}
              >
                {card.heading}
              </h2>
              <p
                className="ccs-message-text"
                style={{
                  fontSize: Math.max(7, Math.round(baseFontSize * 0.82)),
                  marginTop: compact ? 4 : 8,
                  color: '#3D1920',
                }}
              >
                {card.message}
              </p>
            </div>

            <div
              style={{
                background: '#6D162A',
                color: '#FBF6E6',
                borderRadius: 999,
                padding: compact ? '4px 10px' : '7px 16px',
                fontSize: Math.max(6.5, Math.round(baseFontSize * 0.72)),
                display: 'inline-flex',
                flexDirection: 'column',
                alignSelf: card.textAlign === 'left' ? 'flex-start' : card.textAlign === 'right' ? 'flex-end' : 'center',
                border: `1px solid ${accent}`,
              }}
            >
              <span>{card.footer}</span>
              <strong style={{ color: accent }}>{card.sender}</strong>
            </div>
          </div>
        );
      }

      case 'frosted-glass':
        return (
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span
                style={{
                  fontSize: Math.max(7, Math.round(baseFontSize * 0.65)),
                  letterSpacing: '0.2em',
                  color: accent,
                  textTransform: 'uppercase',
                }}
              >
                Winter {card.year}
              </span>
              <div
                className="ccs-float-motif"
                style={{
                  width: compact ? 22 : 36,
                  height: compact ? 22 : 36,
                  borderRadius: '50%',
                  background: `radial-gradient(circle, #FFFFFF 20%, ${accent}88 70%, transparent 100%)`,
                  boxShadow: `0 0 18px ${accent}66`,
                }}
              />
            </div>

            <div className="tpl-wonderland-glass ccs-fade-text" style={{ padding: compact ? '10px 10px' : '20px 18px' }}>
              {hasPhoto ? (
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: compact ? 6 : 10 }}>
                  {renderPhotoElement({
                    width: compact ? 66 : 124,
                    height: compact ? 48 : 94,
                  })}
                </div>
              ) : (
                <div style={{ marginBottom: compact ? 4 : 8 }}>
                  <MotifArtwork motifId={card.motifId} accentColor={accent} compact={compact} />
                </div>
              )}
              <div style={{ fontSize: Math.max(7, Math.round(baseFontSize * 0.72)), color: accent }}>
                {card.recipient}
              </div>
              <h2
                className="ccs-heading-text"
                style={{
                  fontSize: Math.round(headingSize * 0.88),
                  fontWeight: card.fontWeight,
                  lineHeight: 1.15,
                  margin: '4px 0',
                }}
              >
                {card.heading}
              </h2>
              <p className="ccs-message-text" style={{ fontSize: Math.max(7, Math.round(baseFontSize * 0.82)), opacity: 0.92 }}>
                {card.message}
              </p>
              <div style={{ marginTop: compact ? 6 : 12, fontSize: Math.max(6.5, Math.round(baseFontSize * 0.72)), color: accent }}>
                {card.footer} — <strong>{card.sender}</strong>
              </div>
            </div>

            <svg
              viewBox="0 0 400 72"
              preserveAspectRatio="none"
              style={{
                width: 'calc(100% + 48px)',
                marginLeft: -24,
                marginBottom: -24,
                height: compact ? 34 : 62,
                opacity: 0.75,
              }}
            >
              <path d="M0 72 L0 44 L55 18 L112 48 L178 12 L246 46 L316 20 L400 48 L400 72 Z" fill="#091829" />
              <path d="M0 72 L0 56 L82 32 L154 58 L234 28 L312 56 L400 36 L400 72 Z" fill="#06101D" />
            </svg>
          </div>
        );

      case 'swiss-editorial':
        return (
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: compact ? 6 : 14,
              borderLeft: `2px solid ${accent}`,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <MotifArtwork motifId={card.motifId} accentColor={accent} compact={compact} />
              <span
                style={{
                  fontSize: Math.max(7, Math.round(baseFontSize * 0.68)),
                  letterSpacing: '0.24em',
                  color: accent,
                  fontWeight: 600,
                }}
              >
                DEC {card.year}
              </span>
            </div>

            {hasPhoto && (
              <div style={{ display: 'flex', justifyContent: card.textAlign === 'left' ? 'flex-start' : 'center' }}>
                {renderPhotoElement({
                  width: compact ? 74 : 140,
                  height: compact ? 52 : 100,
                })}
              </div>
            )}

            <div className="ccs-fade-text">
              <div
                style={{
                  fontSize: Math.max(7, Math.round(baseFontSize * 0.72)),
                  textTransform: 'uppercase',
                  letterSpacing: '0.16em',
                  color: accent,
                  marginBottom: compact ? 3 : 6,
                }}
              >
                {card.recipient}
              </div>
              <h2
                className="ccs-heading-text"
                style={{
                  fontSize: Math.round(headingSize * 1.04),
                  fontWeight: card.fontWeight,
                  lineHeight: 1.08,
                }}
              >
                {card.heading}
              </h2>
              <p
                className="ccs-message-text"
                style={{
                  fontSize: Math.max(7.5, Math.round(baseFontSize * 0.85)),
                  marginTop: compact ? 5 : 12,
                  opacity: 0.84,
                }}
              >
                {card.message}
              </p>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                borderTop: `1px solid ${accent}44`,
                paddingTop: compact ? 5 : 10,
                fontSize: Math.max(6.5, Math.round(baseFontSize * 0.72)),
              }}
            >
              <span style={{ opacity: 0.75 }}>{card.footer}</span>
              <strong style={{ color: accent }}>{card.sender}</strong>
            </div>
          </div>
        );

      case 'vintage-post':
        return (
          <div className="tpl-vintage-post" style={{ padding: compact ? '10px 12px' : '18px 22px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
              <div>
                <div
                  style={{
                    fontSize: Math.max(6.5, Math.round(baseFontSize * 0.62)),
                    letterSpacing: '0.24em',
                    color: accent,
                    fontWeight: 700,
                  }}
                >
                  HOLIDAY POST • {card.year}
                </div>
                <div style={{ fontSize: Math.max(7, Math.round(baseFontSize * 0.75)), marginTop: 2, fontStyle: 'italic' }}>
                  To: {card.recipient}
                </div>
              </div>

              <div
                style={{
                  border: `1.5px dotted ${accent}`,
                  padding: compact ? '3px 5px' : '5px 8px',
                  textAlign: 'center',
                  background: 'rgba(255,255,255,0.45)',
                  flexShrink: 0,
                }}
              >
                <div style={{ fontSize: compact ? 7 : 9, fontWeight: 700, color: accent, letterSpacing: '0.12em' }}>
                  25 DEC
                </div>
                <div style={{ fontSize: compact ? 6 : 8, opacity: 0.75 }}>NOËL</div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: compact ? 8 : 16,
                margin: compact ? '4px 0' : '8px 0',
              }}
            >
              {hasPhoto &&
                renderPhotoElement({
                  width: compact ? 64 : 118,
                  height: compact ? 52 : 98,
                })}
              <div className="ccs-fade-text" style={{ flex: 1 }}>
                <h2
                  className="ccs-heading-text"
                  style={{
                    fontSize: Math.round(headingSize * 0.88),
                    fontWeight: card.fontWeight,
                    color: accent,
                    lineHeight: 1.12,
                  }}
                >
                  {card.heading}
                </h2>
                <p
                  className="ccs-message-text"
                  style={{
                    fontSize: Math.max(7, Math.round(baseFontSize * 0.8)),
                    marginTop: compact ? 3 : 6,
                  }}
                >
                  {card.message}
                </p>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderTop: `1px solid ${accent}44`,
                paddingTop: compact ? 5 : 8,
              }}
            >
              <div style={{ fontSize: Math.max(6.5, Math.round(baseFontSize * 0.72)) }}>
                <span style={{ opacity: 0.78 }}>{card.footer}</span>
                <div style={{ fontWeight: 700 }}>{card.sender}</div>
              </div>

              <div style={{ flexShrink: 0 }}>
                <MotifArtwork motifId="wax-seal" accentColor={accent} compact={compact} />
              </div>
            </div>
          </div>
        );

      case 'modern-arch':
        return (
          <div
            style={{
              height: '100%',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: compact ? 8 : 16,
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: compact ? 6 : 12,
                border: `1.5px solid ${accent}`,
                borderRadius: '180px 180px 12px 12px',
                pointerEvents: 'none',
              }}
            />

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: compact ? '2px 6px' : '6px 12px',
              }}
            >
              <span
                style={{
                  background: accent,
                  color: '#092B20',
                  fontSize: Math.max(6.5, Math.round(baseFontSize * 0.62)),
                  fontWeight: 700,
                  padding: compact ? '2px 7px' : '4px 11px',
                  borderRadius: 999,
                  letterSpacing: '0.14em',
                }}
              >
                {card.year}
              </span>
              <span style={{ fontSize: Math.max(6.5, Math.round(baseFontSize * 0.66)), color: accent, letterSpacing: '0.16em' }}>
                WINTER EDITION
              </span>
            </div>

            {hasPhoto ? (
              <div style={{ display: 'flex', justifyContent: 'center', margin: compact ? '4px 0' : '6px 0' }}>
                {renderPhotoElement({
                  width: compact ? 70 : 132,
                  height: compact ? 54 : 108,
                })}
              </div>
            ) : (
              <MotifArtwork motifId={card.motifId} accentColor={accent} compact={compact} />
            )}

            <div className="ccs-fade-text" style={{ padding: compact ? '4px 10px' : '8px 18px' }}>
              <div style={{ fontSize: Math.max(7, Math.round(baseFontSize * 0.7)), color: accent, marginBottom: 4 }}>
                {card.recipient}
              </div>
              <h2
                className="ccs-heading-text"
                style={{
                  fontSize: Math.round(headingSize * 0.9),
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.08,
                }}
              >
                {card.heading}
              </h2>
              <p
                className="ccs-message-text"
                style={{
                  fontSize: Math.max(7, Math.round(baseFontSize * 0.8)),
                  marginTop: compact ? 5 : 10,
                  opacity: 0.9,
                }}
              >
                {card.message}
              </p>
            </div>

            <div style={{ padding: compact ? '4px 10px' : '8px 18px' }}>
              <div style={{ height: 1, background: `${accent}55`, marginBottom: compact ? 4 : 8 }} />
              <div style={{ fontSize: Math.max(6.5, Math.round(baseFontSize * 0.7)), opacity: 0.8 }}>{card.footer}</div>
              <div style={{ fontSize: Math.max(7.5, Math.round(baseFontSize * 0.82)), fontWeight: 700, color: accent }}>
                {card.sender}
              </div>
            </div>
          </div>
        );

      case 'celestial-sky':
        return (
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <MotifArtwork motifId={card.motifId} accentColor={accent} compact={compact} />
            </div>

            {hasPhoto && (
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                {renderPhotoElement({
                  width: compact ? 68 : 126,
                  height: compact ? 52 : 98,
                })}
              </div>
            )}

            <div className="ccs-fade-text" style={{ padding: compact ? '2px 6px' : '6px 12px' }}>
              <div style={{ fontSize: Math.max(7, Math.round(baseFontSize * 0.72)), color: accent, letterSpacing: '0.12em' }}>
                {card.recipient}
              </div>
              <h2
                className="ccs-heading-text"
                style={{
                  fontSize: Math.round(headingSize * 1.12),
                  fontWeight: card.fontWeight,
                  color: accent,
                  lineHeight: 1.12,
                  margin: '4px 0',
                }}
              >
                {card.heading}
              </h2>
              <p
                className="ccs-message-text"
                style={{
                  fontSize: Math.max(7, Math.round(baseFontSize * 0.82)),
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  opacity: 0.94,
                }}
              >
                {card.message}
              </p>
            </div>

            <div
              style={{
                borderTop: `1px solid ${accent}44`,
                paddingTop: compact ? 5 : 10,
                fontSize: Math.max(6.5, Math.round(baseFontSize * 0.72)),
              }}
            >
              <span style={{ opacity: 0.78 }}>
                {card.footer} • {card.year}
              </span>
              <div style={{ fontWeight: 600, color: accent, marginTop: 2 }}>{card.sender}</div>
            </div>
          </div>
        );

      case 'photo-mat':
        return (
          <div className="tpl-family-mat" style={{ padding: compact ? 10 : 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: Math.max(6.5, Math.round(baseFontSize * 0.65)), letterSpacing: '0.2em', color: accent, fontWeight: 700 }}>
                FAMILY KEEPSAKE
              </span>
              <span style={{ fontSize: Math.max(6.5, Math.round(baseFontSize * 0.65)), color: accent, fontWeight: 700 }}>
                {card.year}
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', margin: compact ? '6px 0' : '10px 0', flex: 1, alignItems: 'center' }}>
              {hasPhoto ? (
                renderPhotoElement(
                  {
                    width: '100%',
                    height: compact ? 106 : 210,
                    maxWidth: compact ? 150 : 320,
                  },
                  accent,
                )
              ) : (
                <div
                  className={`ccs-photo-box shape-${card.photoShape}`}
                  style={{
                    width: '100%',
                    height: compact ? 106 : 210,
                    maxWidth: compact ? 150 : 320,
                    border: `2px dashed ${accent}88`,
                    background: 'linear-gradient(145deg, #E5DDD0 0%, #D9CFC0 100%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#4B554E',
                    padding: 12,
                    textAlign: 'center',
                  }}
                >
                  <svg width={compact ? 24 : 38} height={compact ? 24 : 38} viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="1.5">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <circle cx="8.5" cy="10.5" r="1.5" />
                    <path d="M21 15l-4.5-4.5L9 18" />
                  </svg>
                  <span style={{ fontSize: compact ? 7 : 11, fontWeight: 600, marginTop: 6 }}>
                    {compact ? 'Your Family Photo' : 'Upload Your Family Photo in the Photo Tab'}
                  </span>
                </div>
              )}
            </div>

            <div className="ccs-fade-text">
              <div style={{ fontSize: Math.max(6.5, Math.round(baseFontSize * 0.7)), color: accent, fontStyle: 'italic' }}>
                {card.recipient}
              </div>
              <h2
                className="ccs-heading-text"
                style={{
                  fontSize: Math.round(headingSize * 0.84),
                  fontWeight: card.fontWeight,
                  lineHeight: 1.14,
                  margin: '2px 0 4px',
                }}
              >
                {card.heading}
              </h2>
              <p
                className="ccs-message-text"
                style={{
                  fontSize: Math.max(6.5, Math.round(baseFontSize * 0.78)),
                  opacity: 0.88,
                }}
              >
                {card.message}
              </p>
              <div style={{ marginTop: compact ? 4 : 8, fontSize: Math.max(6.5, Math.round(baseFontSize * 0.72)), fontWeight: 700, color: accent }}>
                {card.footer} — {card.sender}
              </div>
            </div>
          </div>
        );

      case 'storybook-frame':
        return (
          <div
            style={{
              height: '100%',
              border: `2px solid ${accent}55`,
              borderRadius: 16,
              padding: compact ? 10 : 18,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              background: 'rgba(255, 255, 255, 0.36)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: compact ? 8 : 14 }}>
              {hasPhoto ? (
                renderPhotoElement({
                  width: compact ? 74 : 132,
                  height: compact ? 54 : 100,
                })
              ) : (
                <MotifArtwork motifId={card.motifId} accentColor={accent} compact={compact} />
              )}
            </div>

            <div className="ccs-fade-text">
              <div style={{ fontSize: Math.max(7, Math.round(baseFontSize * 0.72)), color: accent, fontWeight: 700 }}>
                {card.recipient}
              </div>
              <h2
                className="ccs-heading-text"
                style={{
                  fontSize: Math.round(headingSize * 0.9),
                  fontWeight: 700,
                  lineHeight: 1.14,
                  margin: '3px 0',
                }}
              >
                {card.heading}
              </h2>
              <p className="ccs-message-text" style={{ fontSize: Math.max(7, Math.round(baseFontSize * 0.8)) }}>
                {card.message}
              </p>
            </div>

            <div style={{ fontSize: Math.max(6.5, Math.round(baseFontSize * 0.72)), color: accent, fontWeight: 600 }}>
              {card.footer} • {card.sender} ({card.year})
            </div>
          </div>
        );

      case 'corporate-bar':
        return (
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              borderLeft: `4px solid ${accent}`,
              paddingLeft: compact ? 12 : 24,
              paddingTop: compact ? 4 : 8,
              paddingBottom: compact ? 4 : 8,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span
                  style={{
                    width: compact ? 18 : 28,
                    height: compact ? 18 : 28,
                    borderRadius: 6,
                    border: `1.2px solid ${accent}`,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: accent,
                    fontSize: compact ? 9 : 13,
                    fontWeight: 700,
                  }}
                >
                  ✦
                </span>
                <span
                  style={{
                    fontSize: Math.max(6.5, Math.round(baseFontSize * 0.65)),
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: accent,
                    fontWeight: 600,
                  }}
                >
                  SEASON {card.year}
                </span>
              </div>
              {hasPhoto &&
                renderPhotoElement({
                  width: compact ? 46 : 84,
                  height: compact ? 36 : 64,
                })}
            </div>

            <div className="ccs-fade-text" style={{ margin: 'auto 0' }}>
              <div style={{ fontSize: Math.max(7, Math.round(baseFontSize * 0.74)), color: accent, marginBottom: 4 }}>
                {card.recipient}
              </div>
              <h2
                className="ccs-heading-text"
                style={{
                  fontSize: Math.round(headingSize * 0.88),
                  fontWeight: 600,
                  lineHeight: 1.14,
                }}
              >
                {card.heading}
              </h2>
              <p
                className="ccs-message-text"
                style={{
                  fontSize: Math.max(7, Math.round(baseFontSize * 0.82)),
                  marginTop: compact ? 5 : 10,
                  opacity: 0.88,
                  maxWidth: '92%',
                }}
              >
                {card.message}
              </p>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderTop: `1px solid ${accent}44`,
                paddingTop: compact ? 5 : 10,
                fontSize: Math.max(6.5, Math.round(baseFontSize * 0.72)),
              }}
            >
              <span style={{ opacity: 0.78 }}>{card.footer}</span>
              <strong style={{ color: accent }}>{card.sender}</strong>
            </div>
          </div>
        );

      case 'royal-medallion':
        return (
          <div
            style={{
              height: '100%',
              border: `1.5px solid ${accent}88`,
              borderRadius: 14,
              padding: compact ? 10 : 20,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
              textAlign: 'center',
              background: 'rgba(0,0,0,0.12)',
            }}
          >
            <div
              style={{
                width: compact ? 52 : 84,
                height: compact ? 52 : 84,
                borderRadius: '50%',
                border: `1.5px solid ${accent}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: `${accent}18`,
              }}
            >
              <MotifArtwork motifId={card.motifId} accentColor={accent} compact={compact} />
            </div>

            {hasPhoto &&
              renderPhotoElement({
                width: compact ? 66 : 122,
                height: compact ? 52 : 96,
              })}

            <div className="ccs-fade-text">
              <div style={{ fontSize: Math.max(6.5, Math.round(baseFontSize * 0.68)), letterSpacing: '0.2em', color: accent }}>
                {card.recipient}
              </div>
              <h2 className="ccs-heading-text" style={{ fontSize: headingSize, fontWeight: card.fontWeight, lineHeight: 1.12, margin: '4px 0' }}>
                {card.heading}
              </h2>
              <p className="ccs-message-text" style={{ fontSize: Math.max(7, Math.round(baseFontSize * 0.84)), opacity: 0.9 }}>
                {card.message}
              </p>
            </div>

            <div style={{ fontSize: Math.max(6.5, Math.round(baseFontSize * 0.72)), color: accent }}>
              {card.footer} • <strong style={{ color: textColor }}>{card.sender}</strong> ({card.year})
            </div>
          </div>
        );

      case 'split-duotone':
        return (
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              border: `1px solid ${accent}55`,
              overflow: 'hidden',
              borderRadius: 10,
            }}
          >
            <div
              style={{
                background: `${accent}22`,
                borderBottom: `1.5px solid ${accent}`,
                padding: compact ? '8px 10px' : '16px 20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span style={{ fontSize: Math.max(6.5, Math.round(baseFontSize * 0.66)), letterSpacing: '0.22em', color: accent, fontWeight: 700 }}>
                EDITION {card.year}
              </span>
              <MotifArtwork motifId={card.motifId} accentColor={accent} compact={compact} />
            </div>

            <div style={{ padding: compact ? '8px 10px' : '18px 20px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              {hasPhoto && (
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: compact ? 6 : 12 }}>
                  {renderPhotoElement({
                    width: compact ? 70 : 132,
                    height: compact ? 50 : 98,
                  })}
                </div>
              )}
              <div className="ccs-fade-text">
                <div style={{ fontSize: Math.max(7, Math.round(baseFontSize * 0.72)), color: accent }}>{card.recipient}</div>
                <h2 className="ccs-heading-text" style={{ fontSize: Math.round(headingSize * 0.94), fontWeight: card.fontWeight, lineHeight: 1.12, margin: '3px 0' }}>
                  {card.heading}
                </h2>
                <p className="ccs-message-text" style={{ fontSize: Math.max(7, Math.round(baseFontSize * 0.82)), opacity: 0.9 }}>
                  {card.message}
                </p>
              </div>
            </div>

            <div style={{ padding: compact ? '6px 10px' : '12px 20px', borderTop: `1px solid ${accent}33`, fontSize: Math.max(6.5, Math.round(baseFontSize * 0.72)) }}>
              <span style={{ opacity: 0.8 }}>{card.footer} — </span>
              <strong style={{ color: accent }}>{card.sender}</strong>
            </div>
          </div>
        );

      case 'art-deco-fan':
        return (
          <div
            style={{
              height: '100%',
              border: `2px solid ${accent}`,
              outline: `1px solid ${accent}66`,
              outlineOffset: compact ? -5 : -8,
              padding: compact ? 12 : 22,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <MotifArtwork motifId={card.motifId} accentColor={accent} compact={compact} />
              <div style={{ fontSize: Math.max(6.5, Math.round(baseFontSize * 0.64)), letterSpacing: '0.3em', color: accent, marginTop: 4 }}>
                ★ {card.year} ★
              </div>
            </div>

            {hasPhoto && (
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                {renderPhotoElement({
                  width: compact ? 68 : 124,
                  height: compact ? 52 : 96,
                })}
              </div>
            )}

            <div className="ccs-fade-text">
              <div style={{ fontSize: Math.max(6.5, Math.round(baseFontSize * 0.7)), letterSpacing: '0.16em', color: accent, textTransform: 'uppercase' }}>
                {card.recipient}
              </div>
              <h2 className="ccs-heading-text" style={{ fontSize: headingSize, fontWeight: card.fontWeight, lineHeight: 1.1, margin: '4px 0' }}>
                {card.heading}
              </h2>
              <p className="ccs-message-text" style={{ fontSize: Math.max(7, Math.round(baseFontSize * 0.82)), opacity: 0.9 }}>
                {card.message}
              </p>
            </div>

            <div style={{ borderTop: `1px solid ${accent}55`, paddingTop: compact ? 5 : 8, fontSize: Math.max(6.5, Math.round(baseFontSize * 0.7)) }}>
              <span style={{ color: accent }}>{card.footer}</span> • <strong>{card.sender}</strong>
            </div>
          </div>
        );

      case 'aurora-halo':
        return (
          <div
            style={{
              height: '100%',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: compact ? 10 : 18,
              borderRadius: 14,
              border: `1px solid ${accent}66`,
              background: `radial-gradient(circle at 50% 24%, ${accent}24 0%, transparent 62%)`,
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <MotifArtwork motifId={card.motifId} accentColor={accent} compact={compact} />
            </div>

            {hasPhoto && (
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                {renderPhotoElement({
                  width: compact ? 70 : 126,
                  height: compact ? 52 : 96,
                })}
              </div>
            )}

            <div className="ccs-fade-text">
              <div style={{ fontSize: Math.max(7, Math.round(baseFontSize * 0.72)), color: accent }}>{card.recipient}</div>
              <h2 className="ccs-heading-text" style={{ fontSize: Math.round(headingSize * 1.02), fontWeight: card.fontWeight, lineHeight: 1.12, margin: '4px 0' }}>
                {card.heading}
              </h2>
              <p className="ccs-message-text" style={{ fontSize: Math.max(7, Math.round(baseFontSize * 0.83)), opacity: 0.92 }}>
                {card.message}
              </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: Math.max(6.5, Math.round(baseFontSize * 0.7)), borderTop: `1px solid ${accent}44`, paddingTop: compact ? 5 : 9 }}>
              <span style={{ color: accent }}>{card.footer}</span>
              <strong>
                {card.sender} • {card.year}
              </strong>
            </div>
          </div>
        );
    }
  };

  return (
    <div
      ref={cardRef}
      className={`ccs-card-frame ${orientClass} ${speedClass} ${animClass} ${compact ? 'is-compact' : 'card-print-target'}`}
      style={containerStyle}
    >
      <CardPatternOverlay pattern={card.backgroundPattern} accentColor={accent} />
      <CardDecorations
        decorations={card.decorations}
        accentColor={accent}
        intensity={card.animationIntensity}
        snowDirection={card.snowDirection}
        compact={compact}
      />
      <div className="ccs-card-content">{renderTemplateBody()}</div>
    </div>
  );
}
