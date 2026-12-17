import { useCallback, useEffect, useRef, useState } from 'react';
import { TEMPLATE_BY_ID } from '../data/templates';
import { ChristmasCard, TemplateId } from '../types/card';

const DRAFT_STORAGE_KEY = 'christmas-card-studio.draft.v1';
const HISTORY_LIMIT = 40;

export function createCardFromTemplate(
  templateId: TemplateId,
  existing?: Partial<ChristmasCard>,
  preserveCustomerText = false,
): ChristmasCard {
  const tpl = TEMPLATE_BY_ID[templateId] ?? TEMPLATE_BY_ID['luxury-gold'];

  return {
    id: existing?.id ?? `card-${Date.now()}`,
    templateId: tpl.id,
    layoutArchetype: tpl.layoutArchetype,
    motifId: tpl.motifId,
    sender: preserveCustomerText && existing?.sender !== undefined ? existing.sender : 'The Anderson Family',
    recipient: preserveCustomerText && existing?.recipient !== undefined ? existing.recipient : 'Dear Friends & Loved Ones',
    heading: preserveCustomerText && existing?.heading !== undefined ? existing.heading : tpl.defaultHeading,
    message: preserveCustomerText && existing?.message !== undefined ? existing.message : tpl.defaultMessage,
    footer: preserveCustomerText && existing?.footer !== undefined ? existing.footer : tpl.defaultFooter,
    year: preserveCustomerText && existing?.year !== undefined ? existing.year : '2026',
    theme: tpl.defaultTheme,
    fontFamily: tpl.defaultFontFamily,
    fontSize: 16,
    fontWeight: '500',
    textAlign: tpl.layoutArchetype === 'corporate-bar' ? 'left' : 'center',
    textColor: tpl.defaultTextColor,
    accentColor: tpl.defaultAccentColor,
    letterSpacing: 0.01,
    lineHeight: 1.55,
    backgroundMode: 'template',
    background: tpl.defaultBackground,
    backgroundPattern: tpl.defaultPattern,
    backgroundImage: undefined,
    photo: preserveCustomerText ? existing?.photo : undefined,
    photoShape: tpl.supportsPhotoProminent ? 'arch' : 'rounded',
    photoZoom: 1,
    photoPosX: 50,
    photoPosY: 35,
    decorations: { ...tpl.defaultDecorations },
    animationsEnabled: tpl.defaultAnimationsEnabled,
    animationIntensity: 'medium',
    animationSpeed: 'normal',
    snowDirection: tpl.defaultSnowDirection,
    orientation: tpl.defaultOrientation,
  };
}

export function loadSavedDraft(): { card: ChristmasCard; savedAt: string } | null {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { card?: ChristmasCard; savedAt?: string };
    if (!parsed.card || !parsed.card.templateId || !TEMPLATE_BY_ID[parsed.card.templateId]) {
      return null;
    }
    return {
      card: parsed.card,
      savedAt: parsed.savedAt ?? new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function useCardStudio(initialTemplateId: TemplateId = 'luxury-gold') {
  const [card, setCard] = useState<ChristmasCard>(() => createCardFromTemplate(initialTemplateId));
  const [past, setPast] = useState<ChristmasCard[]>([]);
  const [future, setFuture] = useState<ChristmasCard[]>([]);
  const [hasSavedDraft, setHasSavedDraft] = useState<boolean>(() => Boolean(loadSavedDraft()));
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(() => loadSavedDraft()?.savedAt ?? null);

  // Batch rapid typing updates into clean undo steps
  const lastCommitRef = useRef<number>(0);

  const updateCard = useCallback(
    (updater: Partial<ChristmasCard> | ((prev: ChristmasCard) => ChristmasCard), recordHistory = true) => {
      setCard((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : { ...prev, ...updater };
        if (recordHistory) {
          const now = Date.now();
          if (now - lastCommitRef.current > 450) {
            setPast((p) => [...p.slice(-(HISTORY_LIMIT - 1)), prev]);
            setFuture([]);
          }
          lastCommitRef.current = now;
        }
        return next;
      });
    },
    [],
  );

  const switchTemplate = useCallback((templateId: TemplateId, preserveText = true) => {
    setCard((prev) => {
      setPast((p) => [...p.slice(-(HISTORY_LIMIT - 1)), prev]);
      setFuture([]);
      return createCardFromTemplate(templateId, prev, preserveText);
    });
  }, []);

  const undo = useCallback(() => {
    setPast((prevPast) => {
      if (prevPast.length === 0) return prevPast;
      const previous = prevPast[prevPast.length - 1];
      setCard((current) => {
        setFuture((prevFuture) => [current, ...prevFuture.slice(0, HISTORY_LIMIT - 1)]);
        return previous;
      });
      return prevPast.slice(0, -1);
    });
  }, []);

  const redo = useCallback(() => {
    setFuture((prevFuture) => {
      if (prevFuture.length === 0) return prevFuture;
      const [next, ...rest] = prevFuture;
      setCard((current) => {
        setPast((prevPast) => [...prevPast.slice(-(HISTORY_LIMIT - 1)), current]);
        return next;
      });
      return rest;
    });
  }, []);

  const resetCustomization = useCallback(() => {
    setCard((prev) => {
      setPast((p) => [...p.slice(-(HISTORY_LIMIT - 1)), prev]);
      setFuture([]);
      return createCardFromTemplate(prev.templateId, undefined, false);
    });
  }, []);

  const saveDraft = useCallback((): { ok: boolean; savedAt?: string; error?: string } => {
    try {
      const savedAt = new Date().toISOString();
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify({ card, savedAt }));
      setHasSavedDraft(true);
      setLastSavedAt(savedAt);
      return { ok: true, savedAt };
    } catch {
      return {
        ok: false,
        error: 'Draft could not be saved locally. Your uploaded photo may exceed browser storage limits.',
      };
    }
  }, [card]);

  const restoreDraft = useCallback((): boolean => {
    const draft = loadSavedDraft();
    if (!draft) return false;
    setPast((p) => [...p.slice(-(HISTORY_LIMIT - 1)), card]);
    setFuture([]);
    setCard(draft.card);
    setLastSavedAt(draft.savedAt);
    return true;
  }, [card]);

  // Keyboard shortcuts: Cmd/Ctrl+Z and Cmd/Ctrl+Shift+Z
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTextInput =
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
      if (isTextInput) return;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          redo();
        } else {
          undo();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [undo, redo]);

  return {
    card,
    updateCard,
    switchTemplate,
    undo,
    redo,
    canUndo: past.length > 0,
    canRedo: future.length > 0,
    resetCustomization,
    saveDraft,
    restoreDraft,
    hasSavedDraft,
    lastSavedAt,
  };
}
