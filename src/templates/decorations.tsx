import { CSSProperties } from 'react';
import { AnimationIntensity, DecorationSettings, SnowDirection } from '../types/card';

interface CardDecorationsProps {
  decorations: DecorationSettings;
  accentColor: string;
  intensity: AnimationIntensity;
  snowDirection?: SnowDirection;
  compact?: boolean;
}

const SNOW_SEEDS = [
  { left: '6%', size: 6, duration: 7.5, delay: -1.2, drift: '14px', opacity: 0.72 },
  { left: '14%', size: 4, duration: 9.2, delay: -4.1, drift: '-12px', opacity: 0.55 },
  { left: '23%', size: 7, duration: 8.1, delay: -2.4, drift: '18px', opacity: 0.8 },
  { left: '33%', size: 5, duration: 10.4, delay: -6.2, drift: '-16px', opacity: 0.6 },
  { left: '44%', size: 6, duration: 7.8, delay: -0.9, drift: '10px', opacity: 0.75 },
  { left: '54%', size: 4, duration: 9.6, delay: -5.3, drift: '-14px', opacity: 0.58 },
  { left: '63%', size: 8, duration: 8.4, delay: -3.1, drift: '20px', opacity: 0.78 },
  { left: '72%', size: 5, duration: 10.1, delay: -7.0, drift: '-10px', opacity: 0.62 },
  { left: '81%', size: 6, duration: 7.9, delay: -1.9, drift: '15px', opacity: 0.74 },
  { left: '91%', size: 5, duration: 9.0, delay: -4.7, drift: '-18px', opacity: 0.65 },
  { left: '19%', size: 4, duration: 11.2, delay: -8.1, drift: '12px', opacity: 0.5 },
  { left: '48%', size: 7, duration: 8.7, delay: -2.8, drift: '-15px', opacity: 0.7 },
  { left: '68%', size: 4, duration: 9.9, delay: -6.4, drift: '16px', opacity: 0.54 },
  { left: '86%', size: 6, duration: 8.3, delay: -3.7, drift: '-12px', opacity: 0.68 },
  { left: '38%', size: 5, duration: 10.8, delay: -5.8, drift: '19px', opacity: 0.6 },
  { left: '95%', size: 4, duration: 8.9, delay: -2.1, drift: '-14px', opacity: 0.55 },
];

const STAR_SEEDS = [
  { top: '9%', left: '12%', size: 12, duration: 2.8, delay: '0s' },
  { top: '14%', left: '84%', size: 14, duration: 3.4, delay: '-1.1s' },
  { top: '24%', left: '20%', size: 9, duration: 3.0, delay: '-0.5s' },
  { top: '22%', left: '76%', size: 10, duration: 2.6, delay: '-1.8s' },
  { top: '76%', left: '14%', size: 11, duration: 3.5, delay: '-0.9s' },
  { top: '82%', left: '86%', size: 13, duration: 2.9, delay: '-2.1s' },
  { top: '46%', left: '8%', size: 8, duration: 3.8, delay: '-1.4s' },
  { top: '52%', left: '91%', size: 9, duration: 3.1, delay: '-0.3s' },
];

const LIGHT_COLORS = ['#F6D365', '#E85D75', '#7BDFF2', '#F9E79F', '#52B788', '#F6D365', '#E85D75'];

export function CardDecorations({
  decorations,
  accentColor,
  intensity,
  snowDirection = 'down',
  compact = false,
}: CardDecorationsProps) {
  const flakeCount = compact
    ? 6
    : intensity === 'gentle'
      ? 7
      : intensity === 'medium'
        ? 11
        : SNOW_SEEDS.length;

  const starCount = compact
    ? 4
    : intensity === 'gentle'
      ? 4
      : intensity === 'medium'
        ? 6
        : STAR_SEEDS.length;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 3,
      }}
    >
      {/* Ambient soft background glow */}
      {decorations.floatingElements && (
        <div
          className="ccs-bg-ambient"
          style={{
            position: 'absolute',
            inset: '-15%',
            background: `radial-gradient(circle at 50% 25%, ${accentColor}22 0%, transparent 58%)`,
          }}
        />
      )}

      {/* Corner botanical filigree */}
      {decorations.cornerFiligree && (
        <>
          <CornerOrnament position="top-left" color={accentColor} />
          <CornerOrnament position="top-right" color={accentColor} />
          <CornerOrnament position="bottom-left" color={accentColor} />
          <CornerOrnament position="bottom-right" color={accentColor} />
        </>
      )}

      {/* String of glowing Christmas lights along top */}
      {decorations.christmasLights && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 36,
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'flex-start',
            padding: '0 14px',
          }}
        >
          <svg
            viewBox="0 0 400 26"
            preserveAspectRatio="none"
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: 26 }}
          >
            <path
              d="M0,4 Q50,20 100,6 T200,6 T300,6 T400,4"
              fill="none"
              stroke={accentColor}
              strokeOpacity="0.5"
              strokeWidth="1.4"
            />
          </svg>
          {LIGHT_COLORS.map((bulbColor, idx) => (
            <span
              key={idx}
              className="ccs-bulb"
              style={
                {
                  width: compact ? 6 : 8,
                  height: compact ? 9 : 12,
                  borderRadius: '50% 50% 45% 45%',
                  marginTop: idx % 2 === 0 ? 10 : 7,
                  backgroundColor: bulbColor,
                  color: bulbColor,
                  boxShadow: `0 0 8px ${bulbColor}`,
                  '--bulb-duration': `${2.1 + (idx % 3) * 0.45}s`,
                  '--bulb-delay': `${-idx * 0.35}s`,
                } as CSSProperties
              }
            />
          ))}
        </div>
      )}

      {/* Hanging ornaments */}
      {decorations.ornaments && (
        <>
          <HangingOrnament left="11%" height={compact ? 30 : 48} color={accentColor} delay="0s" />
          <HangingOrnament left="85%" height={compact ? 24 : 38} color={accentColor} delay="-1.3s" />
        </>
      )}

      {/* Twinkling stars */}
      {decorations.twinklingStars &&
        STAR_SEEDS.slice(0, starCount).map((star, idx) => (
          <svg
            key={idx}
            viewBox="0 0 24 24"
            className="ccs-star"
            style={
              {
                position: 'absolute',
                top: star.top,
                left: star.left,
                width: compact ? star.size * 0.75 : star.size,
                height: compact ? star.size * 0.75 : star.size,
                '--star-duration': `${star.duration}s`,
                '--star-delay': star.delay,
              } as CSSProperties
            }
          >
            <path
              d="M12 1 L14.4 9.6 L23 12 L14.4 14.4 L12 23 L9.6 14.4 L1 12 L9.6 9.6 Z"
              fill={accentColor}
              fillOpacity="0.82"
            />
          </svg>
        ))}

      {/* Falling / Rising / Swirling snow particles */}
      {decorations.fallingSnow &&
        SNOW_SEEDS.slice(0, flakeCount).map((flake, idx) => {
          const dirClass =
            snowDirection === 'up' ? 'is-rising' : snowDirection === 'swirl' ? 'is-swirl' : '';
          return (
            <span
              key={idx}
              className={`ccs-snow-flake ${dirClass}`}
              style={
                {
                  position: 'absolute',
                  top: 0,
                  left: flake.left,
                  width: compact ? Math.max(3, flake.size - 2) : flake.size,
                  height: compact ? Math.max(3, flake.size - 2) : flake.size,
                  borderRadius: '50%',
                  background:
                    snowDirection === 'up' && idx % 3 === 0
                      ? `radial-gradient(circle, ${accentColor} 35%, rgba(255,255,255,0.18) 100%)`
                      : 'radial-gradient(circle, #ffffff 35%, rgba(255,255,255,0.2) 100%)',
                  boxShadow: snowDirection === 'up' ? `0 0 6px ${accentColor}55` : undefined,
                  '--flake-duration': `${flake.duration}s`,
                  '--flake-delay': `${flake.delay}s`,
                  '--flake-drift': flake.drift,
                  '--flake-opacity': flake.opacity,
                } as CSSProperties
              }
            />
          );
        })}
    </div>
  );
}

function CornerOrnament({
  position,
  color,
}: {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  color: string;
}) {
  const transforms: Record<typeof position, string> = {
    'top-left': 'none',
    'top-right': 'scaleX(-1)',
    'bottom-left': 'scaleY(-1)',
    'bottom-right': 'scale(-1)',
  };

  const posStyle: CSSProperties = {
    position: 'absolute',
    width: 44,
    height: 44,
    transform: transforms[position],
    opacity: 0.72,
    ...(position.includes('top') ? { top: 10 } : { bottom: 10 }),
    ...(position.includes('left') ? { left: 10 } : { right: 10 }),
  };

  return (
    <svg viewBox="0 0 60 60" style={posStyle}>
      <path
        d="M4 44 L4 10 C4 6.5 6.5 4 10 4 L44 4"
        fill="none"
        stroke={color}
        strokeWidth="1.4"
      />
      <path
        d="M11 32 C11 18, 18 11, 32 11"
        fill="none"
        stroke={color}
        strokeWidth="1"
        strokeOpacity="0.65"
      />
      <circle cx="11" cy="11" r="2.2" fill={color} />
    </svg>
  );
}

function HangingOrnament({
  left,
  height,
  color,
  delay,
}: {
  left: string;
  height: number;
  color: string;
  delay: string;
}) {
  return (
    <div
      className="ccs-ornament"
      style={
        {
          position: 'absolute',
          top: 0,
          left,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          '--ornament-delay': delay,
        } as CSSProperties
      }
    >
      <div style={{ width: 1.2, height, backgroundColor: color, opacity: 0.65 }} />
      <svg width="24" height="28" viewBox="0 0 24 28">
        <rect x="9" y="1" width="6" height="4" rx="1" fill={color} />
        <circle cx="12" cy="16" r="9.5" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="1.4" />
        <path
          d="M5 16 Q12 12 19 16 M5 19 Q12 23 19 19"
          fill="none"
          stroke={color}
          strokeWidth="0.9"
          strokeOpacity="0.7"
        />
      </svg>
    </div>
  );
}
