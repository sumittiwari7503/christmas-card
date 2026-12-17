import { MotifId } from '../types/card';

interface MotifArtworkProps {
  motifId: MotifId;
  accentColor: string;
  compact?: boolean;
}

export function MotifArtwork({ motifId, accentColor, compact = false }: MotifArtworkProps) {
  const s = compact ? 0.62 : 1;

  switch (motifId) {
    case 'star-crest':
      return (
        <svg
          width={Math.round(42 * s)}
          height={Math.round(42 * s)}
          viewBox="0 0 48 48"
          className="ccs-float-motif"
          style={{ margin: '0 auto', display: 'block' }}
        >
          <path
            d="M24 3 L27.5 18.5 L43 22 L27.5 25.5 L24 41 L20.5 25.5 L5 22 L20.5 18.5 Z"
            fill={accentColor}
          />
          <circle cx="24" cy="22" r="9" fill="none" stroke={accentColor} strokeOpacity="0.45" strokeWidth="1" />
        </svg>
      );

    case 'holly-crown':
      return (
        <svg
          width={Math.round(56 * s)}
          height={Math.round(32 * s)}
          viewBox="0 0 64 36"
          style={{ margin: '0 auto', display: 'block' }}
        >
          <path d="M32 18 C22 8, 12 10, 8 18 C16 22, 24 22, 32 18 Z" fill="#165B33" />
          <path d="M32 18 C42 8, 52 10, 56 18 C48 22, 40 22, 32 18 Z" fill="#165B33" />
          <circle cx="32" cy="18" r="4" fill="#9E1B32" />
          <circle cx="27" cy="21" r="3" fill="#B91C3C" />
          <circle cx="37" cy="21" r="3" fill="#B91C3C" />
        </svg>
      );

    case 'alpine-peaks':
      return (
        <svg
          width={Math.round(78 * s)}
          height={Math.round(36 * s)}
          viewBox="0 0 88 40"
          style={{ margin: '0 auto', display: 'block' }}
        >
          <path d="M6 36 L26 10 L46 36 Z" fill={accentColor} fillOpacity="0.3" stroke={accentColor} strokeWidth="1.2" />
          <path d="M30 36 L54 6 L78 36 Z" fill={accentColor} fillOpacity="0.2" stroke={accentColor} strokeWidth="1.2" />
          <path d="M21 17 L26 10 L31 17 L26 15 Z" fill="#FFFFFF" fillOpacity="0.85" />
          <path d="M48 14 L54 6 L60 14 L54 12 Z" fill="#FFFFFF" fillOpacity="0.85" />
        </svg>
      );

    case 'pine-sprig':
      return (
        <svg
          width={Math.round(52 * s)}
          height={Math.round(52 * s)}
          viewBox="0 0 64 64"
          className="ccs-float-motif"
          style={{ margin: '0 auto', display: 'block' }}
        >
          <path d="M14 52 C22 36, 36 22, 50 12" stroke="#2D5A43" strokeWidth="1.8" fill="none" />
          <path
            d="M24 39 L16 31 M31 32 L24 22 M39 24 L33 15 M27 36 L38 35 M35 28 L46 27"
            stroke="#2D5A43"
            strokeWidth="1.3"
          />
          <circle cx="29" cy="34" r="2.5" fill={accentColor} />
          <circle cx="40" cy="22" r="2.2" fill={accentColor} />
        </svg>
      );

    case 'wax-seal':
      return (
        <svg
          width={Math.round(38 * s)}
          height={Math.round(38 * s)}
          viewBox="0 0 40 40"
          style={{ margin: '0 auto', display: 'block' }}
        >
          <circle cx="20" cy="20" r="17" fill={accentColor} />
          <circle cx="20" cy="20" r="12.5" fill="none" stroke="#F5EBDD" strokeOpacity="0.65" strokeWidth="1.2" />
          <path d="M20 11 L22 17 L28 19 L22 21 L20 27 L18 21 L12 19 L18 17 Z" fill="#F5EBDD" />
        </svg>
      );

    case 'crescent-moon':
      return (
        <svg
          width={Math.round(96 * s)}
          height={Math.round(48 * s)}
          viewBox="0 0 120 64"
          className="ccs-float-motif"
          style={{ margin: '0 auto', display: 'block' }}
        >
          <path d="M52 12 A20 20 0 1 0 72 44 A15 15 0 1 1 52 12 Z" fill={accentColor} />
          <circle cx="88" cy="18" r="2" fill={accentColor} />
          <circle cx="98" cy="30" r="1.5" fill={accentColor} />
          <circle cx="26" cy="24" r="1.8" fill={accentColor} />
          <path d="M26 24 L42 16 M88 18 L98 30" stroke={accentColor} strokeOpacity="0.4" strokeWidth="0.8" />
        </svg>
      );

    case 'christmas-tree':
      return (
        <svg
          width={Math.round(108 * s)}
          height={Math.round(96 * s)}
          viewBox="0 0 120 110"
          className="ccs-float-motif"
          style={{ margin: '0 auto', display: 'block' }}
        >
          <polygon points="60,8 42,36 78,36" fill="#1B5E43" />
          <polygon points="60,24 34,58 86,58" fill="#154D36" />
          <polygon points="60,42 26,82 94,82" fill="#0F3E2B" />
          <rect x="53" y="82" width="14" height="14" rx="2" fill="#6D4C3D" />
          <path d="M60 2 L62.5 9 L70 11 L62.5 13 L60 20 L57.5 13 L50 11 L57.5 9 Z" fill="#E6C86E" />
          <circle cx="52" cy="44" r="3" fill="#C23B3B" />
          <circle cx="70" cy="52" r="3" fill="#E6C86E" />
          <circle cx="44" cy="68" r="3.2" fill="#E6C86E" />
          <circle cx="64" cy="70" r="3.2" fill="#C23B3B" />
          <circle cx="77" cy="74" r="2.8" fill="#FFFFFF" />
          <rect x="20" y="84" width="18" height="14" rx="2" fill="#C23B3B" />
          <rect x="27" y="84" width="4" height="14" fill="#E6C86E" />
          <rect x="82" y="86" width="16" height="12" rx="2" fill="#0E4A6B" />
          <rect x="88" y="86" width="4" height="12" fill="#E6C86E" />
        </svg>
      );

    case 'snowflake-emblem':
      return (
        <svg
          width={Math.round(46 * s)}
          height={Math.round(46 * s)}
          viewBox="0 0 48 48"
          className="ccs-float-motif"
          style={{ margin: '0 auto', display: 'block' }}
        >
          <g stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" fill="none">
            <line x1="24" y1="4" x2="24" y2="44" />
            <line x1="7" y1="14" x2="41" y2="34" />
            <line x1="41" y1="14" x2="7" y2="34" />
            <path d="M19 9 L24 14 L29 9 M19 39 L24 34 L29 39" />
            <circle cx="24" cy="24" r="4" fill={accentColor} fillOpacity="0.25" />
          </g>
        </svg>
      );

    case 'candle-glow':
      return (
        <svg
          width={Math.round(46 * s)}
          height={Math.round(54 * s)}
          viewBox="0 0 48 56"
          className="ccs-float-motif"
          style={{ margin: '0 auto', display: 'block' }}
        >
          <circle cx="24" cy="14" r="11" fill={accentColor} fillOpacity="0.22" />
          <path d="M24 6 C27 11, 28 15, 24 19 C20 15, 21 11, 24 6 Z" fill="#FDE68A" />
          <rect x="17" y="21" width="14" height="26" rx="2" fill={accentColor} fillOpacity="0.85" />
          <ellipse cx="24" cy="49" rx="13" ry="3" fill={accentColor} fillOpacity="0.5" />
        </svg>
      );

    case 'champagne-toast':
      return (
        <svg
          width={Math.round(56 * s)}
          height={Math.round(48 * s)}
          viewBox="0 0 60 52"
          className="ccs-float-motif"
          style={{ margin: '0 auto', display: 'block' }}
        >
          <g stroke={accentColor} strokeWidth="1.5" fill="none" strokeLinecap="round">
            <path d="M16 10 L26 10 L23 26 C22 29, 19 30, 17 28 L16 10 Z" />
            <line x1="20" y1="29" x2="18" y2="44" />
            <line x1="13" y1="44" x2="23" y2="44" />
            <path d="M44 10 L34 10 L37 26 C38 29, 41 30, 43 28 L44 10 Z" />
            <line x1="40" y1="29" x2="42" y2="44" />
            <line x1="37" y1="44" x2="47" y2="44" />
            <circle cx="30" cy="6" r="1.5" fill={accentColor} />
            <circle cx="26" cy="4" r="1" fill={accentColor} />
            <circle cx="34" cy="4" r="1" fill={accentColor} />
          </g>
        </svg>
      );

    case 'aurora-ribbons':
      return (
        <svg
          width={Math.round(112 * s)}
          height={Math.round(38 * s)}
          viewBox="0 0 120 40"
          className="ccs-float-motif"
          style={{ margin: '0 auto', display: 'block' }}
        >
          <path
            d="M4 28 Q34 4 64 20 T116 12"
            fill="none"
            stroke={accentColor}
            strokeWidth="2.5"
            strokeOpacity="0.8"
          />
          <path
            d="M8 34 Q42 12 74 26 T114 20"
            fill="none"
            stroke="#7BF1A8"
            strokeWidth="1.8"
            strokeOpacity="0.6"
          />
        </svg>
      );

    case 'lantern-trio':
      return (
        <svg
          width={Math.round(88 * s)}
          height={Math.round(44 * s)}
          viewBox="0 0 96 48"
          className="ccs-float-motif"
          style={{ margin: '0 auto', display: 'block' }}
        >
          {[22, 48, 74].map((x, idx) => (
            <g key={x}>
              <line x1={x} y1="0" x2={x} y2={idx === 1 ? 14 : 9} stroke={accentColor} strokeWidth="1.2" />
              <rect
                x={x - 7}
                y={idx === 1 ? 14 : 9}
                width="14"
                height="20"
                rx="4"
                fill={accentColor}
                fillOpacity="0.28"
                stroke={accentColor}
                strokeWidth="1.3"
              />
              <circle cx={x} cy={idx === 1 ? 24 : 19} r="3" fill="#FDE68A" />
            </g>
          ))}
        </svg>
      );

    case 'reindeer-leap':
      return (
        <svg
          width={Math.round(64 * s)}
          height={Math.round(46 * s)}
          viewBox="0 0 64 48"
          className="ccs-float-motif"
          style={{ margin: '0 auto', display: 'block' }}
        >
          <path
            d="M16 32 C22 25, 34 23, 42 26 L49 18 L52 19 L46 28 L49 38 M26 29 L21 40 M35 28 L39 40"
            stroke={accentColor}
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />
          <path d="M47 16 L45 9 M49 16 L54 10" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="53" cy="19" r="1.8" fill={accentColor} />
        </svg>
      );

    case 'monogram-diamond':
      return (
        <svg
          width={Math.round(40 * s)}
          height={Math.round(40 * s)}
          viewBox="0 0 44 44"
          style={{ margin: '0 auto', display: 'block' }}
        >
          <polygon
            points="22,3 41,22 22,41 3,22"
            fill={accentColor}
            fillOpacity="0.14"
            stroke={accentColor}
            strokeWidth="1.5"
          />
          <polygon points="22,10 34,22 22,34 10,22" fill="none" stroke={accentColor} strokeWidth="0.9" />
          <circle cx="22" cy="22" r="2.5" fill={accentColor} />
        </svg>
      );
  }
}
