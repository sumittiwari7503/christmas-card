import {
  CardFontFamily,
  CardOrientation,
  CardTemplateMeta,
  DecorationSettings,
  LayoutArchetype,
  MotifId,
  PatternId,
  SnowDirection,
  TemplateCategory,
  TemplateId,
} from '../types/card';

const CORE_TEMPLATES: CardTemplateMeta[] = [
  {
    id: 'luxury-gold',
    name: 'Luxury Gold Foil',
    category: 'Luxury',
    regionTag: 'Parisian Atelier',
    tagline: 'Champagne foil filigree on deep obsidian emerald',
    description:
      'Double-bordered heirloom frame with corner botanical flourishes, serif display typography, and gilded starlight shimmer.',
    badge: 'Bestseller',
    supportsPhotoProminent: false,
    layoutArchetype: 'double-foil',
    motifId: 'star-crest',
    defaultOrientation: 'portrait',
    defaultTheme: 'Obsidian & Champagne Foil',
    defaultFontFamily: 'Cormorant Garamond',
    defaultTextColor: '#FBF6E6',
    defaultAccentColor: '#D4AF37',
    defaultBackground: 'linear-gradient(155deg, #062118 0%, #0B3B2C 52%, #071F17 100%)',
    defaultPattern: 'gold-dust',
    defaultHeading: 'Season’s Greetings',
    defaultMessage:
      'May your home be filled with the quiet glow of candlelight, enduring warmth, and timeless moments shared with those you love.',
    defaultFooter: 'With warmest wishes for a luminous New Year',
    defaultSnowDirection: 'down',
    defaultAnimationsEnabled: true,
    defaultDecorations: {
      fallingSnow: true,
      twinklingStars: true,
      christmasLights: false,
      ornaments: true,
      cornerFiligree: true,
      floatingElements: true,
    },
    previewSwatches: ['#062118', '#0B3B2C', '#D4AF37'],
  },
  {
    id: 'classic-red',
    name: 'Classic Red Christmas',
    category: 'Classic',
    regionTag: 'Vienna Parlour',
    tagline: 'Velvet burgundy crest with festive holly & ribbon',
    description:
      'Traditional parlor greeting featuring an arched parchment medallion, crimson velvet backdrop, and hanging heirloom ornaments.',
    badge: 'Classic',
    supportsPhotoProminent: false,
    layoutArchetype: 'classic-arch',
    motifId: 'holly-crown',
    defaultOrientation: 'portrait',
    defaultTheme: 'Crimson Velvet & Ivory',
    defaultFontFamily: 'Playfair Display',
    defaultTextColor: '#FBF6E6',
    defaultAccentColor: '#E6C86E',
    defaultBackground: 'linear-gradient(160deg, #4A0D1B 0%, #6D162A 55%, #3B0914 100%)',
    defaultPattern: 'botanical-pine',
    defaultHeading: 'Merry Christmas',
    defaultMessage:
      'Wishing you fireside laughter, evergreen memories, and every joy of the holiday season from our family to yours.',
    defaultFooter: 'Peace, Love & Holiday Cheer',
    defaultSnowDirection: 'down',
    defaultAnimationsEnabled: true,
    defaultDecorations: {
      fallingSnow: true,
      twinklingStars: false,
      christmasLights: true,
      ornaments: true,
      cornerFiligree: true,
      floatingElements: false,
    },
    previewSwatches: ['#4A0D1B', '#7F1D32', '#E6C86E'],
  },
  {
    id: 'winter-wonderland',
    name: 'Winter Wonderland',
    category: 'Classic',
    regionTag: 'St. Moritz Alps',
    tagline: 'Frosted alpine dusk with crystalline snowfall',
    description:
      'Layered mountain silhouette, frosted ice-glass card panel, and drifting crystalline snowflakes over twilight slate.',
    supportsPhotoProminent: false,
    layoutArchetype: 'frosted-glass',
    motifId: 'alpine-peaks',
    defaultOrientation: 'portrait',
    defaultTheme: 'Frosted Ice & Slate',
    defaultFontFamily: 'Lora',
    defaultTextColor: '#F4F9FC',
    defaultAccentColor: '#BDE0FE',
    defaultBackground: 'linear-gradient(175deg, #0E233A 0%, #1B3B5A 48%, #2E5A7B 100%)',
    defaultPattern: 'snow-lattice',
    defaultHeading: 'Walking in a Winter Wonderland',
    defaultMessage:
      'As fresh snow blankets the quiet pines, may your days sparkle with wonder, serenity, and gentle winter magic.',
    defaultFooter: 'Warmest winter wishes',
    defaultSnowDirection: 'down',
    defaultAnimationsEnabled: true,
    defaultDecorations: {
      fallingSnow: true,
      twinklingStars: true,
      christmasLights: false,
      ornaments: false,
      cornerFiligree: false,
      floatingElements: true,
    },
    previewSwatches: ['#0E233A', '#2E5A7B', '#BDE0FE'],
  },
  {
    id: 'minimal-white',
    name: 'Minimal White Editorial',
    category: 'Modern',
    regionTag: 'Zurich Studio',
    tagline: 'Gallery-grade ivory linen & crisp gold rule',
    description:
      'Architectural Swiss-editorial composition on warm cotton paper with generous negative space, crisp typographic hierarchy, and a delicate pine sprig.',
    badge: 'Editor’s Pick',
    supportsPhotoProminent: false,
    layoutArchetype: 'swiss-editorial',
    motifId: 'pine-sprig',
    defaultOrientation: 'portrait',
    defaultTheme: 'Alabaster Linen & Charcoal',
    defaultFontFamily: 'Cormorant Garamond',
    defaultTextColor: '#1B2420',
    defaultAccentColor: '#9C7A24',
    defaultBackground: 'linear-gradient(180deg, #FCFBF8 0%, #F4EFE6 100%)',
    defaultPattern: 'none',
    defaultHeading: 'Joy & Peace',
    defaultMessage:
      'Sending simple, heartfelt wishes for calm mornings, meaningful gatherings, and a bright year ahead.',
    defaultFooter: 'Warmly, always',
    defaultSnowDirection: 'up',
    defaultAnimationsEnabled: false,
    defaultDecorations: {
      fallingSnow: false,
      twinklingStars: false,
      christmasLights: false,
      ornaments: false,
      cornerFiligree: true,
      floatingElements: true,
    },
    previewSwatches: ['#FCFBF8', '#EFE8DA', '#9C7A24'],
  },
  {
    id: 'vintage-christmas',
    name: 'Vintage Christmas',
    category: 'Classic',
    regionTag: 'London Royal Post',
    tagline: '1920s postal keepsake with wax seal & stamp',
    description:
      'Aged parchment postcard aesthetic complete with scalloped postage border, crimson wax seal emblem, and nostalgic serif lettering.',
    supportsPhotoProminent: false,
    layoutArchetype: 'vintage-post',
    motifId: 'wax-seal',
    defaultOrientation: 'landscape',
    defaultTheme: 'Antique Parchment & Wax Seal',
    defaultFontFamily: 'Cinzel',
    defaultTextColor: '#2E1E16',
    defaultAccentColor: '#8B1E2B',
    defaultBackground: 'linear-gradient(145deg, #F5EBDD 0%, #EBDAC3 60%, #E2CCB0 100%)',
    defaultPattern: 'art-deco-arch',
    defaultHeading: 'Yuletide Greetings',
    defaultMessage:
      'From across the miles, a heartfelt token of friendship and gratitude for the memories we have cherished this year.',
    defaultFooter: 'Dispatched with festive affection',
    defaultSnowDirection: 'down',
    defaultAnimationsEnabled: true,
    defaultDecorations: {
      fallingSnow: false,
      twinklingStars: true,
      christmasLights: false,
      ornaments: false,
      cornerFiligree: true,
      floatingElements: false,
    },
    previewSwatches: ['#F5EBDD', '#DFC6A6', '#8B1E2B'],
  },
  {
    id: 'modern-emerald',
    name: 'Modern Emerald',
    category: 'Modern',
    regionTag: 'Milan Design',
    tagline: 'Architectural geometric arch in rich forest green',
    description:
      'Contemporary split-panel botanical design pairing deep malachite green with matte brass lines and clean geometric sans-serif accents.',
    supportsPhotoProminent: false,
    layoutArchetype: 'modern-arch',
    motifId: 'snowflake-emblem',
    defaultOrientation: 'portrait',
    defaultTheme: 'Malachite & Matte Brass',
    defaultFontFamily: 'Montserrat',
    defaultTextColor: '#F7F5EE',
    defaultAccentColor: '#DFC16D',
    defaultBackground: 'linear-gradient(140deg, #0D3D2E 0%, #145440 50%, #092B20 100%)',
    defaultPattern: 'art-deco-arch',
    defaultHeading: 'Happy Holidays',
    defaultMessage:
      'Celebrating the close of an inspiring year and raising a glass to bold new chapters, health, and happiness.',
    defaultFooter: 'Cheers to the season',
    defaultSnowDirection: 'up',
    defaultAnimationsEnabled: true,
    defaultDecorations: {
      fallingSnow: true,
      twinklingStars: true,
      christmasLights: false,
      ornaments: false,
      cornerFiligree: false,
      floatingElements: true,
    },
    previewSwatches: ['#0D3D2E', '#145440', '#DFC16D'],
  },
  {
    id: 'midnight-blue',
    name: 'Midnight Blue Celestial',
    category: 'Celestial',
    regionTag: 'Lapland Skies',
    tagline: 'Starlit indigo sky with rising golden snow & crescent',
    description:
      'Nocturnal celestial aesthetic with sweeping constellation arcs, rising stardust snowfall, and luminous script headlines.',
    badge: 'Rising Snow',
    supportsPhotoProminent: false,
    layoutArchetype: 'celestial-sky',
    motifId: 'crescent-moon',
    defaultOrientation: 'portrait',
    defaultTheme: 'Celestial Indigo & Starlight',
    defaultFontFamily: 'Great Vibes',
    defaultTextColor: '#F4F7FC',
    defaultAccentColor: '#F3D27A',
    defaultBackground: 'radial-gradient(circle at 50% 20%, #183059 0%, #0C192C 55%, #060D1A 100%)',
    defaultPattern: 'starlight-grid',
    defaultHeading: 'Silent Night, Bright Wishes',
    defaultMessage:
      'Under a canopy of winter stars, may peace guide your heart and joy illuminate every room of your home.',
    defaultFooter: 'May your days be merry and bright',
    defaultSnowDirection: 'up',
    defaultAnimationsEnabled: true,
    defaultDecorations: {
      fallingSnow: true,
      twinklingStars: true,
      christmasLights: true,
      ornaments: false,
      cornerFiligree: false,
      floatingElements: true,
    },
    previewSwatches: ['#060D1A', '#183059', '#F3D27A'],
  },
  {
    id: 'family-photo',
    name: 'Family Photo Keepsake',
    category: 'Photo',
    regionTag: 'Heirloom Portrait',
    tagline: 'Gallery mat frame tailored for your favorite portrait',
    description:
      'Hero portrait showcase with customizable frame shapes (arch, rounded, circle, classic), crisp ivory mat, and heartfelt family captioning.',
    badge: 'Photo Ready',
    supportsPhotoProminent: true,
    layoutArchetype: 'photo-mat',
    motifId: 'holly-crown',
    defaultOrientation: 'portrait',
    defaultTheme: 'Warm Cream & Pine Mat',
    defaultFontFamily: 'Playfair Display',
    defaultTextColor: '#1B2D24',
    defaultAccentColor: '#8A1C2E',
    defaultBackground: 'linear-gradient(165deg, #FAF7F0 0%, #EFE8D8 100%)',
    defaultPattern: 'gold-dust',
    defaultHeading: 'Warmest Wishes from Our Family',
    defaultMessage:
      'Grateful for every shared table, unexpected adventure, and quiet Sunday together. Sending all our love this Christmas!',
    defaultFooter: 'With love & gratitude',
    defaultSnowDirection: 'down',
    defaultAnimationsEnabled: true,
    defaultDecorations: {
      fallingSnow: true,
      twinklingStars: false,
      christmasLights: false,
      ornaments: false,
      cornerFiligree: true,
      floatingElements: false,
    },
    previewSwatches: ['#FAF7F0', '#0F4C3A', '#8A1C2E'],
  },
  {
    id: 'cute-illustrated',
    name: 'Cute Illustrated Christmas',
    category: 'Illustrated',
    regionTag: 'Nordic Storybook',
    tagline: 'Whimsical storybook tree, gingerbread & fairy lights',
    description:
      'Charming bespoke SVG holiday illustration featuring a decorated pine tree, cozy winter cottage accents, and glowing string lights.',
    supportsPhotoProminent: false,
    layoutArchetype: 'storybook-frame',
    motifId: 'christmas-tree',
    defaultOrientation: 'portrait',
    defaultTheme: 'Storybook Spruce & Berry',
    defaultFontFamily: 'Lora',
    defaultTextColor: '#23302A',
    defaultAccentColor: '#C23B3B',
    defaultBackground: 'linear-gradient(180deg, #F6EFE2 0%, #E9DFCC 100%)',
    defaultPattern: 'snow-lattice',
    defaultHeading: 'Fa La La La La!',
    defaultMessage:
      'Wishing you cozy cocoa mugs, twinkling fairy lights, warm wool socks, and sweet moments wrapped in holiday magic!',
    defaultFooter: 'Sent with holly & cheer',
    defaultSnowDirection: 'down',
    defaultAnimationsEnabled: true,
    defaultDecorations: {
      fallingSnow: true,
      twinklingStars: true,
      christmasLights: true,
      ornaments: true,
      cornerFiligree: false,
      floatingElements: true,
    },
    previewSwatches: ['#F6EFE2', '#1B5E43', '#C23B3B'],
  },
  {
    id: 'corporate-holiday',
    name: 'Corporate Holiday Greetings',
    category: 'Corporate',
    regionTag: 'New York Executive',
    tagline: 'Executive slate & champagne monogram layout',
    description:
      'Refined landscape executive card with monogram crest, structured left-aligned message typography, and subtle geometric shimmer for clients and teams.',
    badge: 'Business',
    supportsPhotoProminent: false,
    layoutArchetype: 'corporate-bar',
    motifId: 'monogram-diamond',
    defaultOrientation: 'landscape',
    defaultTheme: 'Executive Charcoal & Gold',
    defaultFontFamily: 'DM Sans',
    defaultTextColor: '#F5F6F8',
    defaultAccentColor: '#D4AF37',
    defaultBackground: 'linear-gradient(135deg, #101720 0%, #1B2735 55%, #0D131A 100%)',
    defaultPattern: 'starlight-grid',
    defaultHeading: 'Season’s Greetings & Gratitude',
    defaultMessage:
      'Thank you for your partnership, trust, and collaboration throughout the year. We wish you and your team continued success and joyful holidays.',
    defaultFooter: 'Warm regards from all of us',
    defaultSnowDirection: 'up',
    defaultAnimationsEnabled: true,
    defaultDecorations: {
      fallingSnow: false,
      twinklingStars: true,
      christmasLights: false,
      ornaments: false,
      cornerFiligree: true,
      floatingElements: false,
    },
    previewSwatches: ['#101720', '#1B2735', '#D4AF37'],
  },
];

interface PalettePreset {
  theme: string;
  bg: string;
  text: string;
  accent: string;
  swatches: [string, string, string];
}

const PALETTES: PalettePreset[] = [
  {
    theme: 'Emerald & Champagne Foil',
    bg: 'linear-gradient(155deg, #062118 0%, #0F4C3A 55%, #071F17 100%)',
    text: '#FBF6E6',
    accent: '#D4AF37',
    swatches: ['#062118', '#0F4C3A', '#D4AF37'],
  },
  {
    theme: 'Royal Burgundy & Brass',
    bg: 'linear-gradient(160deg, #4A0D1B 0%, #7A192E 52%, #330711 100%)',
    text: '#FBF6E6',
    accent: '#E6C86E',
    swatches: ['#4A0D1B', '#7A192E', '#E6C86E'],
  },
  {
    theme: 'Midnight Indigo & Starlight',
    bg: 'radial-gradient(circle at 50% 20%, #1C3866 0%, #0C192C 58%, #060D1A 100%)',
    text: '#F4F7FC',
    accent: '#F3D27A',
    swatches: ['#060D1A', '#1C3866', '#F3D27A'],
  },
  {
    theme: 'Alabaster Linen & Gold',
    bg: 'linear-gradient(180deg, #FCFBF8 0%, #F1E9DA 100%)',
    text: '#1B2420',
    accent: '#9C7A24',
    swatches: ['#FCFBF8', '#F1E9DA', '#9C7A24'],
  },
  {
    theme: 'Aurora Borealis Teal',
    bg: 'linear-gradient(150deg, #041C24 0%, #0D3B46 52%, #0B253A 100%)',
    text: '#EFFDF9',
    accent: '#7BF1A8',
    swatches: ['#041C24', '#0D3B46', '#7BF1A8'],
  },
  {
    theme: 'Alpine Frost & Silver',
    bg: 'linear-gradient(170deg, #10243A 0%, #24486A 52%, #132A42 100%)',
    text: '#F4F9FC',
    accent: '#BDE0FE',
    swatches: ['#10243A', '#24486A', '#BDE0FE'],
  },
  {
    theme: 'Velvet Plum & Rose Gold',
    bg: 'linear-gradient(155deg, #270B22 0%, #4C1640 54%, #1E081B 100%)',
    text: '#FDF5F8',
    accent: '#F2B5A7',
    swatches: ['#270B22', '#4C1640', '#F2B5A7'],
  },
  {
    theme: 'Obsidian Onyx & Platinum',
    bg: 'linear-gradient(145deg, #0E1116 0%, #1E2530 55%, #0A0D12 100%)',
    text: '#F7F8FA',
    accent: '#E2E8F0',
    swatches: ['#0E1116', '#1E2530', '#E2E8F0'],
  },
  {
    theme: 'Antique Cream & Holly',
    bg: 'linear-gradient(150deg, #F7EFE2 0%, #EADAC2 100%)',
    text: '#2B1D16',
    accent: '#8B1E2B',
    swatches: ['#F7EFE2', '#EADAC2', '#8B1E2B'],
  },
  {
    theme: 'Sapphire Crown & Champagne',
    bg: 'linear-gradient(155deg, #0B1F47 0%, #173B7A 55%, #081533 100%)',
    text: '#F8FAFF',
    accent: '#F3D27A',
    swatches: ['#0B1F47', '#173B7A', '#F3D27A'],
  },
  {
    theme: 'Pine Forest & Copper',
    bg: 'linear-gradient(160deg, #10261D 0%, #1F4434 55%, #0C1C15 100%)',
    text: '#FAF5EE',
    accent: '#E09F67',
    swatches: ['#10261D', '#1F4434', '#E09F67'],
  },
  {
    theme: 'Champagne Silk & Espresso',
    bg: 'linear-gradient(165deg, #FAF3E5 0%, #EBDCBF 100%)',
    text: '#2E1F18',
    accent: '#A67C2E',
    swatches: ['#FAF3E5', '#EBDCBF', '#A67C2E'],
  },
];

interface SeedSpec {
  name: string;
  category: Exclude<TemplateCategory, 'All'>;
  region: string;
  layout: LayoutArchetype;
  motif: MotifId;
  paletteIndex: number;
  font: CardFontFamily;
  pattern: PatternId;
  snow: SnowDirection;
  animated?: boolean;
  orientation?: CardOrientation;
  heading: string;
  message: string;
  footer: string;
  badge?: string;
}

const WORLD_TEMPLATE_SPECS: SeedSpec[] = [
  // LUXURY (16 new + 1 core = 17)
  { name: 'Parisian Champagne Gala', category: 'Luxury', region: 'Paris, France', layout: 'art-deco-fan', motif: 'champagne-toast', paletteIndex: 0, font: 'Cormorant Garamond', pattern: 'gold-dust', snow: 'up', badge: 'Rising Snow', heading: 'Joyeux Noël & Champagne Wishes', message: 'Raising a sparkling glass to luminous evenings, effortless elegance, and unforgettable celebrations.', footer: 'Avec affection' },
  { name: 'Venetian Gold Masquerade', category: 'Luxury', region: 'Venice, Italy', layout: 'royal-medallion', motif: 'star-crest', paletteIndex: 1, font: 'Cinzel', pattern: 'art-deco-arch', snow: 'up', heading: 'Buon Natale d’Oro', message: 'May golden candlelight and timeless Venetian beauty grace every gathering this winter.', footer: 'Con calore' },
  { name: 'Monaco Diamond Soirée', category: 'Luxury', region: 'Monte Carlo', layout: 'double-foil', motif: 'monogram-diamond', paletteIndex: 7, font: 'Cormorant Garamond', pattern: 'starlight-grid', snow: 'up', badge: 'Animated', heading: 'Luminous Holidays', message: 'Wishing you a dazzling season filled with refined joy, serenity, and sparkling new horizons.', footer: 'Warmest regards' },
  { name: 'Vienna Opera Velvet', category: 'Luxury', region: 'Vienna, Austria', layout: 'classic-arch', motif: 'candle-glow', paletteIndex: 1, font: 'Playfair Display', pattern: 'gold-dust', snow: 'down', heading: 'Frohe Weihnachten', message: 'Like a winter symphony in gilded halls, may this season bring harmony and warmth to your home.', footer: 'With festive grace' },
  { name: 'Dubai Royal Emerald', category: 'Luxury', region: 'Dubai, UAE', layout: 'art-deco-fan', motif: 'star-crest', paletteIndex: 0, font: 'Cinzel', pattern: 'gold-dust', snow: 'up', badge: 'Luxury', heading: 'Season of Splendor', message: 'Wishing you prosperity, radiant celebrations, and timeless memories under starlit skies.', footer: 'With warm esteem' },
  { name: 'Geneva Watchmaker Brass', category: 'Luxury', region: 'Geneva, Switzerland', layout: 'split-duotone', motif: 'monogram-diamond', paletteIndex: 10, font: 'Cormorant Garamond', pattern: 'starlight-grid', snow: 'down', heading: 'Timeless Holiday Cheer', message: 'May every quiet moment this December feel crafted with care, warmth, and enduring beauty.', footer: 'With sincere wishes' },
  { name: 'Milanese Silk & Gold', category: 'Luxury', region: 'Milan, Italy', layout: 'modern-arch', motif: 'champagne-toast', paletteIndex: 11, font: 'Playfair Display', pattern: 'art-deco-arch', snow: 'up', heading: 'Buone Feste', message: 'Wrapped in golden warmth and tailored elegance—wishing you an extraordinary holiday season.', footer: 'Warmly yours' },
  { name: 'Imperial Sapphire Crest', category: 'Luxury', region: 'St. Petersburg', layout: 'royal-medallion', motif: 'snowflake-emblem', paletteIndex: 9, font: 'Cinzel', pattern: 'snow-lattice', snow: 'up', badge: 'Rising Snow', heading: 'Winter Majesty', message: 'May frosted mornings and golden evenings fill your winter with peace and wonder.', footer: 'Warmest blessings' },
  { name: 'Mayfair Velvet Plum', category: 'Luxury', region: 'London, UK', layout: 'double-foil', motif: 'candle-glow', paletteIndex: 6, font: 'Cormorant Garamond', pattern: 'gold-dust', snow: 'swirl', heading: 'Candlelit Christmas', message: 'Sending rose-gold warmth, spiced mulled memories, and quiet winter luxury to your doorstep.', footer: 'With fond wishes' },
  { name: 'Château Loire Foil', category: 'Luxury', region: 'Loire Valley', layout: 'classic-arch', motif: 'star-crest', paletteIndex: 11, font: 'Playfair Display', pattern: 'botanical-pine', snow: 'down', heading: 'Noël au Château', message: 'May heirloom traditions and heartfelt laughter make this Christmas truly unforgettable.', footer: 'Warmest regards' },
  { name: 'Fifth Avenue Gilded', category: 'Luxury', region: 'New York, USA', layout: 'art-deco-fan', motif: 'champagne-toast', paletteIndex: 7, font: 'Montserrat', pattern: 'art-deco-arch', snow: 'up', heading: 'Sparkle & Cheer', message: 'From glittering avenues to cozy hearths, wishing you the brightest holiday season yet.', footer: 'Cheers to 2026' },
  { name: 'Salzburg Golden Carol', category: 'Luxury', region: 'Salzburg, Austria', layout: 'royal-medallion', motif: 'candle-glow', paletteIndex: 0, font: 'Lora', pattern: 'gold-dust', snow: 'down', heading: 'Silent Night, Holy Night', message: 'Remembering timeless carols and wishing your family peace that glows long after December.', footer: 'Blessings always' },
  { name: 'Kyoto Gold Leaf Winter', category: 'Luxury', region: 'Kyoto, Japan', layout: 'swiss-editorial', motif: 'pine-sprig', paletteIndex: 10, font: 'Cormorant Garamond', pattern: 'gold-dust', snow: 'up', heading: 'Serene Winter Light', message: 'In the quiet stillness of winter pines, wishing you balance, gratitude, and gentle joy.', footer: 'With peace' },
  { name: 'Versailles Mirror Hall', category: 'Luxury', region: 'Versailles, France', layout: 'double-foil', motif: 'champagne-toast', paletteIndex: 3, font: 'Cinzel', pattern: 'art-deco-arch', snow: 'up', heading: 'Fêtes Lumineuses', message: 'May brilliance, laughter, and cherished companionship illuminate every toast this season.', footer: 'Chaleureusement' },
  { name: 'Prague Boheme Crystal', category: 'Luxury', region: 'Prague, Czechia', layout: 'frosted-glass', motif: 'snowflake-emblem', paletteIndex: 5, font: 'Playfair Display', pattern: 'snow-lattice', snow: 'swirl', heading: 'Crystal Snowfall', message: 'Wishing you frosted spires, glowing lantern walks, and warm fireside evenings.', footer: 'With holiday magic' },
  { name: 'Amalfi Winter Citrus Gold', category: 'Luxury', region: 'Positano, Italy', layout: 'split-duotone', motif: 'star-crest', paletteIndex: 10, font: 'Cormorant Garamond', pattern: 'botanical-pine', snow: 'down', heading: 'Golden Season’s Joy', message: 'Warmth, abundance, and joyful celebration from our table to yours this Christmas.', footer: 'Tanti auguri' },

  // CELESTIAL / RISING SNOWFALL (15 new + 1 core = 16)
  { name: 'Aurora Borealis Rising Snow', category: 'Celestial', region: 'Tromsø, Norway', layout: 'aurora-halo', motif: 'aurora-ribbons', paletteIndex: 4, font: 'Cormorant Garamond', pattern: 'starlight-grid', snow: 'up', badge: 'Rising Snow', heading: 'Northern Lights & Wonder', message: 'As emerald ribbons dance across the polar sky, may rising starlight carry every wish to you.', footer: 'Under the Aurora' },
  { name: 'Lapland Starlight Dome', category: 'Celestial', region: 'Rovaniemi, Finland', layout: 'celestial-sky', motif: 'crescent-moon', paletteIndex: 2, font: 'Great Vibes', pattern: 'gold-dust', snow: 'up', badge: 'Rising Snow', heading: 'Starlight Wishes', message: 'May gentle snowflakes drift skyward with dreams fulfilled and peaceful winter nights.', footer: 'With starry love' },
  { name: 'Solstice Moonrise Halo', category: 'Celestial', region: 'Reykjavik, Iceland', layout: 'aurora-halo', motif: 'crescent-moon', paletteIndex: 4, font: 'Playfair Display', pattern: 'starlight-grid', snow: 'up', badge: 'Rising Snow', heading: 'Winter Solstice Peace', message: 'On the longest night of the year, celebrating the returning light and quiet warmth within.', footer: 'Peace & Starlight' },
  { name: 'Champagne Effervescence', category: 'Celestial', region: 'Reims, France', layout: 'celestial-sky', motif: 'champagne-toast', paletteIndex: 0, font: 'Cormorant Garamond', pattern: 'gold-dust', snow: 'up', badge: 'Rising Snow', heading: 'To Brighter Tomorrows', message: 'Like golden bubbles rising through crystal, wishing you uplifting joy all season long.', footer: 'Santé & Noel' },
  { name: 'Astral Midnight Constellation', category: 'Celestial', region: 'Atacama Skies', layout: 'double-foil', motif: 'crescent-moon', paletteIndex: 2, font: 'Cinzel', pattern: 'starlight-grid', snow: 'up', heading: 'Written in the Stars', message: 'May every constellation guide your new year toward health, wonder, and deep serenity.', footer: 'From afar' },
  { name: 'Polar Nebula Shimmer', category: 'Celestial', region: 'Svalbard', layout: 'aurora-halo', motif: 'snowflake-emblem', paletteIndex: 5, font: 'Montserrat', pattern: 'snow-lattice', snow: 'up', badge: 'Rising Snow', heading: 'Shimmering Winter', message: 'Embracing crisp polar air, floating frost crystals, and luminous memories with loved ones.', footer: 'Stay warm & bright' },
  { name: 'Velvet Twilight Lanterns', category: 'Celestial', region: 'Chiang Mai Dusk', layout: 'celestial-sky', motif: 'lantern-trio', paletteIndex: 6, font: 'Great Vibes', pattern: 'gold-dust', snow: 'up', badge: 'Rising Snow', heading: 'Floating Wishes', message: 'Sending glowing lanterns of hope, love, and gratitude rising softly into the winter sky.', footer: 'With endless warmth' },
  { name: 'Nordic Comet Gold', category: 'Celestial', region: 'Helsinki', layout: 'royal-medallion', motif: 'star-crest', paletteIndex: 2, font: 'Cormorant Garamond', pattern: 'gold-dust', snow: 'swirl', heading: 'Follow the Christmas Star', message: 'May a bright star lead your heart home to comfort, kindness, and joy.', footer: 'Blessings this season' },
  { name: 'Sapphire Sky Ascension', category: 'Celestial', region: 'Alps Observatory', layout: 'aurora-halo', motif: 'star-crest', paletteIndex: 9, font: 'Playfair Display', pattern: 'starlight-grid', snow: 'up', heading: 'Heavenly Peace', message: 'Wishing you quiet starry evenings and mornings filled with sunlit snow.', footer: 'Warmest wishes' },
  { name: 'Emerald Stardust Drift', category: 'Celestial', region: 'Black Forest', layout: 'celestial-sky', motif: 'pine-sprig', paletteIndex: 0, font: 'Great Vibes', pattern: 'gold-dust', snow: 'up', badge: 'Rising Snow', heading: 'Enchanted Pine & Stars', message: 'Where evergreen branches meet rising golden snow, may holiday magic find you.', footer: 'With love' },
  { name: 'Lunar Frost Arch', category: 'Celestial', region: 'Oslo Fjord', layout: 'modern-arch', motif: 'crescent-moon', paletteIndex: 5, font: 'Lora', pattern: 'snow-lattice', snow: 'up', heading: 'Moonlit Winter', message: 'A serene Nordic night filled with silver moonlight and rising flakes of snow.', footer: 'God Jul' },
  { name: 'Crimson Starlight Glow', category: 'Celestial', region: 'Prague Night', layout: 'aurora-halo', motif: 'lantern-trio', paletteIndex: 1, font: 'Cormorant Garamond', pattern: 'gold-dust', snow: 'up', heading: 'Warmth in the Night', message: 'May glowing lanterns and heartfelt cheer brighten even the coldest winter evening.', footer: 'With love & light' },
  { name: 'Silver Galaxies Noel', category: 'Celestial', region: 'Greenwich Skies', layout: 'split-duotone', motif: 'snowflake-emblem', paletteIndex: 7, font: 'Montserrat', pattern: 'starlight-grid', snow: 'swirl', heading: 'Starry Season’s Greetings', message: 'Wishing you infinite wonder, peace on earth, and joyous celebrations.', footer: 'Warmest regards' },
  { name: 'Borealis Emerald Veil', category: 'Celestial', region: 'Abisko, Sweden', layout: 'frosted-glass', motif: 'aurora-ribbons', paletteIndex: 4, font: 'Lora', pattern: 'starlight-grid', snow: 'up', badge: 'Rising Snow', heading: 'Arctic Magic', message: 'Beneath dancing emerald skies, sending warmth from our home to yours.', footer: 'Happy Holidays' },
  { name: 'Golden Embers Hearth', category: 'Celestial', region: 'Aspen Lodge', layout: 'aurora-halo', motif: 'candle-glow', paletteIndex: 10, font: 'Playfair Display', pattern: 'gold-dust', snow: 'up', badge: 'Rising Snow', heading: 'Rising Warmth', message: 'Like golden embers rising from a crackling fire, may your spirits soar this Christmas.', footer: 'Cozy wishes' },

  // CLASSIC (13 new + 3 core = 16)
  { name: 'Cotswolds Hearthside', category: 'Classic', region: 'Oxfordshire, UK', layout: 'classic-arch', motif: 'candle-glow', paletteIndex: 8, font: 'Lora', pattern: 'botanical-pine', snow: 'down', heading: 'Happy Christmas', message: 'Wishing you glowing hearths, mince pies, country walks, and beloved company.', footer: 'With warmest love' },
  { name: 'Edinburgh Tartan Crest', category: 'Classic', region: 'Scotland, UK', layout: 'royal-medallion', motif: 'holly-crown', paletteIndex: 1, font: 'Cinzel', pattern: 'botanical-pine', snow: 'down', heading: 'Nollaig Chridheil', message: 'Raising a dram to friendship, family heritage, and joyous winter gatherings.', footer: 'Slàinte mhath' },
  { name: 'Bavarian Chalet Snow', category: 'Classic', region: 'Garmisch, Germany', layout: 'frosted-glass', motif: 'alpine-peaks', paletteIndex: 10, font: 'Lora', pattern: 'snow-lattice', snow: 'down', heading: 'Fröhliche Weihnachten', message: 'Timbered roofs under fresh snow and warm spiced cookies—wishing you classic festive joy.', footer: 'Herzlichst' },
  { name: 'Bruges Candlelit Post', category: 'Classic', region: 'Bruges, Belgium', layout: 'vintage-post', motif: 'wax-seal', paletteIndex: 8, font: 'Playfair Display', pattern: 'art-deco-arch', snow: 'down', orientation: 'landscape', heading: 'Vrolijk Kerstfeest', message: 'Postmarked with gratitude, chocolate warmth, and centuries-old winter charm.', footer: 'With warm affection' },
  { name: 'Nuremberg Nutcracker', category: 'Classic', region: 'Nuremberg, Germany', layout: 'classic-arch', motif: 'christmas-tree', paletteIndex: 1, font: 'Cinzel', pattern: 'gold-dust', snow: 'down', heading: 'Magic of Christmas Past', message: 'May childhood wonder and festive market lights fill your December with delight.', footer: 'Warmly yours' },
  { name: 'Vermont Covered Bridge', category: 'Classic', region: 'New England, USA', layout: 'vintage-post', motif: 'pine-sprig', paletteIndex: 11, font: 'Lora', pattern: 'snow-lattice', snow: 'down', orientation: 'landscape', heading: 'Home for the Holidays', message: 'Across snowy roads and evergreen valleys, sending our love right to your front porch.', footer: 'From our home to yours' },
  { name: 'Strasbourg Noel Market', category: 'Classic', region: 'Alsace, France', layout: 'double-foil', motif: 'lantern-trio', paletteIndex: 1, font: 'Cormorant Garamond', pattern: 'botanical-pine', snow: 'swirl', heading: 'Joyeux Noël', message: 'Cinnamon warmth, sparkling market garlands, and peaceful blessings to your whole family.', footer: 'Avec joie' },
  { name: 'Beacon Hill Brass Lantern', category: 'Classic', region: 'Boston, USA', layout: 'split-duotone', motif: 'lantern-trio', paletteIndex: 0, font: 'Playfair Display', pattern: 'gold-dust', snow: 'down', heading: 'Peace & Goodwill', message: 'Cobblestone snow and gaslit wreaths—wishing you timeless classic Christmas cheer.', footer: 'Sincerely yours' },
  { name: 'Victorian Dickensian Noel', category: 'Classic', region: 'London, UK', layout: 'royal-medallion', motif: 'wax-seal', paletteIndex: 8, font: 'Cinzel', pattern: 'art-deco-arch', snow: 'down', heading: 'Merry & Bright', message: 'May we honor Christmas in our hearts and keep its kindness alive all year long.', footer: 'Warmest blessings' },
  { name: 'Quebec Winter Postcard', category: 'Classic', region: 'Old Quebec, Canada', layout: 'vintage-post', motif: 'alpine-peaks', paletteIndex: 5, font: 'Lora', pattern: 'snow-lattice', snow: 'down', orientation: 'landscape', heading: 'Bonnes Fêtes', message: 'Snow-laden rooftops and rosy cheeks—sending warm Canadian winter greetings.', footer: 'Amitiés' },
  { name: 'Florence Renaissance Holly', category: 'Classic', region: 'Florence, Italy', layout: 'double-foil', motif: 'holly-crown', paletteIndex: 1, font: 'Cormorant Garamond', pattern: 'gold-dust', snow: 'down', heading: 'Felice Natale', message: 'Art, warmth, and gilded holiday joy for you and everyone gathered around your table.', footer: 'Con affetto' },
  { name: 'Dublin Fireside Carol', category: 'Classic', region: 'Dublin, Ireland', layout: 'classic-arch', motif: 'candle-glow', paletteIndex: 0, font: 'Playfair Display', pattern: 'botanical-pine', snow: 'down', heading: 'Nollaig Shona Duit', message: 'A warm candle in the window and an open heart—wishing you true Irish hospitality.', footer: 'Warmly, always' },
  { name: 'Charleston Magnolia Noel', category: 'Classic', region: 'South Carolina, USA', layout: 'royal-medallion', motif: 'pine-sprig', paletteIndex: 11, font: 'Cormorant Garamond', pattern: 'gold-dust', snow: 'down', heading: 'Southern Holiday Grace', message: 'Magnolia wreaths, warm hospitality, and gentle wishes for a blessed Christmas.', footer: 'With love' },

  // MODERN (14 new + 2 core = 16)
  { name: 'Stockholm Nordic Minimal', category: 'Modern', region: 'Stockholm, Sweden', layout: 'swiss-editorial', motif: 'snowflake-emblem', paletteIndex: 3, font: 'DM Sans', pattern: 'none', snow: 'down', heading: 'God Jul & Gott Nytt År', message: 'Crisp winter air, minimalist warmth, and peaceful days shared with favorite people.', footer: 'Warmly' },
  { name: 'Copenhagen Hygge Pine', category: 'Modern', region: 'Copenhagen, Denmark', layout: 'modern-arch', motif: 'candle-glow', paletteIndex: 10, font: 'Montserrat', pattern: 'botanical-pine', snow: 'up', heading: 'Cozy Hygge Holidays', message: 'Wool blankets, flickering tapers, and unhurried conversations all winter long.', footer: 'Glædelig Jul' },
  { name: 'Tokyo Winter Zen', category: 'Modern', region: 'Tokyo, Japan', layout: 'swiss-editorial', motif: 'pine-sprig', paletteIndex: 7, font: 'DM Sans', pattern: 'starlight-grid', snow: 'up', badge: 'Rising Snow', heading: 'Quiet Winter Wonder', message: 'Clean lines, luminous city lights, and serene moments of reflection as the year turns.', footer: 'With gratitude' },
  { name: 'Seoul Frosted Glass', category: 'Modern', region: 'Seoul, South Korea', layout: 'frosted-glass', motif: 'star-crest', paletteIndex: 5, font: 'Montserrat', pattern: 'snow-lattice', snow: 'up', heading: 'Pure Winter Light', message: 'Wishing you frosted mornings, warm coffee, and radiant beginnings for the new year.', footer: 'Best wishes' },
  { name: 'Berlin Bauhaus Noel', category: 'Modern', region: 'Berlin, Germany', layout: 'split-duotone', motif: 'monogram-diamond', paletteIndex: 7, font: 'Montserrat', pattern: 'art-deco-arch', snow: 'down', heading: 'Season 2026', message: 'Bold geometry meets timeless warmth—cheers to creativity, health, and joy.', footer: 'All the best' },
  { name: 'Amsterdam Canal Dusk', category: 'Modern', region: 'Amsterdam, Netherlands', layout: 'modern-arch', motif: 'lantern-trio', paletteIndex: 2, font: 'DM Sans', pattern: 'starlight-grid', snow: 'up', heading: 'Festive Reflections', message: 'May sparkling reflections along quiet canals bring calm and cheer to your holidays.', footer: 'Fijne Feestdagen' },
  { name: 'Melbourne Summer Noel', category: 'Modern', region: 'Melbourne, Australia', layout: 'swiss-editorial', motif: 'champagne-toast', paletteIndex: 11, font: 'Montserrat', pattern: 'gold-dust', snow: 'up', heading: 'Sunny Season’s Greetings', message: 'Golden afternoons, outdoor feasts, and joyful memories under southern skies.', footer: 'Cheers & warmth' },
  { name: 'Basel Gallery Ivory', category: 'Modern', region: 'Basel, Switzerland', layout: 'swiss-editorial', motif: 'monogram-diamond', paletteIndex: 3, font: 'Cormorant Garamond', pattern: 'none', snow: 'down', animated: false, heading: 'Peace. Joy. Light.', message: 'An uncluttered wish for genuine rest, clear skies, and meaningful time together.', footer: 'With care' },
  { name: 'Montreal Frosted Arch', category: 'Modern', region: 'Montreal, Canada', layout: 'modern-arch', motif: 'snowflake-emblem', paletteIndex: 9, font: 'Montserrat', pattern: 'snow-lattice', snow: 'swirl', heading: 'Joyeuses Fêtes', message: 'Crisp snowfall and contemporary warmth from our city to yours this holiday season.', footer: 'Warmly' },
  { name: 'Oslo Fjord Slate', category: 'Modern', region: 'Oslo, Norway', layout: 'split-duotone', motif: 'alpine-peaks', paletteIndex: 5, font: 'DM Sans', pattern: 'snow-lattice', snow: 'down', heading: 'Winter Stillness', message: 'Peaceful fjords, glowing hearths, and heartfelt wishes for the coming year.', footer: 'Vennlig hilsen' },
  { name: 'Barcelona Modernist Gold', category: 'Modern', region: 'Barcelona, Spain', layout: 'modern-arch', motif: 'star-crest', paletteIndex: 6, font: 'Playfair Display', pattern: 'art-deco-arch', snow: 'up', heading: 'Felices Fiestas', message: 'Color, warmth, and architectural beauty—wishing you a vibrant holiday celebration.', footer: 'Con cariño' },
  { name: 'San Francisco Mist & Pine', category: 'Modern', region: 'California, USA', layout: 'swiss-editorial', motif: 'pine-sprig', paletteIndex: 4, font: 'DM Sans', pattern: 'botanical-pine', snow: 'up', heading: 'Happy Holidays', message: 'Pacific coastal calm mixed with evergreen cheer for a restorative winter break.', footer: 'Warmest regards' },
  { name: 'Antwerp Minimal Brass', category: 'Modern', region: 'Antwerp, Belgium', layout: 'split-duotone', motif: 'monogram-diamond', paletteIndex: 11, font: 'Cormorant Garamond', pattern: 'gold-dust', snow: 'down', heading: 'Warmest Season', message: 'Crafted simplicity and genuine gratitude for another wonderful year together.', footer: 'Always warmly' },
  { name: 'Tallinn Frost Glass', category: 'Modern', region: 'Tallinn, Estonia', layout: 'frosted-glass', motif: 'candle-glow', paletteIndex: 4, font: 'Lora', pattern: 'snow-lattice', snow: 'up', heading: 'Nordic Winter Glow', message: 'Snow-dusted cobblestones and glowing candlelight to warm your winter nights.', footer: 'Häid Jõule' },

  // PHOTO (13 new + 1 core = 14)
  { name: 'Emerald Gallery Portrait', category: 'Photo', region: 'Studio Portrait', layout: 'photo-mat', motif: 'star-crest', paletteIndex: 0, font: 'Cormorant Garamond', pattern: 'gold-dust', snow: 'down', badge: 'Photo Ready', heading: 'Merry Christmas from Us', message: 'Our favorite snapshot from a year full of blessings—sending all our love to you!', footer: 'With love' },
  { name: 'Crimson Arch Family Card', category: 'Photo', region: 'Heirloom Mat', layout: 'photo-mat', motif: 'holly-crown', paletteIndex: 1, font: 'Playfair Display', pattern: 'botanical-pine', snow: 'down', badge: 'Photo Ready', heading: 'Warmest Holiday Love', message: 'Grateful for another year of laughter, milestones, and precious moments together.', footer: 'Love always' },
  { name: 'Midnight Starlight Portrait', category: 'Photo', region: 'Evening Keepsake', layout: 'photo-mat', motif: 'crescent-moon', paletteIndex: 2, font: 'Great Vibes', pattern: 'starlight-grid', snow: 'up', badge: 'Photo + Rising Snow', heading: 'Under Holiday Stars', message: 'Wishing your family a season as bright and joyful as these memories.', footer: 'Sending love' },
  { name: 'Alabaster Polaroid Minimal', category: 'Photo', region: 'Editorial Frame', layout: 'photo-mat', motif: 'pine-sprig', paletteIndex: 3, font: 'DM Sans', pattern: 'none', snow: 'down', heading: 'Happy Holidays!', message: 'A little moment from our year to brighten your fridge and your heart.', footer: 'XO, from our crew' },
  { name: 'Alpine Lodge Family Snapshot', category: 'Photo', region: 'Aspen Chalet', layout: 'photo-mat', motif: 'alpine-peaks', paletteIndex: 5, font: 'Lora', pattern: 'snow-lattice', snow: 'down', heading: 'Snowy Memories', message: 'Bundled up and grateful for every adventure this year brought our way.', footer: 'Stay cozy' },
  { name: 'Vintage Postcard Photo', category: 'Photo', region: 'Heritage Post', layout: 'vintage-post', motif: 'wax-seal', paletteIndex: 8, font: 'Cinzel', pattern: 'art-deco-arch', snow: 'down', orientation: 'landscape', heading: 'Greetings from Our Home', message: 'Sharing a snapshot of joy and wishing you the very merriest Christmas.', footer: 'With affection' },
  { name: 'Gatsby Gold Photo Frame', category: 'Photo', region: 'Art Deco Portrait', layout: 'art-deco-fan', motif: 'champagne-toast', paletteIndex: 7, font: 'Cormorant Garamond', pattern: 'gold-dust', snow: 'up', heading: 'Cheers to 2026!', message: 'Looking back with gratitude and looking forward with sparkling excitement.', footer: 'Love & cheers' },
  { name: 'Velvet Plum Portrait', category: 'Photo', region: 'Boutique Mat', layout: 'photo-mat', motif: 'candle-glow', paletteIndex: 6, font: 'Playfair Display', pattern: 'gold-dust', snow: 'swirl', heading: 'Warmest Wishes', message: 'May your home glow with love, laughter, and sweet togetherness this season.', footer: 'Fondly' },
  { name: 'Aurora Portrait Keepsake', category: 'Photo', region: 'Northern Portrait', layout: 'aurora-halo', motif: 'aurora-ribbons', paletteIndex: 4, font: 'Montserrat', pattern: 'starlight-grid', snow: 'up', heading: 'Magical Holidays', message: 'Sharing a glimpse of our favorite memories wrapped in northern light.', footer: 'Warm wishes' },
  { name: 'Champagne Silk Duo Frame', category: 'Photo', region: 'Bridal & Family', layout: 'photo-mat', motif: 'champagne-toast', paletteIndex: 11, font: 'Cormorant Garamond', pattern: 'gold-dust', snow: 'down', heading: 'Our First Holiday Together', message: 'Celebrating a wonderful year and sending warm holiday wishes to everyone we adore.', footer: 'With all our love' },
  { name: 'Nordic Pine Portrait', category: 'Photo', region: 'Scandi Home', layout: 'photo-mat', motif: 'pine-sprig', paletteIndex: 10, font: 'Lora', pattern: 'botanical-pine', snow: 'down', heading: 'Peace & Joy', message: 'From our pine-scented living room to yours—Merry Christmas and Happy New Year!', footer: 'Warmly' },
  { name: 'Executive Team Photo', category: 'Photo', region: 'Studio Team', layout: 'corporate-bar', motif: 'monogram-diamond', paletteIndex: 7, font: 'DM Sans', pattern: 'starlight-grid', snow: 'down', orientation: 'landscape', heading: 'Thank You from Our Team', message: 'Grateful for every client and colleague who made this year extraordinary.', footer: 'Best wishes for 2026' },
  { name: 'Storybook Family Snapshot', category: 'Photo', region: 'Cozy Home', layout: 'storybook-frame', motif: 'christmas-tree', paletteIndex: 8, font: 'Lora', pattern: 'snow-lattice', snow: 'down', heading: 'Merry Everything!', message: 'Hot cocoa, messy wrapping paper, and big smiles from our family to yours.', footer: 'Lots of love' },

  // ILLUSTRATED (13 new + 1 core = 14)
  { name: 'Leaping Reindeer Dusk', category: 'Illustrated', region: 'Lapland Tale', layout: 'celestial-sky', motif: 'reindeer-leap', paletteIndex: 2, font: 'Playfair Display', pattern: 'snow-lattice', snow: 'up', badge: 'Rising Snow', heading: 'Dash Away All!', message: 'May wonder, whimsy, and sleigh-bell joy race across your rooftops this Christmas Eve.', footer: 'Magic awaits' },
  { name: 'Cozy Lantern Wonderland', category: 'Illustrated', region: 'Alpine Village', layout: 'storybook-frame', motif: 'lantern-trio', paletteIndex: 8, font: 'Lora', pattern: 'gold-dust', snow: 'up', heading: 'Glowing Holiday Nights', message: 'Warm lanterns lighting the snowy path to home, family, and festive feasts.', footer: 'With holiday magic' },
  { name: 'Pine & Holly Wreath Tale', category: 'Illustrated', region: 'Botanical Sketch', layout: 'royal-medallion', motif: 'holly-crown', paletteIndex: 3, font: 'Cormorant Garamond', pattern: 'botanical-pine', snow: 'down', heading: 'Deck the Halls', message: 'Evergreen boughs, scarlet berries, and cheerful carols echoing through every room.', footer: 'Joyfully yours' },
  { name: 'Snowflake Crystal Atelier', category: 'Illustrated', region: 'Swiss Alps', layout: 'frosted-glass', motif: 'snowflake-emblem', paletteIndex: 5, font: 'Playfair Display', pattern: 'snow-lattice', snow: 'swirl', heading: 'Let It Snow!', message: 'No two snowflakes—and no two memories—are ever alike. Treasure every winter moment.', footer: 'Warmly' },
  { name: 'Advent Candle Storybook', category: 'Illustrated', region: 'Nuremberg Tale', layout: 'storybook-frame', motif: 'candle-glow', paletteIndex: 10, font: 'Lora', pattern: 'gold-dust', snow: 'up', heading: 'Light of the Season', message: 'One little flame warms the whole room—wishing you peace, hope, and gentle joy.', footer: 'With warmth' },
  { name: 'Emerald Forest Stag', category: 'Illustrated', region: 'Scottish Highlands', layout: 'double-foil', motif: 'reindeer-leap', paletteIndex: 0, font: 'Cinzel', pattern: 'botanical-pine', snow: 'down', heading: 'Winter Woodland Wishes', message: 'Quiet forests, crisp air, and noble holiday traditions shared with loved ones.', footer: 'Warmest greetings' },
  { name: 'Crimson Tree Jubilee', category: 'Illustrated', region: 'Holiday Workshop', layout: 'classic-arch', motif: 'christmas-tree', paletteIndex: 1, font: 'Playfair Display', pattern: 'gold-dust', snow: 'down', heading: 'O Christmas Tree!', message: 'Sparkling ornaments, wrapped surprises, and joyful mornings around the tree.', footer: 'Merry Christmas!' },
  { name: 'Alpine Peaks Sketchbook', category: 'Illustrated', region: 'Zermatt', layout: 'storybook-frame', motif: 'alpine-peaks', paletteIndex: 5, font: 'Lora', pattern: 'snow-lattice', snow: 'down', heading: 'Mountain Cheer', message: 'High spirits, powdery slopes, and warm fireside cocoa after a day in the snow.', footer: 'Happy Trails & Holidays' },
  { name: 'Champagne Fairy Lights', category: 'Illustrated', region: 'Festive Loft', layout: 'aurora-halo', motif: 'lantern-trio', paletteIndex: 11, font: 'Great Vibes', pattern: 'gold-dust', snow: 'up', badge: 'Rising Snow', heading: 'Twinkle & Toast', message: 'Fairy lights twinkling overhead and sweet holiday cheer in every glass.', footer: 'Cheers!' },
  { name: 'Botanical Cedar Keepsake', category: 'Illustrated', region: 'Botanical Studio', layout: 'swiss-editorial', motif: 'pine-sprig', paletteIndex: 3, font: 'Cormorant Garamond', pattern: 'botanical-pine', snow: 'down', heading: 'Evergreen Peace', message: 'Simple natural beauty and heartfelt gratitude for friends near and far.', footer: 'With love' },
  { name: 'Plum Sugarplum Fairy', category: 'Illustrated', region: 'Ballet Stage', layout: 'royal-medallion', motif: 'star-crest', paletteIndex: 6, font: 'Great Vibes', pattern: 'gold-dust', snow: 'up', heading: 'Sugarplum Dreams', message: 'A whimsical holiday swirl of music, magic, and sweet December memories.', footer: 'Sweetest wishes' },
  { name: 'Snowy Reindeer Post', category: 'Illustrated', region: 'North Pole Express', layout: 'vintage-post', motif: 'reindeer-leap', paletteIndex: 8, font: 'Cinzel', pattern: 'snow-lattice', snow: 'down', orientation: 'landscape', heading: 'Special Delivery!', message: 'Dispatched straight from the North Pole with sleighfuls of joy for your home.', footer: 'Signed with cheer' },
  { name: 'Sapphire Starlight Tree', category: 'Illustrated', region: 'Winter Square', layout: 'modern-arch', motif: 'christmas-tree', paletteIndex: 9, font: 'Montserrat', pattern: 'starlight-grid', snow: 'up', heading: 'Bright Holiday Nights', message: 'Gathering beneath the town square tree to celebrate friendship and hope.', footer: 'Happy Holidays' },

  // CORPORATE (13 new + 1 core = 14)
  { name: 'Zurich Private Bank Brass', category: 'Corporate', region: 'Zurich, Switzerland', layout: 'corporate-bar', motif: 'monogram-diamond', paletteIndex: 0, font: 'Cormorant Garamond', pattern: 'gold-dust', snow: 'down', orientation: 'landscape', badge: 'Executive', heading: 'Season’s Greetings & Appreciation', message: 'We extend our sincere gratitude for your continued confidence and partnership throughout 2026.', footer: 'With highest regards' },
  { name: 'Wall Street Navy & Gold', category: 'Corporate', region: 'New York, USA', layout: 'corporate-bar', motif: 'star-crest', paletteIndex: 9, font: 'DM Sans', pattern: 'starlight-grid', snow: 'up', orientation: 'landscape', heading: 'Wishing You a Prosperous New Year', message: 'Thank you for an inspiring year of shared achievements. May 2027 bring continued growth and success.', footer: 'Sincerely' },
  { name: 'London Legal Ivory', category: 'Corporate', region: 'City of London', layout: 'swiss-editorial', motif: 'monogram-diamond', paletteIndex: 3, font: 'Cormorant Garamond', pattern: 'none', snow: 'down', animated: false, orientation: 'landscape', heading: 'With Season’s Compliments', message: 'Sending warm holiday wishes to our valued clients, colleagues, and partners worldwide.', footer: 'With appreciation' },
  { name: 'Architectural Studio Concrete', category: 'Corporate', region: 'Tokyo / Berlin', layout: 'split-duotone', motif: 'monogram-diamond', paletteIndex: 7, font: 'Montserrat', pattern: 'starlight-grid', snow: 'up', orientation: 'landscape', heading: 'Designing a Bright 2027', message: 'Thank you for building remarkable work alongside us this year. Wishing you a restful holiday break.', footer: 'Warmly, the Studio' },
  { name: 'Global Burgundy Advisory', category: 'Corporate', region: 'Paris / London', layout: 'double-foil', motif: 'champagne-toast', paletteIndex: 1, font: 'Playfair Display', pattern: 'art-deco-arch', snow: 'down', orientation: 'landscape', heading: 'Year-End Gratitude', message: 'Celebrating the milestones we achieved together and wishing your team joy this festive season.', footer: 'Warmest executive regards' },
  { name: 'Nordic Tech Aurora', category: 'Corporate', region: 'Stockholm, Sweden', layout: 'aurora-halo', motif: 'aurora-ribbons', paletteIndex: 4, font: 'DM Sans', pattern: 'starlight-grid', snow: 'up', orientation: 'landscape', badge: 'Rising Snow', heading: 'Innovating Together', message: 'Thank you for your collaboration and trust. Wishing you bright ideas and joyful holidays.', footer: 'Best wishes' },
  { name: 'Boutique Agency Champagne', category: 'Corporate', region: 'Milan, Italy', layout: 'modern-arch', motif: 'champagne-toast', paletteIndex: 11, font: 'Playfair Display', pattern: 'gold-dust', snow: 'up', heading: 'Cheers to Partnership!', message: 'Raising a glass to every creative breakthrough we shared this year. Happy Holidays!', footer: 'With gratitude' },
  { name: 'Alpine Wealth Frosted', category: 'Corporate', region: 'Geneva, Switzerland', layout: 'frosted-glass', motif: 'alpine-peaks', paletteIndex: 5, font: 'DM Sans', pattern: 'snow-lattice', snow: 'down', orientation: 'landscape', heading: 'Steadfast Wishes', message: 'Thank you for entrusting us with your goals. Wishing you and yours a peaceful winter.', footer: 'Warm regards' },
  { name: 'Creative Atelier Botanical', category: 'Corporate', region: 'Copenhagen', layout: 'swiss-editorial', motif: 'pine-sprig', paletteIndex: 10, font: 'DM Sans', pattern: 'botanical-pine', snow: 'down', orientation: 'landscape', heading: 'Happy Holidays from Our Studio', message: 'Wishing our partners and clients restorative moments and fresh inspiration ahead.', footer: 'Warmly' },
  { name: 'Hospitality Royal Crest', category: 'Corporate', region: 'Vienna / Monaco', layout: 'royal-medallion', motif: 'star-crest', paletteIndex: 0, font: 'Cinzel', pattern: 'gold-dust', snow: 'up', heading: 'Warmest Hospitality', message: 'It has been our privilege to welcome and serve you this year. Joyous holidays to you.', footer: 'At your service' },
  { name: 'Heritage Law Parchment', category: 'Corporate', region: 'Boston, USA', layout: 'vintage-post', motif: 'wax-seal', paletteIndex: 8, font: 'Cinzel', pattern: 'art-deco-arch', snow: 'down', orientation: 'landscape', heading: 'Season’s Appreciation', message: 'With sincere thanks for your partnership and every best wish for the coming year.', footer: 'Respectfully yours' },
  { name: 'Venture Plum Horizon', category: 'Corporate', region: 'San Francisco', layout: 'corporate-bar', motif: 'star-crest', paletteIndex: 6, font: 'Montserrat', pattern: 'starlight-grid', snow: 'up', orientation: 'landscape', heading: 'Onward to 2027', message: 'Grateful for bold founders, dedicated teams, and shared momentum throughout the year.', footer: 'Warmest wishes' },
  { name: 'Emerald Summit Executive', category: 'Corporate', region: 'Singapore / Zurich', layout: 'split-duotone', motif: 'monogram-diamond', paletteIndex: 0, font: 'DM Sans', pattern: 'gold-dust', snow: 'up', orientation: 'landscape', heading: 'Global Holiday Greetings', message: 'Thank you for an exceptional year of collaboration across borders and time zones.', footer: 'Warm regards' },
];

// Add 13 more curated global designs to reach 10 + 98 = 108 total templates
const EXTRA_WORLD_SPECS: SeedSpec[] = [
  { name: 'Santorini Winter Blue', category: 'Luxury', region: 'Aegean Dusk', layout: 'frosted-glass', motif: 'crescent-moon', paletteIndex: 9, font: 'Cormorant Garamond', pattern: 'snow-lattice', snow: 'up', heading: 'Aegean Starlight', message: 'Crisp blue horizons and golden winter stars shining bright over your holiday table.', footer: 'With warmth' },
  { name: 'Savile Row Pinstripe Gold', category: 'Luxury', region: 'London, UK', layout: 'art-deco-fan', motif: 'monogram-diamond', paletteIndex: 7, font: 'Cinzel', pattern: 'starlight-grid', snow: 'down', heading: 'Bespoke Holiday Cheer', message: 'Tailored warmth, timeless manners, and festive celebrations crafted for you.', footer: 'With distinction' },
  { name: 'St. Lucia Candle Crown', category: 'Classic', region: 'Sweden', layout: 'classic-arch', motif: 'candle-glow', paletteIndex: 8, font: 'Lora', pattern: 'gold-dust', snow: 'down', heading: 'Light in the Winter Dark', message: 'Celebrating radiant candlelight, saffron warmth, and joyful Nordic song.', footer: 'God Jul' },
  { name: 'Rioja Crimson Reserve', category: 'Luxury', region: 'Madrid, Spain', layout: 'royal-medallion', motif: 'champagne-toast', paletteIndex: 1, font: 'Playfair Display', pattern: 'gold-dust', snow: 'up', heading: 'Feliz Navidad', message: 'Deep velvet warmth and celebratory toasts with the people who mean the most.', footer: 'Con todo cariño' },
  { name: 'Sapporo Snow Festival', category: 'Celestial', region: 'Hokkaido, Japan', layout: 'aurora-halo', motif: 'snowflake-emblem', paletteIndex: 5, font: 'DM Sans', pattern: 'snow-lattice', snow: 'up', badge: 'Rising Snow', heading: 'Crystal Ice Magic', message: 'Illuminated ice sculptures and upward-drifting snow beneath peaceful northern stars.', footer: 'Winter wishes' },
  { name: 'Lisbon Golden Tile Noel', category: 'Modern', region: 'Lisbon, Portugal', layout: 'split-duotone', motif: 'star-crest', paletteIndex: 9, font: 'Playfair Display', pattern: 'art-deco-arch', snow: 'down', heading: 'Boas Festas', message: 'Atlantic light, timeless tilework, and warm family laughter this December.', footer: 'Com carinho' },
  { name: 'Banff Glacier Emerald', category: 'Photo', region: 'Canadian Rockies', layout: 'photo-mat', motif: 'alpine-peaks', paletteIndex: 4, font: 'Montserrat', pattern: 'snow-lattice', snow: 'down', badge: 'Photo Ready', heading: 'Wild & Cozy Holidays', message: 'Mountain peaks, pine air, and our favorite photo from an unforgettable year.', footer: 'Love from us' },
  { name: 'Gingerbread Manor Lights', category: 'Illustrated', region: 'Alpine Bakery', layout: 'storybook-frame', motif: 'christmas-tree', paletteIndex: 11, font: 'Lora', pattern: 'gold-dust', snow: 'swirl', heading: 'Sweet Holiday Magic', message: 'Sugar-frosted eaves, warm cinnamon spice, and festive giggles in every corner.', footer: 'Sweetest Christmas' },
  { name: 'Royal Observatory Midnight', category: 'Celestial', region: 'Edinburgh Skies', layout: 'celestial-sky', motif: 'star-crest', paletteIndex: 2, font: 'Cormorant Garamond', pattern: 'starlight-grid', snow: 'up', badge: 'Rising Snow', heading: 'Heaven & Earth Rejoice', message: 'Gazing up at rising winter stardust and wishing you enduring peace.', footer: 'Warmly' },
  { name: 'Cannes Riviera Winter Gala', category: 'Luxury', region: 'French Riviera', layout: 'double-foil', motif: 'champagne-toast', paletteIndex: 6, font: 'Great Vibes', pattern: 'gold-dust', snow: 'up', heading: 'Éclat de Noël', message: 'Riviera elegance, rose-gold shimmer, and sparkling moments all season long.', footer: 'Bises & Noel' },
  { name: 'Nordic Reindeer Silhouette', category: 'Illustrated', region: 'Finnish Tundra', layout: 'aurora-halo', motif: 'reindeer-leap', paletteIndex: 4, font: 'Lora', pattern: 'starlight-grid', snow: 'up', badge: 'Rising Snow', heading: 'Tundra Twilight', message: 'Quiet snowfields glowing beneath northern skies—sending wonder your way.', footer: 'Happy Holidays' },
  { name: 'Manhattan Skyline Executive', category: 'Corporate', region: 'Midtown NYC', layout: 'corporate-bar', motif: 'champagne-toast', paletteIndex: 7, font: 'Montserrat', pattern: 'art-deco-arch', snow: 'up', orientation: 'landscape', heading: 'Cheers to a Remarkable Year', message: 'With gratitude for your partnership and every best wish for a brilliant New Year.', footer: 'Executive Team' },
  { name: 'Kensington Wax Seal Keepsake', category: 'Classic', region: 'Kensington, UK', layout: 'vintage-post', motif: 'wax-seal', paletteIndex: 8, font: 'Cormorant Garamond', pattern: 'botanical-pine', snow: 'down', orientation: 'landscape', heading: 'With Fondest Wishes', message: 'Sealed with tradition and sent across the miles to wish you a joyful Christmas.', footer: 'Yours warmly' },
];

function slugifyId(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function buildGeneratedTemplate(spec: SeedSpec): CardTemplateMeta {
  const palette = PALETTES[spec.paletteIndex] ?? PALETTES[0];
  const animated = spec.animated ?? true;
  const decorations: DecorationSettings = {
    fallingSnow: animated && (spec.snow === 'up' || spec.snow === 'swirl' || spec.category !== 'Corporate'),
    twinklingStars: animated && (spec.category === 'Celestial' || spec.category === 'Luxury' || spec.snow === 'up'),
    christmasLights: spec.layout === 'storybook-frame' || spec.layout === 'classic-arch',
    ornaments: spec.layout === 'double-foil' || spec.layout === 'royal-medallion',
    cornerFiligree: spec.layout === 'double-foil' || spec.layout === 'art-deco-fan' || spec.layout === 'swiss-editorial',
    floatingElements: animated,
  };

  return {
    id: slugifyId(spec.name),
    name: spec.name,
    category: spec.category,
    regionTag: spec.region,
    tagline: `${spec.region} • ${palette.theme}`,
    description: `${spec.region}-inspired ${spec.category.toLowerCase()} greeting featuring ${spec.layout.replace('-', ' ')} architecture, ${spec.font} typography, and ${spec.snow === 'up' ? 'rising' : spec.snow === 'swirl' ? 'swirling' : 'gentle'} snowfall.`,
    badge: spec.badge,
    supportsPhotoProminent: spec.category === 'Photo',
    layoutArchetype: spec.layout,
    motifId: spec.motif,
    defaultOrientation: spec.orientation ?? 'portrait',
    defaultTheme: palette.theme,
    defaultFontFamily: spec.font,
    defaultTextColor: palette.text,
    defaultAccentColor: palette.accent,
    defaultBackground: palette.bg,
    defaultPattern: spec.pattern,
    defaultHeading: spec.heading,
    defaultMessage: spec.message,
    defaultFooter: spec.footer,
    defaultSnowDirection: spec.snow,
    defaultAnimationsEnabled: animated,
    defaultDecorations: decorations,
    previewSwatches: palette.swatches,
  };
}

export const CARD_TEMPLATES: CardTemplateMeta[] = [
  ...CORE_TEMPLATES,
  ...WORLD_TEMPLATE_SPECS.map(buildGeneratedTemplate),
  ...EXTRA_WORLD_SPECS.map(buildGeneratedTemplate),
];

export const TEMPLATE_BY_ID: Record<TemplateId, CardTemplateMeta> = CARD_TEMPLATES.reduce(
  (acc, tpl) => {
    acc[tpl.id] = tpl;
    return acc;
  },
  {} as Record<TemplateId, CardTemplateMeta>,
);

export const FONT_OPTIONS: { value: CardFontFamily; label: string; styleTag: string }[] = [
  { value: 'Cormorant Garamond', label: 'Cormorant Garamond', styleTag: 'Luxury Serif' },
  { value: 'Playfair Display', label: 'Playfair Display', styleTag: 'Editorial Serif' },
  { value: 'Cinzel', label: 'Cinzel', styleTag: 'Classical Crest' },
  { value: 'Great Vibes', label: 'Great Vibes', styleTag: 'Calligraphy Script' },
  { value: 'Lora', label: 'Lora', styleTag: 'Storybook Serif' },
  { value: 'Montserrat', label: 'Montserrat', styleTag: 'Modern Geometric' },
  { value: 'DM Sans', label: 'DM Sans', styleTag: 'Clean Executive' },
];

export const SOLID_BACKGROUNDS: { name: string; value: string }[] = [
  { name: 'Emerald Velvet', value: '#0B3B2C' },
  { name: 'Deep Burgundy', value: '#5C1222' },
  { name: 'Midnight Indigo', value: '#0C192C' },
  { name: 'Obsidian Pine', value: '#0A1E18' },
  { name: 'Warm Alabaster', value: '#FAF7F0' },
  { name: 'Antique Parchment', value: '#EFE3CE' },
  { name: 'Slate Charcoal', value: '#171E26' },
  { name: 'Winter Sky', value: '#1C3B57' },
];

export const GRADIENT_BACKGROUNDS: { name: string; value: string }[] = [
  {
    name: 'Emerald & Gold Dusk',
    value: 'linear-gradient(155deg, #062118 0%, #0F4C3A 55%, #071F17 100%)',
  },
  {
    name: 'Crimson Hearth',
    value: 'linear-gradient(160deg, #4A0D1B 0%, #7A192E 52%, #330711 100%)',
  },
  {
    name: 'Starlit Midnight',
    value: 'radial-gradient(circle at 50% 20%, #1C3866 0%, #0C192C 58%, #060D1A 100%)',
  },
  {
    name: 'Aurora Borealis',
    value: 'linear-gradient(150deg, #041C24 0%, #0D3B46 52%, #0B253A 100%)',
  },
  {
    name: 'Champagne Silk',
    value: 'linear-gradient(145deg, #FCFBF8 0%, #F3E9D2 55%, #E7D6B3 100%)',
  },
  {
    name: 'Velvet Plum Gold',
    value: 'linear-gradient(155deg, #270B22 0%, #4C1640 54%, #1E081B 100%)',
  },
];

export const PATTERN_OPTIONS: { id: PatternId; name: string }[] = [
  { id: 'none', name: 'Clean Canvas' },
  { id: 'gold-dust', name: 'Champagne Dust' },
  { id: 'snow-lattice', name: 'Snowflake Lattice' },
  { id: 'botanical-pine', name: 'Pine & Holly' },
  { id: 'art-deco-arch', name: 'Gilded Arch' },
  { id: 'starlight-grid', name: 'Celestial Grid' },
];

export const TEXT_COLOR_PRESETS = [
  { name: 'Snow Cream', value: '#FBF6E6' },
  { name: 'Pure White', value: '#FFFFFF' },
  { name: 'Champagne', value: '#E6C86E' },
  { name: 'Ice Blue', value: '#E0F2FE' },
  { name: 'Deep Forest', value: '#15241E' },
  { name: 'Burgundy Ink', value: '#4A0D1B' },
  { name: 'Espresso', value: '#2E1E16' },
];

export const ACCENT_COLOR_PRESETS = [
  { name: 'Champagne Gold', value: '#D4AF37' },
  { name: 'Pale Brass', value: '#E6C86E' },
  { name: 'Aurora Mint', value: '#7BF1A8' },
  { name: 'Holly Crimson', value: '#B42338' },
  { name: 'Pine Emerald', value: '#146B50' },
  { name: 'Frost Blue', value: '#BDE0FE' },
  { name: 'Antique Bronze', value: '#9C7A24' },
];
