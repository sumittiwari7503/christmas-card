import {
  AnimationIntensity,
  AnimationSpeed,
  ChristmasCard,
  DecorationSettings,
  SnowDirection,
} from '../../types/card';

interface AnimationControlsProps {
  card: ChristmasCard;
  onUpdate: (patch: Partial<ChristmasCard>) => void;
  mode?: 'animations' | 'decorations';
}

const DECORATION_TOGGLES: {
  key: keyof DecorationSettings;
  label: string;
  desc: string;
}[] = [
  { key: 'fallingSnow', label: 'Falling Snow', desc: 'Gentle drifting snow particles' },
  { key: 'twinklingStars', label: 'Twinkling Stars', desc: 'Sparkling 4-point starlight' },
  { key: 'christmasLights', label: 'Christmas Lights', desc: 'Glowing top festoon bulbs' },
  { key: 'ornaments', label: 'Hanging Ornaments', desc: 'Swaying heirloom baubles' },
  { key: 'cornerFiligree', label: 'Corner Filigree', desc: 'Gilded botanical corner frames' },
  { key: 'floatingElements', label: 'Ambient Shimmer', desc: 'Soft floating motif & glow' },
];

export function AnimationControls({
  card,
  onUpdate,
  mode = 'animations',
}: AnimationControlsProps) {
  const toggleDecoration = (key: keyof DecorationSettings) => {
    onUpdate({
      decorations: {
        ...card.decorations,
        [key]: !card.decorations[key],
      },
    });
  };

  if (mode === 'decorations') {
    return (
      <div className="editor-panel-stack">
        <span className="editor-label">Decorative Layers</span>
        <div className="toggle-list">
          {DECORATION_TOGGLES.map((item) => (
            <label key={item.key} className="toggle-row">
              <div>
                <div className="toggle-title">{item.label}</div>
                <div className="toggle-desc">{item.desc}</div>
              </div>
              <input
                type="checkbox"
                checked={card.decorations[item.key]}
                onChange={() => toggleDecoration(item.key)}
              />
            </label>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="editor-panel-stack">
      <label className="toggle-row is-featured">
        <div>
          <div className="toggle-title">Enable Card Animations</div>
          <div className="toggle-desc">
            CSS-powered motion (respects OS reduced-motion preference)
          </div>
        </div>
        <input
          type="checkbox"
          checked={card.animationsEnabled}
          onChange={(e) => onUpdate({ animationsEnabled: e.target.checked })}
        />
      </label>

      <div className="editor-field">
        <span className="editor-label">Animation Intensity</span>
        <div className="segmented-control">
          {(['gentle', 'medium', 'festive'] as AnimationIntensity[]).map((level) => (
            <button
              key={level}
              type="button"
              disabled={!card.animationsEnabled}
              className={`seg-btn ${card.animationIntensity === level ? 'is-active' : ''}`}
              onClick={() => onUpdate({ animationIntensity: level })}
            >
              {level[0].toUpperCase() + level.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="editor-field">
        <span className="editor-label">Motion Speed</span>
        <div className="segmented-control">
          {(['slow', 'normal', 'brisk'] as AnimationSpeed[]).map((spd) => (
            <button
              key={spd}
              type="button"
              disabled={!card.animationsEnabled}
              className={`seg-btn ${card.animationSpeed === spd ? 'is-active' : ''}`}
              onClick={() => onUpdate({ animationSpeed: spd })}
            >
              {spd[0].toUpperCase() + spd.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="editor-field">
        <span className="editor-label">Snowfall Direction</span>
        <div className="segmented-control">
          {(
            [
              { id: 'down', label: 'Falling Down' },
              { id: 'up', label: 'Rising Up' },
              { id: 'swirl', label: 'Swirling' },
            ] as { id: SnowDirection; label: string }[]
          ).map((dir) => (
            <button
              key={dir.id}
              type="button"
              disabled={!card.animationsEnabled}
              className={`seg-btn ${card.snowDirection === dir.id ? 'is-active' : ''}`}
              onClick={() => onUpdate({ snowDirection: dir.id })}
            >
              {dir.label}
            </button>
          ))}
        </div>
      </div>

      <div className="editor-field">
        <span className="editor-label">Active Animated Elements</span>
        <div className="toggle-list">
          {DECORATION_TOGGLES.slice(0, 4).map((item) => (
            <label key={item.key} className="toggle-row">
              <div>
                <div className="toggle-title">{item.label}</div>
                <div className="toggle-desc">{item.desc}</div>
              </div>
              <input
                type="checkbox"
                checked={card.decorations[item.key]}
                onChange={() => toggleDecoration(item.key)}
              />
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
