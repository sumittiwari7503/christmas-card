import { ChristmasCard } from '../types/card';
import { escapeHtml, isSafeImageDataUrl, sanitizeCssValue } from './sanitizers';

function getTemplateTopMarkup(card: ChristmasCard, accent: string): string {
  switch (card.layoutArchetype) {
    case 'double-foil':
    case 'royal-medallion':
    case 'art-deco-fan':
    case 'aurora-halo':
      return `<div style="text-align:center;">
        <svg width="36" height="36" viewBox="0 0 48 48" style="margin:0 auto 4px;display:block;">
          <path d="M24 3 L27.5 18.5 L43 22 L27.5 25.5 L24 41 L20.5 25.5 L5 22 L20.5 18.5 Z" fill="${accent}"/>
        </svg>
        <div class="card-kicker">NOËL • <span id="outYear">${escapeHtml(card.year)}</span></div>
      </div>`;
    case 'classic-arch':
      return `<div style="text-align:center;">
        <svg width="46" height="26" viewBox="0 0 64 36" style="margin:0 auto 4px;display:block;">
          <path d="M32 18 C22 8, 12 10, 8 18 C16 22, 24 22, 32 18 Z" fill="#165B33"/>
          <path d="M32 18 C42 8, 52 10, 56 18 C48 22, 40 22, 32 18 Z" fill="#165B33"/>
          <circle cx="32" cy="18" r="4" fill="#9E1B32"/><circle cx="27" cy="21" r="3" fill="#B91C3C"/><circle cx="37" cy="21" r="3" fill="#B91C3C"/>
        </svg>
        <div class="card-kicker"><span id="outYear">${escapeHtml(card.year)}</span> Holiday Edition</div>
      </div>`;
    case 'celestial-sky':
      return `<div style="text-align:center;">
        <svg width="108" height="54" viewBox="0 0 120 64" style="margin:0 auto;display:block;">
          <path d="M52 12 A20 20 0 1 0 72 44 A15 15 0 1 1 52 12 Z" fill="${accent}"/>
          <circle cx="88" cy="18" r="2" fill="${accent}"/><circle cx="98" cy="30" r="1.5" fill="${accent}"/><circle cx="26" cy="24" r="1.8" fill="${accent}"/>
        </svg>
        <div class="card-kicker"><span id="outYear">${escapeHtml(card.year)}</span></div>
      </div>`;
    case 'swiss-editorial':
      return `<div style="display:flex;justify-content:space-between;align-items:flex-start;">
        <svg width="48" height="48" viewBox="0 0 64 64">
          <path d="M14 52 C22 36, 36 22, 50 12" stroke="#2D5A43" stroke-width="1.8" fill="none"/>
          <path d="M24 39 L16 31 M31 32 L24 22 M39 24 L33 15 M27 36 L38 35 M35 28 L46 27" stroke="#2D5A43" stroke-width="1.3"/>
          <circle cx="29" cy="34" r="2.4" fill="${accent}"/><circle cx="40" cy="22" r="2.1" fill="${accent}"/>
        </svg>
        <div class="card-kicker">DEC <span id="outYear">${escapeHtml(card.year)}</span></div>
      </div>`;
    case 'vintage-post':
      return `<div style="display:flex;justify-content:space-between;align-items:flex-start;">
        <div class="card-kicker">HOLIDAY POST • <span id="outYear">${escapeHtml(card.year)}</span></div>
        <div style="border:1.5px dotted ${accent};padding:4px 8px;text-align:center;font-size:10px;font-weight:700;color:${accent};">25 DEC<br/>NOËL</div>
      </div>`;
    case 'storybook-frame':
      return `<div style="text-align:center;">
        <div class="card-kicker" style="margin-bottom:6px;">HOLIDAY WISHES • <span id="outYear">${escapeHtml(card.year)}</span></div>
        ${
          !isSafeImageDataUrl(card.photo)
            ? `<svg width="106" height="92" viewBox="0 0 120 110" style="margin:0 auto;display:block;">
                <polygon points="60,8 42,36 78,36" fill="#1B5E43"/><polygon points="60,24 34,58 86,58" fill="#154D36"/><polygon points="60,42 26,82 94,82" fill="#0F3E2B"/>
                <rect x="53" y="82" width="14" height="14" rx="2" fill="#6D4C3D"/>
                <circle cx="52" cy="44" r="3" fill="#C23B3B"/><circle cx="70" cy="52" r="3" fill="#E6C86E"/><circle cx="44" cy="68" r="3.2" fill="#E6C86E"/>
              </svg>`
            : ''
        }
      </div>`;
    default:
      return `<div class="card-kicker">SEASON’S GREETINGS • <span id="outYear">${escapeHtml(card.year)}</span></div>`;
  }
}

/**
 * Generates a completely self-contained, offline-capable, editable HTML file
 * preserving the customer's chosen template, typography, colors, photo, and animations.
 */
export function generateStandaloneCardHtml(card: ChristmasCard): string {
  const safeAccent = sanitizeCssValue(card.accentColor, '#D4AF37');
  const safeTextColor = sanitizeCssValue(card.textColor, '#FBF6E6');
  const safeBg =
    card.backgroundMode === 'image' && isSafeImageDataUrl(card.backgroundImage)
      ? `linear-gradient(rgba(10,16,20,0.42), rgba(10,16,20,0.48)), url("${card.backgroundImage}") center/cover no-repeat`
      : sanitizeCssValue(card.background, '#0B3B2C');

  const safePhoto = isSafeImageDataUrl(card.photo) ? card.photo : '';
  const safeStateJson = JSON.stringify({
    templateId: card.templateId,
    sender: card.sender,
    recipient: card.recipient,
    heading: card.heading,
    message: card.message,
    footer: card.footer,
    year: card.year,
    textColor: safeTextColor,
    accentColor: safeAccent,
    background: safeBg,
    fontFamily: card.fontFamily,
    fontSize: card.fontSize,
    fontWeight: card.fontWeight,
    textAlign: card.textAlign,
    letterSpacing: card.letterSpacing,
    lineHeight: card.lineHeight,
    animationsEnabled: card.animationsEnabled,
    animationSpeed: card.animationSpeed,
    orientation: card.orientation,
    photoShape: card.photoShape,
    photoZoom: card.photoZoom,
    photoPosX: card.photoPosX,
    photoPosY: card.photoPosY,
  }).replace(/</g, '\\u003c');

  const isLandscape = card.orientation === 'landscape';
  const radiusMap = {
    rounded: '14px',
    rect: '2px',
    arch: '999px 999px 12px 12px',
    circle: '50%',
  };
  const photoRadius = radiusMap[card.photoShape] ?? '14px';

  const snowHtml = card.decorations.fallingSnow
    ? Array.from({ length: 12 })
        .map((_, idx) => {
          const left = 6 + ((idx * 8) % 90);
          const dur = 7.5 + (idx % 4) * 1.1;
          const delay = -(idx * 0.8);
          const size = 4 + (idx % 4);
          return `<span class="ccs-snow" style="left:${left}%;width:${size}px;height:${size}px;animation-duration:${dur}s;animation-delay:${delay}s"></span>`;
        })
        .join('')
    : '';

  const starsHtml = card.decorations.twinklingStars
    ? [
        { t: '10%', l: '12%' },
        { t: '15%', l: '85%' },
        { t: '26%', l: '19%' },
        { t: '76%', l: '14%' },
        { t: '82%', l: '86%' },
      ]
        .map(
          (s, idx) =>
            `<span class="ccs-star" style="top:${s.t};left:${s.l};animation-delay:${-idx * 0.6}s">✦</span>`,
        )
        .join('')
    : '';

  const lightsHtml = card.decorations.christmasLights
    ? `<div class="ccs-lights">${['#F6D365', '#E85D75', '#7BDFF2', '#F9E79F', '#52B788', '#F6D365', '#E85D75']
        .map(
          (c, i) =>
            `<span class="ccs-bulb" style="background:${c};color:${c};animation-delay:${-i * 0.35}s"></span>`,
        )
        .join('')}</div>`
    : '';

  const photoMarkup = safePhoto
    ? `<div class="ccs-photo-wrap"><img src="${safePhoto}" alt="Holiday memory" /></div>`
    : '';

  const innerStyleClass =
    card.layoutArchetype === 'classic-arch'
      ? 'is-classic-arch'
      : card.layoutArchetype === 'modern-arch'
        ? 'is-modern-arch'
        : card.layoutArchetype === 'vintage-post'
          ? 'is-vintage-post'
          : card.layoutArchetype === 'swiss-editorial'
            ? 'is-minimal-rule'
            : card.layoutArchetype === 'corporate-bar'
              ? 'is-corporate-bar'
              : card.layoutArchetype === 'frosted-glass'
                ? 'is-glass-panel'
                : 'is-luxury-frame';

  const mountainSvg =
    card.layoutArchetype === 'frosted-glass'
      ? `<svg viewBox="0 0 400 64" preserveAspectRatio="none" style="position:absolute;bottom:0;left:0;width:100%;height:54px;opacity:0.72;z-index:1;pointer-events:none;">
          <path d="M0 64 L0 38 L55 14 L112 42 L178 10 L246 40 L316 16 L400 42 L400 64 Z" fill="#091829"/>
        </svg>`
      : '';

  const snowAnimName =
    card.snowDirection === 'up'
      ? 'snowRise'
      : card.snowDirection === 'swirl'
        ? 'snowRise'
        : 'snowFall';

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(card.heading)} — Christmas Card Studio</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@400;500;600;700&family=Great+Vibes&family=Lora:ital,wght@0,400;0,600;1,400&family=Montserrat:wght@400;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    :root {
      --card-bg: ${safeBg};
      --card-text: ${safeTextColor};
      --card-accent: ${safeAccent};
      --card-font: '${escapeHtml(card.fontFamily)}', Georgia, serif;
      --card-size: ${card.fontSize}px;
      --card-weight: ${card.fontWeight};
      --card-align: ${card.textAlign};
      --card-tracking: ${card.letterSpacing}em;
      --card-leading: ${card.lineHeight};
    }
    body {
      margin: 0;
      min-height: 100vh;
      font-family: 'DM Sans', system-ui, -apple-system, sans-serif;
      background: radial-gradient(circle at 50% 20%, #102a21 0%, #071410 100%);
      color: #fbfaf7;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 24px 16px 40px;
    }
    .toolbar {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 18px;
      background: rgba(255,255,255,0.08);
      border: 1px solid rgba(212,175,55,0.35);
      padding: 8px 12px;
      border-radius: 999px;
      backdrop-filter: blur(8px);
    }
    .toolbar button {
      border: 1px solid rgba(255,255,255,0.2);
      background: rgba(255,255,255,0.09);
      color: #fbf6e6;
      padding: 7px 14px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    .toolbar button.primary {
      background: #d4af37;
      color: #062118;
      border-color: #d4af37;
    }
    .studio-shell {
      display: flex;
      flex-wrap: wrap;
      gap: 24px;
      align-items: flex-start;
      justify-content: center;
      width: 100%;
      max-width: 1060px;
    }
    .edit-drawer {
      width: 320px;
      max-width: 100%;
      background: #fbfaf7;
      color: #151c19;
      border-radius: 16px;
      padding: 18px;
      box-shadow: 0 20px 50px rgba(0,0,0,0.35);
      display: none;
    }
    .edit-drawer.is-open { display: block; }
    .edit-drawer h3 {
      margin: 0 0 12px;
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 24px;
      color: #0b3b2c;
    }
    .field { margin-bottom: 11px; }
    .field label {
      display: block;
      font-size: 11.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #36413d;
      margin-bottom: 4px;
    }
    .field input, .field textarea, .field select {
      width: 100%;
      padding: 8px 10px;
      border-radius: 8px;
      border: 1px solid #d4cbb9;
      font-size: 13.5px;
      font-family: inherit;
    }
    .field textarea { min-height: 76px; resize: vertical; }
    .save-copy-btn {
      width: 100%;
      margin-top: 6px;
      padding: 10px 14px;
      border-radius: 10px;
      border: none;
      background: #0b3b2c;
      color: #f5e6b8;
      font-weight: 700;
      font-size: 13px;
      cursor: pointer;
    }
    .card-stage {
      position: relative;
      width: 100%;
      max-width: ${isLandscape ? '620px' : '460px'};
      aspect-ratio: ${isLandscape ? '7 / 5' : '5 / 7'};
      background: var(--card-bg);
      color: var(--card-text);
      font-family: var(--card-font);
      font-size: var(--card-size);
      text-align: var(--card-align);
      letter-spacing: var(--card-tracking);
      line-height: var(--card-leading);
      border-radius: 14px;
      padding: 24px;
      overflow: hidden;
      box-shadow: 0 28px 70px rgba(0,0,0,0.45);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .card-inner {
      position: relative;
      z-index: 3;
      height: 100%;
      padding: 20px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .card-inner.is-luxury-frame { border: 1.5px solid var(--card-accent); background: rgba(0,0,0,0.06); }
    .card-inner.is-classic-arch { border: 1.5px solid var(--card-accent); border-radius: 160px 160px 14px 14px; background: rgba(251, 246, 230, 0.94); color: #3B0A16; }
    .card-inner.is-modern-arch { border: 1.5px solid var(--card-accent); border-radius: 160px 160px 10px 10px; }
    .card-inner.is-vintage-post { border: 2px dashed var(--card-accent); border-radius: 10px; background: rgba(255,250,242,0.34); }
    .card-inner.is-minimal-rule { border-left: 2.5px solid var(--card-accent); }
    .card-inner.is-corporate-bar { border-left: 4px solid var(--card-accent); padding-left: 24px; }
    .card-inner.is-glass-panel { border: 1px solid rgba(189,224,254,0.38); border-radius: 16px; background: rgba(10, 25, 44, 0.54); backdrop-filter: blur(8px); }
    .card-kicker {
      font-size: 0.7em;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--card-accent);
      font-weight: 700;
    }
    .card-recipient {
      font-size: 0.8em;
      color: var(--card-accent);
      font-style: italic;
      margin-bottom: 4px;
    }
    .card-heading {
      margin: 0;
      font-size: 1.9em;
      font-weight: var(--card-weight);
      line-height: 1.12;
    }
    .card-divider {
      width: 56px;
      height: 1px;
      background: var(--card-accent);
      margin: 10px auto;
      opacity: 0.8;
    }
    .card-message {
      margin: 0;
      font-size: 0.92em;
      white-space: pre-line;
    }
    .card-footer-block {
      border-top: 1px solid rgba(212,175,55,0.35);
      padding-top: 10px;
      font-size: 0.78em;
    }
    .ccs-photo-wrap {
      margin: 10px auto;
      width: ${card.templateId === 'family-photo' ? '260px' : '145px'};
      height: ${card.templateId === 'family-photo' ? '185px' : '118px'};
      border-radius: ${photoRadius};
      border: 2.5px solid var(--card-accent);
      overflow: hidden;
      flex-shrink: 0;
    }
    .ccs-photo-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: ${card.photoPosX}% ${card.photoPosY}%;
      transform: scale(${card.photoZoom});
    }
    .ccs-snow {
      position: absolute;
      top: 0;
      border-radius: 50%;
      background: radial-gradient(circle, #fff 35%, rgba(255,255,255,0.15) 100%);
      pointer-events: none;
      z-index: 2;
      animation: ${snowAnimName} linear infinite;
    }
    .ccs-star {
      position: absolute;
      color: var(--card-accent);
      font-size: 13px;
      pointer-events: none;
      z-index: 2;
      animation: twinkle 3s ease-in-out infinite;
    }
    .ccs-lights {
      position: absolute;
      top: 6px;
      left: 16px;
      right: 16px;
      display: flex;
      justify-content: space-around;
      z-index: 2;
      pointer-events: none;
    }
    .ccs-bulb {
      width: 8px;
      height: 11px;
      border-radius: 50%;
      animation: bulbGlow 2.4s ease-in-out infinite;
    }
    .no-anim .ccs-snow, .no-anim .ccs-star, .no-anim .ccs-bulb {
      animation: none !important;
      opacity: 0.4;
    }
    @keyframes snowFall {
      0% { transform: translateY(-10%); opacity: 0; }
      15% { opacity: 0.85; }
      85% { opacity: 0.85; }
      100% { transform: translateY(680px); opacity: 0; }
    }
    @keyframes snowRise {
      0% { transform: translateY(680px) scale(0.8); opacity: 0; }
      15% { opacity: 0.85; }
      85% { opacity: 0.85; }
      100% { transform: translateY(-12%) scale(1.1); opacity: 0; }
    }
    @keyframes twinkle {
      0%, 100% { opacity: 0.25; transform: scale(0.8); }
      50% { opacity: 1; transform: scale(1.2); }
    }
    @keyframes bulbGlow {
      0%, 100% { opacity: 0.5; filter: drop-shadow(0 0 2px currentColor); }
      50% { opacity: 1; filter: drop-shadow(0 0 8px currentColor); }
    }
    @media (prefers-reduced-motion: reduce) {
      .ccs-snow, .ccs-star, .ccs-bulb { animation: none !important; }
    }
    @media print {
      body { background: #fff !important; padding: 0; }
      .toolbar, .edit-drawer { display: none !important; }
      .card-stage { box-shadow: none !important; width: ${isLandscape ? '7in' : '5in'}; height: ${isLandscape ? '5in' : '7in'}; max-width: none; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <button type="button" class="primary" id="toggleEditBtn">Edit Card</button>
    <button type="button" id="toggleAnimBtn">${card.animationsEnabled ? 'Pause Animations' : 'Enable Animations'}</button>
    <button type="button" id="printBtn">Print Card</button>
  </div>

  <div class="studio-shell">
    <aside class="edit-drawer" id="editDrawer" aria-label="Card personalization controls">
      <h3>Personalize Card</h3>
      <div class="field">
        <label for="inpRecipient">Recipient</label>
        <input id="inpRecipient" type="text" value="${escapeHtml(card.recipient)}" />
      </div>
      <div class="field">
        <label for="inpHeading">Heading</label>
        <input id="inpHeading" type="text" value="${escapeHtml(card.heading)}" />
      </div>
      <div class="field">
        <label for="inpMessage">Message</label>
        <textarea id="inpMessage">${escapeHtml(card.message)}</textarea>
      </div>
      <div class="field">
        <label for="inpFooter">Closing Line</label>
        <input id="inpFooter" type="text" value="${escapeHtml(card.footer)}" />
      </div>
      <div class="field">
        <label for="inpSender">Sender</label>
        <input id="inpSender" type="text" value="${escapeHtml(card.sender)}" />
      </div>
      <div class="field">
        <label for="inpYear">Year</label>
        <input id="inpYear" type="text" value="${escapeHtml(card.year)}" />
      </div>
      <div class="field">
        <label for="inpTheme">Theme Preset</label>
        <select id="inpTheme">
          <option value="current">Current Custom Theme</option>
          <option value="emerald">Emerald &amp; Gold</option>
          <option value="burgundy">Crimson Velvet</option>
          <option value="midnight">Midnight Starlight</option>
          <option value="ivory">Minimal Ivory</option>
        </select>
      </div>
      <button type="button" class="save-copy-btn" id="saveCopyBtn">Save Updated HTML Copy</button>
    </aside>

    <main class="card-stage ${card.animationsEnabled ? '' : 'no-anim'}" id="cardStage">
      ${snowHtml}
      ${starsHtml}
      ${lightsHtml}
      ${mountainSvg}
      <div class="card-inner ${innerStyleClass}">
        ${getTemplateTopMarkup(card, safeAccent)}
        ${photoMarkup}
        <div>
          <div class="card-recipient" id="outRecipient">${escapeHtml(card.recipient)}</div>
          <h1 class="card-heading" id="outHeading">${escapeHtml(card.heading)}</h1>
          <div class="card-divider"></div>
          <p class="card-message" id="outMessage">${escapeHtml(card.message)}</p>
        </div>
        <div class="card-footer-block">
          <div id="outFooter" style="color: var(--card-accent)">${escapeHtml(card.footer)}</div>
          <strong id="outSender">${escapeHtml(card.sender)}</strong>
        </div>
      </div>
    </main>
  </div>

  <script>
    (function () {
      var initial = ${safeStateJson};
      var stage = document.getElementById('cardStage');
      var drawer = document.getElementById('editDrawer');
      var toggleEditBtn = document.getElementById('toggleEditBtn');
      var toggleAnimBtn = document.getElementById('toggleAnimBtn');
      var printBtn = document.getElementById('printBtn');
      var saveCopyBtn = document.getElementById('saveCopyBtn');

      var bindings = [
        ['inpRecipient', 'outRecipient'],
        ['inpHeading', 'outHeading'],
        ['inpMessage', 'outMessage'],
        ['inpFooter', 'outFooter'],
        ['inpSender', 'outSender'],
        ['inpYear', 'outYear']
      ];

      bindings.forEach(function (pair) {
        var inp = document.getElementById(pair[0]);
        var out = document.getElementById(pair[1]);
        if (inp && out) {
          inp.addEventListener('input', function () {
            inp.setAttribute('value', inp.value);
            if (inp.tagName === 'TEXTAREA') {
              inp.textContent = inp.value;
            }
            out.textContent = inp.value;
          });
        }
      });

      var themeSelect = document.getElementById('inpTheme');
      var themes = {
        current: { bg: initial.background, text: initial.textColor, accent: initial.accentColor },
        emerald: { bg: 'linear-gradient(155deg, #062118 0%, #0B3B2C 55%, #071F17 100%)', text: '#FBF6E6', accent: '#D4AF37' },
        burgundy: { bg: 'linear-gradient(160deg, #4A0D1B 0%, #6D162A 55%, #3B0914 100%)', text: '#FBF6E6', accent: '#E6C86E' },
        midnight: { bg: 'radial-gradient(circle at 50% 20%, #183059 0%, #0C192C 55%, #060D1A 100%)', text: '#F4F7FC', accent: '#F3D27A' },
        ivory: { bg: 'linear-gradient(180deg, #FCFBF8 0%, #F4EFE6 100%)', text: '#1B2420', accent: '#9C7A24' }
      };

      if (themeSelect) {
        themeSelect.addEventListener('change', function () {
          var t = themes[themeSelect.value] || themes.current;
          document.documentElement.style.setProperty('--card-bg', t.bg);
          document.documentElement.style.setProperty('--card-text', t.text);
          document.documentElement.style.setProperty('--card-accent', t.accent);
        });
      }

      if (toggleEditBtn && drawer) {
        toggleEditBtn.addEventListener('click', function () {
          var open = drawer.classList.toggle('is-open');
          toggleEditBtn.textContent = open ? 'Done Editing' : 'Edit Card';
        });
      }

      if (toggleAnimBtn && stage) {
        toggleAnimBtn.addEventListener('click', function () {
          var paused = stage.classList.toggle('no-anim');
          toggleAnimBtn.textContent = paused ? 'Enable Animations' : 'Pause Animations';
        });
      }

      if (printBtn) {
        printBtn.addEventListener('click', function () {
          window.print();
        });
      }

      if (saveCopyBtn) {
        saveCopyBtn.addEventListener('click', function () {
          if (drawer) drawer.classList.remove('is-open');
          if (toggleEditBtn) toggleEditBtn.textContent = 'Edit Card';
          var docHtml = '<!doctype html>\\n' + document.documentElement.outerHTML;
          var blob = new Blob([docHtml], { type: 'text/html;charset=utf-8' });
          var url = URL.createObjectURL(blob);
          var a = document.createElement('a');
          a.href = url;
          a.download = 'christmas-card-updated.html';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        });
      }
    })();
  </script>
</body>
</html>`;
}

export function downloadHtmlFile(html: string, filename: string): void {
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
