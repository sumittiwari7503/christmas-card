import { useId } from 'react';
import { PatternId } from '../types/card';

interface CardPatternProps {
  pattern: PatternId;
  accentColor: string;
}

export function CardPatternOverlay({ pattern, accentColor }: CardPatternProps) {
  const uid = useId().replace(/:/g, '');
  if (pattern === 'none') return null;

  const patternId = `ccs-pat-${pattern}-${uid}`;

  return (
    <svg
      aria-hidden="true"
      className="ccs-pattern-layer"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    >
      <defs>
        {pattern === 'gold-dust' && (
          <pattern id={patternId} width="64" height="64" patternUnits="userSpaceOnUse">
            <circle cx="12" cy="14" r="1.2" fill={accentColor} fillOpacity="0.28" />
            <circle cx="44" cy="22" r="0.8" fill={accentColor} fillOpacity="0.22" />
            <circle cx="28" cy="48" r="1.4" fill={accentColor} fillOpacity="0.2" />
            <circle cx="56" cy="52" r="1" fill={accentColor} fillOpacity="0.25" />
            <path
              d="M36 8 L37 11 L40 12 L37 13 L36 16 L35 13 L32 12 L35 11 Z"
              fill={accentColor}
              fillOpacity="0.22"
            />
          </pattern>
        )}

        {pattern === 'snow-lattice' && (
          <pattern id={patternId} width="56" height="56" patternUnits="userSpaceOnUse">
            <path
              d="M28 0 L56 28 L28 56 L0 28 Z"
              fill="none"
              stroke={accentColor}
              strokeOpacity="0.14"
              strokeWidth="0.8"
            />
            <circle cx="28" cy="28" r="1.5" fill={accentColor} fillOpacity="0.2" />
          </pattern>
        )}

        {pattern === 'botanical-pine' && (
          <pattern id={patternId} width="72" height="72" patternUnits="userSpaceOnUse">
            <path
              d="M18 18 C24 12, 30 14, 34 20 C27 22, 22 22, 18 18 Z"
              fill={accentColor}
              fillOpacity="0.11"
            />
            <path
              d="M52 48 C46 42, 40 44, 36 50 C43 52, 48 52, 52 48 Z"
              fill={accentColor}
              fillOpacity="0.11"
            />
            <circle cx="16" cy="52" r="1.6" fill={accentColor} fillOpacity="0.16" />
            <circle cx="21" cy="54" r="1.2" fill={accentColor} fillOpacity="0.14" />
          </pattern>
        )}

        {pattern === 'art-deco-arch' && (
          <pattern id={patternId} width="60" height="60" patternUnits="userSpaceOnUse">
            <path
              d="M0 60 A30 30 0 0 1 60 60 M10 60 A20 20 0 0 1 50 60"
              fill="none"
              stroke={accentColor}
              strokeOpacity="0.13"
              strokeWidth="0.9"
            />
          </pattern>
        )}

        {pattern === 'starlight-grid' && (
          <pattern id={patternId} width="48" height="48" patternUnits="userSpaceOnUse">
            <path
              d="M48 0 L0 0 0 48"
              fill="none"
              stroke={accentColor}
              strokeOpacity="0.09"
              strokeWidth="0.7"
            />
            <circle cx="24" cy="24" r="1.1" fill={accentColor} fillOpacity="0.22" />
          </pattern>
        )}
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
