import type { LevelData } from '../core/types';
import { t, type MessageKey } from '../i18n/translate';
import type { ConfirmQuestion, ItemIcon } from '../ui/ConfirmDialog';
import type { MechanicId, TipId } from './tips';

/** One special piece: when a level has it, and the words and symbols that explain it. */
interface Mechanic {
  readonly id: MechanicId;
  readonly present: (level: LevelData) => boolean;
  readonly title: MessageKey;
  readonly text: MessageKey;
  readonly items: readonly { readonly icon: ItemIcon; readonly text: MessageKey }[];
}

/** In the order the campaign introduces them (Levels 301, 311, 326, 341, 401, 416). */
const MECHANICS: readonly Mechanic[] = [
  {
    id: 'core',
    present: (l) => l.arrows.some((a) => a.core),
    title: 'game.coreIntroTitle',
    text: 'game.coreIntroText',
    items: [
      { icon: 'core', text: 'game.coreIntroCore' },
      { icon: 'route', text: 'game.coreIntroRoute' },
    ],
  },
  {
    id: 'mirrors',
    present: (l) => (l.fixtures ?? []).some((f) => f.kind !== 'portal'),
    title: 'game.mirrorIntroTitle',
    text: 'game.mirrorIntroText',
    items: [
      { icon: 'mirror', text: 'game.mirrorIntroMirror' },
      { icon: 'wall', text: 'game.mirrorIntroWall' },
    ],
  },
  {
    id: 'locks',
    present: (l) => l.arrows.some((a) => a.lockedBy !== undefined),
    title: 'game.lockIntroTitle',
    text: 'game.lockIntroText',
    items: [
      { icon: 'lock', text: 'game.lockIntroLock' },
      { icon: 'key', text: 'game.lockIntroKey' },
    ],
  },
  {
    id: 'bombs',
    present: (l) => l.arrows.some((a) => a.bomb || a.armored),
    title: 'game.bombIntroTitle',
    text: 'game.bombIntroText',
    items: [
      { icon: 'bomb', text: 'game.bombIntroBomb' },
      { icon: 'armor', text: 'game.bombIntroArmor' },
    ],
  },
  {
    id: 'portals',
    present: (l) => (l.fixtures ?? []).some((f) => f.kind === 'portal'),
    title: 'game.portalIntroTitle',
    text: 'game.portalIntroText',
    items: [
      { icon: 'portal', text: 'game.portalIntroPortal' },
      { icon: 'portalBlock', text: 'game.portalIntroBlock' },
    ],
  },
  {
    id: 'twins',
    present: (l) => l.arrows.some((a) => a.twin !== undefined),
    title: 'game.twinIntroTitle',
    text: 'game.twinIntroText',
    items: [
      { icon: 'twin', text: 'game.twinIntroTwin' },
      { icon: 'twinBlock', text: 'game.twinIntroBlock' },
    ],
  },
];

const items = (m: Mechanic) => m.items.map((item) => ({ icon: item.icon, text: t(item.text) }));

/**
 * The intro dialog for a level's new mechanic, if the player hasn't seen it
 * yet: the Core Arrow first, then walls and mirrors, then locks and keys,
 * then bombs and armour, then portals, then twins. Null when the level has none of them, or they were
 * all introduced. Pure (text is translated now, at the moment it is shown).
 */
export function mechanicIntro(level: LevelData, seen: readonly TipId[]): { id: MechanicId; question: ConfirmQuestion } | null {
  const m = MECHANICS.find((x) => x.present(level) && !seen.includes(x.id));
  if (!m) return null;
  return { id: m.id, question: { title: t(m.title), text: t(m.text), confirm: t('game.introOk'), tone: 'info', items: items(m) } };
}

/**
 * Settings → "Special arrows": every mechanic's explanation, one page each,
 * whenever the player wants to read them again (the intros show only once).
 * Each page says where it is ("2 of 4"); "Next" goes on, the last says
 * "Done", and "Close" ends the guide on any page.
 */
export function mechanicGuide(): ConfirmQuestion[] {
  return MECHANICS.map((m, i) => ({
    title: t(m.title),
    text: `${t('game.guidePage', { page: i + 1, pages: MECHANICS.length })} · ${t(m.text)}`,
    confirm: t(i === MECHANICS.length - 1 ? 'game.guideDone' : 'game.guideNext'),
    cancel: t('game.guideClose'),
    tone: 'info',
    items: items(m),
  }));
}

/**
 * The notice a one-life level shows every time it starts (the rule differs
 * from every other level): a dialog in the middle of the screen, in the
 * warning look, with a "Got it" button.
 */
export function oneLifeNotice(): ConfirmQuestion {
  return {
    title: t('game.oneLifeTitle'),
    text: t('game.oneLifeText'),
    confirm: t('game.introOk'),
    tone: 'warning',
    items: [
      { icon: 'heart', text: t('game.oneLifeMistake') },
      { icon: 'ad', text: t('game.oneLifeContinue') },
    ],
  };
}
