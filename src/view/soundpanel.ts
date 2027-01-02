/** The speaker button's panel: a switch for music, one for sounds, and who made what. */
import { SONGS } from '../platform/songs';
import type { Switch } from '../platform/audio';
import type { App } from './app';
import { h, svgIcon } from './dom';

export function soundPanel(app: App, changed: () => void): HTMLElement {
  const card = h('div', { class: 'card' });
  const overlay = h('div', { class: 'overlay sounds', role: 'dialog', 'aria-label': 'Music and sounds' }, card);

  const round = (icon: string, label: string, onclick: () => void): HTMLButtonElement => {
    const b = h('button', { type: 'button', class: 'btn big', 'aria-label': label, 'data-id': icon, onclick: () => { app.audio.play('click'); onclick(); } });
    b.innerHTML = svgIcon(icon);
    return b;
  };
  const toggle = (which: Switch, label: string, icon: string): HTMLElement => {
    const on = app.audio.isOn(which);
    const b = round(on ? `${icon}_on` : `${icon}_off`, label, () => {
      app.audio.setOn(which, !on);
      changed();
      switches();
    });
    b.dataset.id = which;
    b.setAttribute('aria-pressed', String(on));
    return h('div', { class: 'switch' }, b, h('span', {}, label));
  };
  const switches = (): void => {
    card.replaceChildren(
      h('div', { class: 'row' }, toggle('music', 'Music', 'music'), toggle('sounds', 'Sounds', 'sound')),
      h('button', { type: 'button', class: 'words', 'data-id': 'credits', onclick: credits }, 'Credits'),
      round('cross', 'Close', () => overlay.remove()),
    );
    card.classList.remove('credits');
  };
  // The words are part of the game, so this works offline; the links need a connection.
  const credits = (): void => {
    const link = (text: string, href: string): HTMLAnchorElement => h('a', { href, target: '_blank', rel: 'noopener' }, text);
    card.classList.add('credits');
    card.replaceChildren(
      h('h2', {}, 'Credits'),
      h('p', {}, 'Music'),
      ...SONGS.map((s) => h('p', { class: 'credit' }, `"${s.title}" by ${s.author} (incompetech.com). `, link('Source', s.source), ' · ', link(s.license, s.licenseUrl), ` · Changes: ${s.changes}.`)),
      h('p', {}, 'Sound effects were made for this game with ElevenLabs, then trimmed, cut and volume adjusted.'),
      h('p', {}, 'Pictures, names and the stand-in sounds are original to Buttonbrook.'),
      h('button', { type: 'button', class: 'words', 'data-id': 'back', onclick: switches }, 'Back'),
    );
  };
  switches();
  return overlay;
}
