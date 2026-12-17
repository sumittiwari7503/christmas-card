import { Printer, Sparkles, Wand2 } from 'lucide-react';
import { CardRenderer } from '../templates/CardRenderer';
import { ChristmasCard } from '../types/card';

interface RecipientCardViewProps {
  card: ChristmasCard;
  onToggleAnimations: () => void;
  onOpenStudio: () => void;
}

export function RecipientCardView({
  card,
  onToggleAnimations,
  onOpenStudio,
}: RecipientCardViewProps) {
  return (
    <main
      style={{
        minHeight: '100vh',
        background:
          'radial-gradient(circle at 50% 18%, #123529 0%, #071913 58%, #040d0a 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '28px 16px 40px',
        gap: 18,
      }}
    >
      <div
        className="no-print"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 8,
          background: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(212,175,55,0.38)',
          padding: '7px 12px',
          borderRadius: 999,
          backdropFilter: 'blur(10px)',
        }}
      >
        <button
          type="button"
          onClick={onToggleAnimations}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            border: '1px solid rgba(255,255,255,0.2)',
            background: 'rgba(255,255,255,0.08)',
            color: '#fbf6e6',
            padding: '6px 13px',
            borderRadius: 999,
            fontSize: 12.5,
            fontWeight: 600,
          }}
        >
          <Wand2 size={14} />
          <span>{card.animationsEnabled ? 'Pause Animations' : 'Play Animations'}</span>
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            border: '1px solid rgba(255,255,255,0.2)',
            background: 'rgba(255,255,255,0.08)',
            color: '#fbf6e6',
            padding: '6px 13px',
            borderRadius: 999,
            fontSize: 12.5,
            fontWeight: 600,
          }}
        >
          <Printer size={14} />
          <span>Print</span>
        </button>

        <button
          type="button"
          onClick={onOpenStudio}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            border: 'none',
            background: '#d4af37',
            color: '#062118',
            padding: '6px 14px',
            borderRadius: 999,
            fontSize: 12.5,
            fontWeight: 700,
          }}
        >
          <Sparkles size={14} />
          <span>Customize This Card</span>
        </button>
      </div>

      <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
        <CardRenderer card={card} />
      </div>
    </main>
  );
}
