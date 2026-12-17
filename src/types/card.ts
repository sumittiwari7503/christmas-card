export type TemplateId = string;

export type TemplateCategory =
  | 'All'
  | 'Luxury'
  | 'Classic'
  | 'Modern'
  | 'Celestial'
  | 'Photo'
  | 'Illustrated'
  | 'Corporate';

export type LayoutArchetype =
  | 'double-foil'
  | 'classic-arch'
  | 'frosted-glass'
  | 'swiss-editorial'
  | 'vintage-post'
  | 'modern-arch'
  | 'celestial-sky'
  | 'photo-mat'
  | 'storybook-frame'
  | 'corporate-bar'
  | 'royal-medallion'
  | 'split-duotone'
  | 'art-deco-fan'
  | 'aurora-halo';

export type MotifId =
  | 'star-crest'
  | 'holly-crown'
  | 'alpine-peaks'
  | 'pine-sprig'
  | 'wax-seal'
  | 'crescent-moon'
  | 'christmas-tree'
  | 'snowflake-emblem'
  | 'candle-glow'
  | 'champagne-toast'
  | 'aurora-ribbons'
  | 'lantern-trio'
  | 'reindeer-leap'
  | 'monogram-diamond';

export type CardFontFamily =
  | 'Cormorant Garamond'
  | 'Playfair Display'
  | 'Cinzel'
  | 'Great Vibes'
  | 'Lora'
  | 'Montserrat'
  | 'DM Sans';

export type BackgroundMode = 'template' | 'solid' | 'gradient' | 'pattern' | 'image';

export type PatternId =
  | 'none'
  | 'gold-dust'
  | 'snow-lattice'
  | 'botanical-pine'
  | 'art-deco-arch'
  | 'starlight-grid';

export type PhotoShape = 'rounded' | 'rect' | 'arch' | 'circle';

export type AnimationIntensity = 'gentle' | 'medium' | 'festive';
export type AnimationSpeed = 'slow' | 'normal' | 'brisk';
export type SnowDirection = 'down' | 'up' | 'swirl';
export type CardOrientation = 'portrait' | 'landscape';

export interface DecorationSettings {
  fallingSnow: boolean;
  twinklingStars: boolean;
  christmasLights: boolean;
  ornaments: boolean;
  cornerFiligree: boolean;
  floatingElements: boolean;
}

export interface ChristmasCard {
  id: string;
  templateId: TemplateId;
  layoutArchetype: LayoutArchetype;
  motifId: MotifId;
  sender: string;
  recipient: string;
  heading: string;
  message: string;
  footer: string;
  year: string;
  theme: string;
  fontFamily: CardFontFamily;
  fontSize: number;
  fontWeight: '400' | '500' | '600' | '700';
  textAlign: 'left' | 'center' | 'right';
  textColor: string;
  accentColor: string;
  letterSpacing: number;
  lineHeight: number;
  backgroundMode: BackgroundMode;
  background: string;
  backgroundPattern: PatternId;
  backgroundImage?: string;
  photo?: string;
  photoShape: PhotoShape;
  photoZoom: number;
  photoPosX: number;
  photoPosY: number;
  decorations: DecorationSettings;
  animationsEnabled: boolean;
  animationIntensity: AnimationIntensity;
  animationSpeed: AnimationSpeed;
  snowDirection: SnowDirection;
  orientation: CardOrientation;
}

export interface CardTemplateMeta {
  id: TemplateId;
  name: string;
  category: Exclude<TemplateCategory, 'All'>;
  regionTag?: string;
  tagline: string;
  description: string;
  badge?: string;
  supportsPhotoProminent: boolean;
  layoutArchetype: LayoutArchetype;
  motifId: MotifId;
  defaultOrientation: CardOrientation;
  defaultTheme: string;
  defaultFontFamily: CardFontFamily;
  defaultTextColor: string;
  defaultAccentColor: string;
  defaultBackground: string;
  defaultPattern: PatternId;
  defaultHeading: string;
  defaultMessage: string;
  defaultFooter: string;
  defaultSnowDirection: SnowDirection;
  defaultAnimationsEnabled: boolean;
  defaultDecorations: DecorationSettings;
  previewSwatches: [string, string, string];
}

export type AppView = 'landing' | 'gallery' | 'editor' | 'recipient';

export type EditorTab =
  | 'personalize'
  | 'typography'
  | 'background'
  | 'photo'
  | 'decorations'
  | 'animations'
  | 'export';
