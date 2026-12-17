import { createCardFromTemplate } from '../hooks/useCardStudio';
import { ChristmasCard, TemplateId } from '../types/card';
import { TEMPLATE_BY_ID } from '../data/templates';

interface SharePayload {
  t: TemplateId;
  r: string;
  h: string;
  m: string;
  f: string;
  s: string;
  y: string;
  ff?: ChristmasCard['fontFamily'];
  tc?: string;
  ac?: string;
  bg?: string;
  bm?: ChristmasCard['backgroundMode'];
  bp?: ChristmasCard['backgroundPattern'];
  ae?: boolean;
  ai?: ChristmasCard['animationIntensity'];
  as?: ChristmasCard['animationSpeed'];
  sd?: ChristmasCard['snowDirection'];
  o?: ChristmasCard['orientation'];
  ps?: ChristmasCard['photoShape'];
  d?: ChristmasCard['decorations'];
}

function encodeUtf8Base64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeUtf8Base64Url(input: string): string {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((input.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function buildShareableCardUrl(card: ChristmasCard): { url: string; photoOmitted: boolean } {
  const payload: SharePayload = {
    t: card.templateId,
    r: card.recipient,
    h: card.heading,
    m: card.message,
    f: card.footer,
    s: card.sender,
    y: card.year,
    ff: card.fontFamily,
    tc: card.textColor,
    ac: card.accentColor,
    bg: card.backgroundMode === 'image' ? undefined : card.background,
    bm: card.backgroundMode === 'image' ? 'template' : card.backgroundMode,
    bp: card.backgroundPattern,
    ae: card.animationsEnabled,
    ai: card.animationIntensity,
    as: card.animationSpeed,
    sd: card.snowDirection,
    o: card.orientation,
    ps: card.photoShape,
    d: card.decorations,
  };

  const encoded = encodeUtf8Base64Url(JSON.stringify(payload));
  const base = `${window.location.origin}${window.location.pathname}`;
  return {
    url: `${base}?card=${encoded}`,
    photoOmitted: Boolean(card.photo),
  };
}

export function parseSharedCardFromUrl(search: string): ChristmasCard | null {
  try {
    const params = new URLSearchParams(search);
    const token = params.get('card');
    if (!token) return null;

    const raw = decodeUtf8Base64Url(token);
    const data = JSON.parse(raw) as Partial<SharePayload>;
    if (!data.t || !TEMPLATE_BY_ID[data.t]) return null;

    const base = createCardFromTemplate(data.t);
    return {
      ...base,
      recipient: typeof data.r === 'string' ? data.r.slice(0, 80) : base.recipient,
      heading: typeof data.h === 'string' ? data.h.slice(0, 70) : base.heading,
      message: typeof data.m === 'string' ? data.m.slice(0, 380) : base.message,
      footer: typeof data.f === 'string' ? data.f.slice(0, 60) : base.footer,
      sender: typeof data.s === 'string' ? data.s.slice(0, 70) : base.sender,
      year: typeof data.y === 'string' ? data.y.slice(0, 10) : base.year,
      fontFamily: data.ff ?? base.fontFamily,
      textColor: data.tc ?? base.textColor,
      accentColor: data.ac ?? base.accentColor,
      background: data.bg ?? base.background,
      backgroundMode: data.bm ?? base.backgroundMode,
      backgroundPattern: data.bp ?? base.backgroundPattern,
      animationsEnabled: data.ae ?? true,
      animationIntensity: data.ai ?? base.animationIntensity,
      animationSpeed: data.as ?? base.animationSpeed,
      snowDirection: data.sd ?? base.snowDirection,
      orientation: data.o ?? base.orientation,
      photoShape: data.ps ?? base.photoShape,
      decorations: data.d ? { ...base.decorations, ...data.d } : base.decorations,
    };
  } catch {
    return null;
  }
}
