import { t, type MessageKey } from '../i18n/translate';
import { Overlay, requireElement } from './dom';

export interface ConfirmQuestion {
  readonly title: string;
  readonly text: string;
  readonly confirm: string;
  /** No cancel text: a notice with a single button (closing it any way resolves false). */
  readonly cancel?: string;
  /** `info`: the neutral (cyan) look for notices and tips. Default: the warning look. */
  readonly tone?: 'warning' | 'info';
  /** Rows of a symbol and its explanation, under the text (the new-mechanic intros). */
  readonly items?: readonly ConfirmItem[];
}

/** A symbol drawn in a dialog row. */
export type ItemIcon = 'mirror' | 'wall' | 'core' | 'route' | 'key' | 'lock' | 'bomb' | 'armor' | 'heart' | 'ad' | 'portal' | 'portalBlock' | 'twin' | 'twinBlock';

export interface ConfirmItem {
  readonly icon: ItemIcon;
  readonly text: string;
}

const SVG = 'http://www.w3.org/2000/svg';

/** One SVG element with attributes. */
function svgEl(name: string, attrs: Record<string, string | number>): SVGElement {
  const el = document.createElementNS(SVG, name);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  return el;
}

/**
 * A small drawing of a board piece, in the board's own look: an arrow in the
 * arrow colour (cyan), mirrors and walls in the fixture colour, the core in
 * magenta with its ring marker. Built with DOM calls (no HTML strings).
 */
export function itemIcon(icon: ItemIcon): SVGElement {
  const svg = svgEl('svg', { viewBox: '0 0 48 48', width: 48, height: 48, 'aria-hidden': 'true', class: `card__icon card__icon--${icon}` });
  const arrow = (d: string, head: string) => {
    svg.append(svgEl('path', { d, class: 'icon-arrow', fill: 'none' }), svgEl('path', { d: head, class: 'icon-arrow-head' }));
  };
  switch (icon) {
    case 'mirror':
      // An arrow comes in from the left, hits the `/` mirror and leaves upwards.
      svg.append(svgEl('line', { x1: 18, y1: 38, x2: 38, y2: 18, class: 'icon-mirror' }));
      arrow('M4 28 H28 V8', 'M28 2 L22 11 H34 Z');
      break;
    case 'wall':
      svg.append(svgEl('rect', { x: 26, y: 12, width: 16, height: 24, rx: 2, class: 'icon-wall' }));
      arrow('M4 24 H18', 'M23 24 L16 18 V30 Z');
      break;
    case 'core':
      arrow('M6 24 H34', 'M44 24 L34 17 V31 Z');
      svg.append(svgEl('circle', { cx: 20, cy: 24, r: 7, class: 'icon-core-ring' }), svgEl('circle', { cx: 20, cy: 24, r: 3, class: 'icon-core-dot' }));
      break;
    case 'key':
      // A key: ring bow, shaft and two teeth.
      svg.append(
        svgEl('circle', { cx: 15, cy: 24, r: 8, class: 'icon-key' }),
        svgEl('circle', { cx: 15, cy: 24, r: 3.5, class: 'icon-core-dot' }),
        svgEl('rect', { x: 21, y: 21.5, width: 22, height: 5, rx: 1, class: 'icon-key' }),
        svgEl('rect', { x: 37, y: 26, width: 4, height: 7, class: 'icon-key' }),
        svgEl('rect', { x: 30, y: 26, width: 4, height: 5, class: 'icon-key' }),
      );
      break;
    case 'lock':
      // A padlock on an arrow that has a clear way out but must wait.
      arrow('M4 30 H40', 'M46 30 L38 24 V36 Z');
      svg.append(
        svgEl('path', { d: 'M15 20 V15 A7 7 0 0 1 29 15 V20', class: 'icon-shackle', fill: 'none' }),
        svgEl('rect', { x: 11, y: 19, width: 22, height: 16, rx: 3, class: 'icon-key' }),
        svgEl('circle', { cx: 22, cy: 27, r: 2.5, class: 'icon-core-dot' }),
      );
      break;
    case 'bomb':
      // A bomb on an arrow, with its blast ring.
      arrow('M4 30 H38', 'M46 30 L38 24 V36 Z');
      svg.append(
        svgEl('circle', { cx: 20, cy: 26, r: 15, class: 'icon-blast' }),
        svgEl('circle', { cx: 20, cy: 26, r: 8, class: 'icon-bomb' }),
        svgEl('line', { x1: 25, y1: 20, x2: 30, y2: 14, class: 'icon-fuse' }),
        svgEl('circle', { cx: 31, cy: 13, r: 3, class: 'icon-spark' }),
      );
      break;
    case 'armor':
      // An arrow in steel plating (with seams), stopping short of the head, and its shield.
      svg.append(
        svgEl('path', { d: 'M8 24 H28', class: 'icon-sleeve-edge', fill: 'none' }),
        svgEl('path', { d: 'M8 24 H28', class: 'icon-sleeve', fill: 'none' }),
        svgEl('path', { d: 'M15 17 V31 M22 17 V31', class: 'icon-seam', fill: 'none' }),
      );
      arrow('M8 24 H34', 'M44 24 L34 17 V31 Z');
      svg.append(
        svgEl('path', { d: 'M13 13 L18 12 L23 13 V20 L21 24 L18 26 L15 24 L13 20 Z', class: 'icon-shield' }),
        svgEl('path', { d: 'M18 12 L23 13 V20 L21 24 L18 26 Z', class: 'icon-shield-shade' }),
      );
      break;
    case 'heart':
      // The single heart of a one-life level.
      svg.append(svgEl('path', { d: 'M24 40 C10 30 6 23 6 17 A9 9 0 0 1 24 12 A9 9 0 0 1 42 17 C42 23 38 30 24 40 Z', class: 'icon-heart' }));
      break;
    case 'ad':
      // A video screen with a play button: the rewarded ad.
      svg.append(
        svgEl('rect', { x: 5, y: 10, width: 38, height: 28, rx: 5, class: 'icon-screen', fill: 'none' }),
        svgEl('path', { d: 'M20 17 L32 24 L20 31 Z', class: 'icon-play' }),
      );
      break;
    case 'portal':
      // An arrow flies into the left ring and comes out of the right one, the same way.
      svg.append(svgEl('circle', { cx: 16, cy: 34, r: 6, class: 'icon-portal' }), svgEl('circle', { cx: 32, cy: 14, r: 6, class: 'icon-portal' }));
      arrow('M2 34 H10', 'M13 34 L7 30 V38 Z');
      arrow('M38 14 H40', 'M47 14 L40 9 V19 Z');
      break;
    case 'portalBlock':
      // Out of the far portal, straight into another arrow: blocked.
      svg.append(svgEl('circle', { cx: 10, cy: 34, r: 6, class: 'icon-portal' }), svgEl('circle', { cx: 10, cy: 14, r: 6, class: 'icon-portal' }));
      arrow('M16 14 H26', 'M31 14 L25 9 V19 Z');
      svg.append(svgEl('rect', { x: 34, y: 6, width: 8, height: 16, rx: 3, class: 'icon-blocker' }));
      break;
    case 'twin':
      // Two arrows with linked rings, flying off side by side.
      arrow('M4 14 H36', 'M45 14 L36 8 V20 Z');
      arrow('M4 34 H36', 'M45 34 L36 28 V40 Z');
      svg.append(svgEl('circle', { cx: 18, cy: 14, r: 4, class: 'icon-twin' }), svgEl('circle', { cx: 18, cy: 34, r: 4, class: 'icon-twin' }));
      svg.append(svgEl('path', { d: 'M18 18 V30', class: 'icon-twin-link', fill: 'none' }));
      break;
    case 'twinBlock':
      // One twin is free, the other is blocked: neither moves.
      arrow('M4 14 H36', 'M45 14 L36 8 V20 Z');
      arrow('M4 34 H22', 'M30 34 L22 28 V40 Z');
      svg.append(svgEl('rect', { x: 34, y: 26, width: 8, height: 16, rx: 3, class: 'icon-blocker' }));
      svg.append(svgEl('circle', { cx: 14, cy: 14, r: 4, class: 'icon-twin' }), svgEl('circle', { cx: 14, cy: 34, r: 4, class: 'icon-twin' }));
      svg.append(svgEl('path', { d: 'M14 18 V30', class: 'icon-twin-link', fill: 'none' }));
      break;
    case 'route':
      // Two arrows already flying off, the way cleared for the core behind them.
      arrow('M6 34 H30', 'M38 34 L30 28 V40 Z');
      arrow('M24 22 V8', 'M24 2 L18 10 H30 Z');
      break;
  }
  return svg;
}

/**
 * A question whose text is looked up when read (getters), so it is always in
 * the current language and never translated while modules load.
 */
function question(title: MessageKey, text: MessageKey, confirm: MessageKey, cancel: MessageKey): ConfirmQuestion {
  return {
    get title() {
      return t(title);
    },
    get text() {
      return t(text);
    },
    get confirm() {
      return t(confirm);
    },
    get cancel() {
      return t(cancel);
    },
  };
}

/** The original question: leaving a level with an attempt in progress. */
export const LEAVE_LEVEL: ConfirmQuestion = question('game.leaveTitle', 'game.leaveText', 'game.leaveConfirm', 'game.keepPlaying');

export const RESTART_LEVEL: ConfirmQuestion = question('game.restartTitle', 'game.restartText', 'game.restartConfirm', 'game.keepPlaying');

export const RESET_SETTINGS: ConfirmQuestion = question('game.resetTitle', 'game.resetText', 'game.resetConfirm', 'game.cancel');

/**
 * A yes/no confirmation (leave level, restart level, reset settings).
 * `ask()` resolves true for the confirm button, false for cancel, the
 * backdrop or Escape.
 */
export class ConfirmDialog {
  private readonly overlay = new Overlay(requireElement('confirm-dialog'));
  private readonly title = requireElement('confirm-title');
  private readonly card = requireElement('confirm-card');
  private readonly text = requireElement('confirm-text');
  private readonly items = requireElement('confirm-items');
  private readonly okButton = requireElement<HTMLButtonElement>('btn-confirm-ok');
  private readonly cancelButton = requireElement<HTMLButtonElement>('btn-confirm-cancel');
  private resolve?: (confirmed: boolean) => void;

  constructor() {
    this.okButton.addEventListener('click', () => this.close(true));
    this.cancelButton.addEventListener('click', () => this.close(false));
    // Tapping the dimmed backdrop counts as "keep playing".
    this.overlay.onBackdropClick(() => this.close(false));
  }

  get isOpen(): boolean {
    return this.overlay.isOpen;
  }

  ask(question: ConfirmQuestion = LEAVE_LEVEL): Promise<boolean> {
    this.close(false); // settle any previous question first
    this.title.textContent = question.title;
    this.text.textContent = question.text;
    this.items.replaceChildren(
      ...(question.items ?? []).map((item) => {
        const li = document.createElement('li');
        li.className = 'card__item';
        const text = document.createElement('span');
        text.textContent = item.text;
        li.append(itemIcon(item.icon), text);
        return li;
      }),
    );
    this.items.hidden = !question.items?.length;
    this.okButton.textContent = question.confirm;
    this.cancelButton.textContent = question.cancel ?? '';
    this.cancelButton.hidden = question.cancel === undefined;
    const warning = question.tone !== 'info';
    this.card.classList.toggle('card--warning', warning);
    this.title.classList.toggle('card__title--warning', warning);
    this.okButton.classList.toggle('btn--warning', warning);
    this.okButton.classList.toggle('btn--primary', !warning);
    this.overlay.show(question.cancel === undefined ? this.okButton : this.cancelButton);
    return new Promise((resolve) => {
      this.resolve = resolve;
    });
  }

  close(confirmed: boolean): void {
    if (!this.resolve) return;
    const resolve = this.resolve;
    this.resolve = undefined;
    this.overlay.hide();
    resolve(confirmed);
  }
}
