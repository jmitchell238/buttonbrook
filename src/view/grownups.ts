/** Behind the press-and-hold gear. Words are fine here: this is for grown-ups. */
import { SLOTS, type Slot } from '../platform/storage';
import { deserialize, serialize } from '../sim/save';
import type { App } from './app';
import { h } from './dom';

export function grownUps(app: App, changed: () => void): HTMLElement {
  const note = h('p', { class: 'note', role: 'status' });
  const overlay = h('div', { class: 'overlay grownups', role: 'dialog', 'aria-label': 'For grown-ups' });
  const say = (text: string): void => void (note.textContent = text);

  const exportSlot = async (slot: Slot): Promise<void> => {
    const loaded = await app.store.load(slot);
    if (loaded.status !== 'ok') return say(loaded.status === 'empty' ? 'Nothing saved there yet.' : 'That save is damaged and cannot be read.');
    const a = h('a', { href: URL.createObjectURL(new Blob([loaded.text], { type: 'application/json' })), download: `buttonbrook-save-${slot}.json` });
    document.body.append(a);
    a.click();
    a.remove();
    say('Saved a file.');
  };

  const importSlot = async (slot: Slot, file: File): Promise<void> => {
    try {
      const world = deserialize(await file.text(), app.art.content);
      const loaded = await app.store.load(slot);
      if (loaded.status !== 'empty' && !confirm(`Replace what is in save place ${slot}?`)) return;
      if (loaded.status === 'broken') await app.store.erase(slot);
      await app.store.save(slot, serialize(world));
      say(`Loaded the file into save place ${slot}.`);
      changed();
    } catch (err) {
      say(`That file could not be loaded: ${(err as Error).message}`);
    }
  };

  const rows = SLOTS.map((slot) => {
    const file = h('input', { type: 'file', accept: '.json,application/json', 'aria-label': `File for save place ${slot}`, 'data-import': slot });
    file.addEventListener('change', () => file.files?.[0] && void importSlot(slot, file.files[0]).then(() => (file.value = '')));
    return h(
      'div',
      { class: 'grow' },
      h('b', {}, `Save place ${slot}`),
      h('button', { type: 'button', 'data-export': slot, onclick: () => void exportSlot(slot).catch(() => say('Storage did not answer.')) }, 'Export'),
      h('label', { class: 'file' }, 'Import', file),
      h('button', { type: 'button', 'data-erase': slot, onclick: () => {
        if (!confirm(`Erase save place ${slot}? This cannot be undone.`)) return;
        void app.store.erase(slot).then(() => {
          say(`Save place ${slot} is empty.`);
          changed();
        });
      } }, 'Erase'),
    );
  });

  overlay.append(
    h(
      'div',
      { class: 'card' },
      h('h2', {}, 'For grown-ups'),
      h('p', {}, 'Buttonbrook is free: no adverts, purchases or accounts, and nothing leaves this device. Saves are kept on the device only, so export a copy now and then. Add it to the Home Screen and keep the icon.'),
      ...rows,
      note,
      h('p', { class: 'version' }, `Version ${__APP_VERSION__}`),
      h('button', { type: 'button', 'data-id': 'close', onclick: () => overlay.remove() }, 'Close'),
    ),
  );
  return overlay;
}
