import { describe, expect, it } from 'vitest';
import { getLevel } from '../levels';
import { mechanicGuide, mechanicIntro, oneLifeNotice } from './mechanicIntro';
import { isTipId } from './tips';

describe('new-mechanic intro dialogs', () => {
  it('introduce the Core Arrow on its first level, with pictures of the core and its route', () => {
    const intro = mechanicIntro(getLevel(301)!, []);
    expect(intro?.id).toBe('core');
    expect(intro?.question.title).toBe('The Core Arrow');
    expect(intro?.question.items?.map((i) => i.icon)).toEqual(['core', 'route']);
    expect(intro?.question.tone).toBe('info');
  });

  it('introduce walls and mirrors on their first level, with pictures of both', () => {
    const intro = mechanicIntro(getLevel(311)!, ['core']);
    expect(intro?.id).toBe('mirrors');
    expect(intro?.question.items?.map((i) => i.icon)).toEqual(['mirror', 'wall']);
  });

  it('are shown once ever, and never on levels without the mechanic', () => {
    expect(mechanicIntro(getLevel(301)!, ['core'])).toBeNull();
    expect(mechanicIntro(getLevel(311)!, ['mirrors'])).toBeNull();
    expect(mechanicIntro(getLevel(1)!, [])).toBeNull();
    expect(mechanicIntro(getLevel(300)!, [])).toBeNull();
  });

  it('are remembered in saves like the other one-time tips', () => {
    expect(isTipId('core')).toBe(true);
    expect(isTipId('mirrors')).toBe(true);
  });

  it('one-life levels get a centred notice in the warning look, with a Got it button and pictures', () => {
    const notice = oneLifeNotice();
    expect(notice.title).toBe('One life only');
    expect(notice.confirm).toBe('Got it');
    expect(notice.cancel).toBeUndefined();
    expect(notice.tone).toBe('warning');
    expect(notice.items?.map((i) => i.icon)).toEqual(['heart', 'ad']);
  });
});

describe('Settings → Special arrows guide', () => {
  const guide = mechanicGuide();

  it('has one page per special piece, in campaign order, with the same words and pictures as the intros', () => {
    expect(guide.map((p) => p.title)).toEqual(['The Core Arrow', 'Mirrors and walls', 'Locks and keys', 'Bombs and shields', 'Portals', 'Twin arrows']);
    const firstLevels = [301, 311, 326, 341, 401, 416];
    guide.forEach((page, i) => {
      const seenBefore = (['core', 'mirrors', 'locks', 'bombs', 'portals'] as const).slice(0, i);
      const intro = mechanicIntro(getLevel(firstLevels[i])!, seenBefore)!;
      expect(page.title).toBe(intro.question.title);
      expect(page.items).toEqual(intro.question.items);
      expect(page.text).toContain(intro.question.text);
      expect(page.tone).toBe('info');
    });
  });

  it('says where it is, goes on with Next, ends with Done, and can be closed on any page', () => {
    expect(guide.map((p) => p.text.split(' · ')[0])).toEqual(['1 of 6', '2 of 6', '3 of 6', '4 of 6', '5 of 6', '6 of 6']);
    expect(guide.map((p) => p.confirm)).toEqual(['Next', 'Next', 'Next', 'Next', 'Next', 'Done']);
    for (const page of guide) expect(page.cancel).toBe('Close');
  });

  it('explains the shield hold', () => {
    expect(guide[3].items?.find((i) => i.icon === 'armor')?.text).toContain('press and hold');
  });
});
