import { describe, expect, it } from 'vitest';
import { Game, MAX_SEWN, UNDO_STEPS, defaultLook, newWorld } from '../../src/sim/game';
import { openingScroll } from '../../src/sim/geometry';
import { findRule } from '../../src/sim/rules';
import { deserialize, serialize } from '../../src/sim/save';
import type { Inst } from '../../src/sim/types';
import { fixture } from '../fixtures/content';

const content = fixture();
function kitchen() {
  const game = new Game(content, newWorld(content), () => 0.5);
  game.ensureScene('kitchen');
  return game;
}
const find = (g: Game, def: string): Inst => g.all().find((i) => i.def === def)!;
const doll = (g: Game, name: string): Inst => g.dolls().find((d) => d.look!.name === name)!;
const at = (g: Game, i: Inst) => g.pos(i);

describe('a new scene', () => {
  it('puts things on surfaces and in containers', () => {
    const g = kitchen();
    expect(find(g, 'teapot').at).toMatchObject({ k: 'on', of: find(g, 'table').uid });
    expect(find(g, 'apple').at).toMatchObject({ k: 'slot', of: find(g, 'fridge').uid });
    expect(g.visible(find(g, 'apple'))).toBe(false);
    expect(find(g, 'cake').at.k).toBe('on');
    expect(doll(g, 'Marlo').at.k).toBe('scene');
    g.ensureScene('kitchen');
    expect(g.dolls()).toHaveLength(1);
  });
});

describe('landing', () => {
  it('lands on a surface, also on a near miss', () => {
    const g = kitchen();
    const t = find(g, 'towel');
    const table = at(g, find(g, 'table'));
    g.drop(t.uid, 'kitchen', table.x + 200, table.y - 300);
    expect(t.at).toMatchObject({ k: 'on', of: find(g, 'table').uid, dx: 170, dy: -240 });
  });
  it('falls to the floor from the air', () => {
    const g = kitchen();
    const t = find(g, 'towel');
    g.drop(t.uid, 'kitchen', 1350, 200);
    expect(t.at).toMatchObject({ k: 'scene', x: 1350, y: 900 });
  });
  it('gives food to a doll to eat at the head, and it goes back where it started', () => {
    const g = kitchen();
    g.tap(find(g, 'fridge').uid);
    const apple = find(g, 'apple');
    const home = apple.at;
    g.drop(apple.uid, 'kitchen', 1350, 1100);
    const m = at(g, doll(g, 'Marlo'));
    const events = g.drop(apple.uid, 'kitchen', m.x, m.y - 260);
    expect(events).toContainEqual({ type: 'react', uid: doll(g, 'Marlo').uid, face: 'eat' });
    expect(apple.at).toEqual(home);
  });
  it('puts things in hands and hats on heads, and they travel with the doll', () => {
    const g = kitchen();
    const m = doll(g, 'Marlo');
    const p = at(g, m);
    const towel = find(g, 'towel');
    g.drop(towel.uid, 'kitchen', p.x + 80, p.y - 80);
    expect(towel.at).toMatchObject({ k: 'doll', of: m.uid, at: 'handR' });
    g.tap(find(g, 'box').uid);
    const hat = find(g, 'hat');
    g.drop(hat.uid, 'kitchen', p.x, p.y - 340);
    expect(hat.at).toMatchObject({ k: 'doll', at: 'hat' });
    expect(g.toBasket(m.uid)).toBe(true);
    g.ensureScene('bedroom');
    g.drop(m.uid, 'bedroom', 300, 1100);
    expect(g.pos(hat).x).toBeCloseTo(300, 0);
    expect(g.inScene('bedroom')).toContain(towel);
  });
  it('seats a doll on a chair and a bed', () => {
    const g = kitchen();
    const m = doll(g, 'Marlo');
    const c = at(g, find(g, 'chair'));
    g.drop(m.uid, 'kitchen', c.x + 30, c.y - 100);
    expect(m.at).toMatchObject({ k: 'seat', of: find(g, 'chair').uid, seat: 0 });
  });
  it('a container aimed at beats a doll nearby', () => {
    const g = kitchen();
    const m = doll(g, 'Marlo');
    const fridge = at(g, find(g, 'fridge'));
    g.drop(m.uid, 'kitchen', fridge.x + 150, 960);
    const teapot = find(g, 'teapot');
    g.drop(teapot.uid, 'kitchen', fridge.x + 20, fridge.y - 100);
    expect(teapot.at.k).toBe('slot');
  });
  it('wets under a tap and dries with a towel', () => {
    const g = kitchen();
    const teapot = find(g, 'teapot');
    const tap = at(g, find(g, 'tap'));
    g.drop(teapot.uid, 'kitchen', tap.x, tap.y);
    expect(teapot.q?.wet).toBe(1);
    const towel = find(g, 'towel');
    const p = at(g, teapot);
    g.drop(towel.uid, 'kitchen', p.x, p.y - 30);
    expect(teapot.q?.wet).toBeUndefined();
    expect(towel.q?.wet).toBe(1);
  });
  it('lets qualities fade', () => {
    const g = kitchen();
    const teapot = find(g, 'teapot');
    teapot.q = { wet: 1 };
    for (let i = 0; i < 25; i++) g.tick(1);
    expect(teapot.q).toBeUndefined();
  });
});

describe('cooking', () => {
  it('turns dough into bread after a wait, and eaten bread goes back to being dough', () => {
    const g = kitchen();
    const dough = find(g, 'dough');
    const home = dough.at;
    const oven = find(g, 'oven');
    const o = at(g, oven);
    g.drop(dough.uid, 'kitchen', o.x, o.y - 40);
    expect(dough.at).toMatchObject({ k: 'slot', of: oven.uid });
    expect(dough.cook).toBeTruthy();
    for (let i = 0; i < 8; i++) g.tick(0.5);
    expect(dough.def).toBe('bread');
    expect(oven.open).toBe(true);
    const m = at(g, doll(g, 'Marlo'));
    g.drop(dough.uid, 'kitchen', m.x, m.y - 260);
    expect(dough.bites).toBe(1);
    g.drop(dough.uid, 'kitchen', m.x, m.y - 260);
    expect(dough.def).toBe('dough');
    expect(dough.at).toEqual(home);
  });
});

describe('sources, containers, basket, undo and putting back', () => {
  it('a source gives a limited number and takes them back', () => {
    const g = kitchen();
    const src = find(g, 'basket_of_apples');
    const before = g.all().length;
    for (let i = 0; i < 6; i++) g.tap(src.uid);
    expect(g.all().length).toBe(before + 3);
    expect(src.left).toBe(0);
    const apple = g.all().find((i) => i.born === 'source')!;
    const m = at(g, doll(g, 'Marlo'));
    g.drop(apple.uid, 'kitchen', m.x, m.y - 260);
    expect(src.left).toBe(1);
    expect(g.get(apple.uid)).toBeUndefined();
  });
  it('holds eight in the basket', () => {
    const g = kitchen();
    const movable = g.all().filter((i) => !g.isFixed(i));
    const results = movable.slice(0, 9).map((i) => g.toBasket(i.uid));
    expect(results.filter(Boolean)).toHaveLength(8);
    expect(g.basket().filter(Boolean)).toHaveLength(8);
  });
  it('does not carry furniture', () => {
    const g = kitchen();
    expect(g.toBasket(find(g, 'table').uid)).toBe(false);
    expect(g.drop(find(g, 'table').uid, 'kitchen', 100, 1000)).toEqual([]);
  });
  it('undoes twenty steps', () => {
    const g = kitchen();
    const t = find(g, 'towel').uid;
    const start = structuredClone(g.get(t)!.at);
    for (let i = 0; i < UNDO_STEPS + 5; i++) g.drop(t, 'kitchen', 1300 + i * 10, 1100);
    let n = 0;
    while (g.undo()) n++;
    expect(n).toBe(UNDO_STEPS);
    expect(g.get(t)!.at).not.toEqual(start);
    const g2 = kitchen();
    g2.drop(find(g2, 'towel').uid, 'kitchen', 1300, 1100);
    g2.ensureScene('bedroom');
    g2.undo();
    expect(find(g2, 'bed')).toBeTruthy();
    expect(find(g2, 'towel').at).toMatchObject({ x: 1900 });
  });
  it('puts a scene back as it began', () => {
    const g = kitchen();
    const snapshot = structuredClone(g.world.things);
    g.tap(find(g, 'fridge').uid);
    g.tap(find(g, 'basket_of_apples').uid);
    g.takeFromDrawer('cup', 'kitchen', 500, 1000);
    g.toBasket(find(g, 'teapot').uid);
    g.ensureScene('bedroom');
    g.drop(find(g, 'towel').uid, 'bedroom', 400, 1100);
    g.resetScene('kitchen');
    const now = structuredClone(g.world.things);
    // The basket is left alone; all else in the kitchen is as it began.
    const teapot = find(g, 'teapot');
    expect(teapot.at.k).toBe('basket');
    for (const [uid, was] of Object.entries(snapshot)) if (+uid !== teapot.uid) expect(now[+uid]).toEqual(was);
    expect(g.all().filter((i) => i.born)).toHaveLength(0);
  });
  it('takes many from the drawer and puts them away again', () => {
    const g = kitchen();
    const made = g.takeFromDrawer('cup', 'kitchen', 500, 1000)!;
    expect(g.get(made.uid)!.born).toBe('drawer');
    g.putAway(made.uid);
    expect(g.get(made.uid)).toBeUndefined();
    let n = 0;
    while (g.takeFromDrawer('cup', 'kitchen', 500, 1000)) n++;
    expect(g.looseCount('kitchen')).toBe(150);
    expect(n).toBeGreaterThan(100);
  });
});

describe('packs', () => {
  it('shows only places the player has, and loses nothing when a pack is put away', () => {
    const g = kitchen();
    expect(g.places().map((s) => s.id)).toEqual(['kitchen', 'bedroom']);
    expect(g.ownedSets()).toEqual(['home']);
    g.getPack('christmas');
    expect(g.places().map((s) => s.id)).toContain('parlor');
    g.ensureScene('parlor');
    g.world.scene = 'parlor';
    const marlo = doll(g, 'Marlo');
    g.toBasket(marlo.uid);
    g.drop(marlo.uid, 'parlor', 700, 1100);
    const things = g.all().length;
    g.putAwayPack('christmas');
    expect(g.all().length).toBe(things);
    expect(g.world.scene).toBe('kitchen');
    expect(g.inScene('kitchen')).toContain(marlo);
    expect(g.inScene('parlor')).toContain(doll(g, 'Noel'));
    g.getPack('christmas');
    expect(g.places().map((s) => s.id)).toContain('parlor');
  });
});

describe('dolls', () => {
  it('sews up to the limit and changes a doll', () => {
    const g = kitchen();
    const look = { ...defaultLook(content), name: 'New' };
    for (let i = 0; i < MAX_SEWN; i++) expect(g.sew(look)).not.toBeNull();
    expect(g.sew(look)).toBeNull();
    const uid = g.dolls().find((d) => d.born === 'sewn')!.uid;
    g.sew({ ...look, hair: 'other' }, uid);
    expect(g.get(uid)!.look!.hair).toBe('other');
  });
  it('asks for the sewing table when a doll is dropped on it', () => {
    const g = kitchen();
    g.ensureScene('bedroom');
    const w = doll(g, 'Wren');
    const table = at(g, find(g, 'sewing_table'));
    expect(g.drop(w.uid, 'bedroom', table.x, table.y - 100)).toContainEqual({ type: 'sew', uid: w.uid });
  });
});

describe('rules', () => {
  it('prefers id over tag over quality, then priority', () => {
    const rules = [
      { id: 'q', when: { do: 'drop' as const, item: {}, on: { quality: 'wet' } }, then: [] },
      { id: 't', when: { do: 'drop' as const, item: { tag: 'towel' }, on: {} }, then: [] },
      { id: 'i', when: { do: 'drop' as const, item: { id: 'towel' }, on: {} }, then: [] },
      { id: 'i2', when: { do: 'drop' as const, item: { id: 'towel' }, on: {} }, then: [], priority: 1 },
    ];
    const c = { ...content, rules };
    const towel = { uid: 1, def: 'towel', at: { k: 'box' as const } };
    const wet = { uid: 2, def: 'cup', at: { k: 'box' as const }, q: { wet: 1 } };
    expect(findRule(c, 'drop', towel, wet)!.id).toBe('i2');
    expect(findRule({ ...c, rules: rules.slice(0, 2) }, 'drop', towel, wet)!.id).toBe('t');
  });
  it('stops after eight rules', () => {
    const c = { ...content, rules: [{ id: 'loop', when: { do: 'near' as const, item: {}, on: {} }, then: [{ set: 'on' as const, quality: 'warm', to: 1 }, { sound: 'pop' }] }] };
    const g = new Game(c, newWorld(c), () => 0.5);
    g.ensureScene('kitchen');
    const events = g.drop(find(g, 'towel').uid, 'kitchen', 1000, 1100);
    expect(events.filter((e) => e.type === 'sound' && e.id === 'pop').length).toBeLessThanOrEqual(8);
  });
});

describe('rule kinds for content', () => {
  const extra = fixture();
  const thing = (id: string, size: [number, number], parts = {}, tags: string[] = [], states = ['base'], set = 'home') => (extra.items[id] = { id, name: id, set, size, tags, parts, states });
  thing('clock', [100, 120], {}, [], ['base', 'soon', 'midnight']);
  thing('tub', [500, 260], { container: { slots: [[-150, -100], [0, -100], [150, -100]] } });
  thing('lamb', [80, 80], {}, ['quiet', 'toy'], ['base'], 'christmas');
  thing('candle', [30, 80]);
  thing('sponge', [120, 80]);
  thing('party_cake', [140, 120]);
  extra.rules.push(
    { id: 'c1', when: { do: 'tap', item: { id: 'clock' }, itemState: 'base' }, then: [{ state: 'item', to: 'soon' }] },
    { id: 'c2', when: { do: 'tap', item: { id: 'clock' }, itemState: 'soon' }, then: [{ state: 'item', to: 'midnight' }, { react: 'giggle', all: true }] },
    { id: 'c3', when: { do: 'tap', item: { id: 'clock' }, itemState: 'midnight' }, then: [{ make: 'bauble' }] },
    { id: 'k', when: { do: 'drop', item: { id: 'candle' }, on: { id: 'sponge' } }, then: [{ make: 'party_cake' }, { consume: 'item' }, { consume: 'on' }] },
  );
  const game = () => {
    const g = new Game(extra, newWorld(extra), () => 0.5);
    g.ensureScene('kitchen');
    return g;
  };
  const put = (g: Game, def: string, x = 1500, y = 1100): Inst => g.get(g.takeFromDrawer(def, 'kitchen', x, y)!.uid)!;

  it('asks for an art state, changes it, and moves every doll', () => {
    const g = game();
    g.ensureScene('bedroom');
    g.drop(doll(g, 'Wren').uid, 'kitchen', 1400, 1100);
    const clock = put(g, 'clock').uid;
    g.tap(clock);
    expect(g.get(clock)!.art).toBe('soon');
    expect(g.tap(clock).filter((e) => e.type === 'react')).toHaveLength(2);
    expect(g.get(clock)!.art).toBe('midnight');
  });
  it('makes no more than three of a thing, but still makes a fuss', () => {
    const g = game();
    const clock = put(g, 'clock');
    clock.art = 'midnight';
    let last = g.tap(clock.uid);
    for (let i = 0; i < 6; i++) last = g.tap(clock.uid);
    expect(g.all().filter((i) => i.def === 'bauble')).toHaveLength(3);
    expect(last.some((e) => e.type === 'effect')).toBe(true);
  });
  it('catches what is dropped low on something big, in the nearest free place', () => {
    const g = game();
    const tub = put(g, 'tub', 1500, 1000);
    const towel = find(g, 'towel');
    g.drop(towel.uid, 'kitchen', 1680, 990);
    expect(towel.at).toMatchObject({ k: 'slot', of: tub.uid, slot: 2 });
  });
  it('uses up both and leaves the new thing where the target was', () => {
    const g = game();
    const cake = put(g, 'sponge', 1500, 1100);
    const candle = put(g, 'candle', 900, 1100);
    g.drop(candle.uid, 'kitchen', 1500, 1060);
    expect(cake.def).toBe('party_cake');
    expect(g.pos(cake).x).toBe(1500);
    expect(g.get(candle.uid)?.def === 'candle' && g.pos(g.get(candle.uid)!).x === 1500).toBeFalsy();
  });
  it('lets only naming rules and gentle rules of its own set act on a quiet thing', () => {
    const g = game();
    const lamb = put(g, 'lamb');
    const rule = (set: string, on: object, then: object[]) => ({ id: 'q', set, when: { do: 'tap' as const, item: on }, then });
    const acts = (r: ReturnType<typeof rule>) => !!findRule({ ...extra, rules: [r] }, 'tap', lamb);
    expect(acts(rule('home', { tag: 'toy' }, [{ sound: 'pop' }]))).toBe(false);
    expect(acts(rule('christmas', { tag: 'toy' }, [{ sound: 'pop' }]))).toBe(true);
    for (const step of [{ effect: 'confetti' }, { react: 'giggle' }, { set: 'item', quality: 'soapy' }, { make: 'bauble' }]) expect(acts(rule('christmas', { tag: 'toy' }, [step]))).toBe(false);
    expect(acts(rule('home', { id: 'lamb' }, [{ effect: 'confetti' }]))).toBe(true);
  });
  it('starts dolls where the scene says, else in steps along the floor', () => {
    const c = fixture();
    c.scenes.kitchen!.dolls = ['marlo', { id: 'wren', x: 1600, y: 1000 }];
    const g = new Game(c, newWorld(c));
    g.ensureScene('kitchen');
    expect(g.dolls().map((d) => g.pos(d))).toEqual([{ x: 420, y: 1050 }, { x: 1600, y: 1000 }]);
  });
});

describe('dressing up', () => {
  const extra = fixture();
  const piece = (kind: 'outfit' | 'hat' | 'extra', id: string, more = {}) => (extra.pieces[kind][id] = { id, pack: '', layers: ['main'], set: 'home', ...more });
  const thing = (id: string, dress: object) => (extra.items[id] = { id, name: id, set: 'home', size: [100, 120], tags: [], parts: { wear: 'hand', dress } as never, states: ['base'] });
  piece('outfit', 'frock');
  piece('outfit', 'coat');
  piece('hat', 'crown');
  thing('frock_item', { kind: 'outfit', piece: 'frock' });
  thing('coat_item', { kind: 'outfit', piece: 'coat', color: 1 });
  thing('crown_item', { kind: 'hat', piece: 'crown' });
  thing('ghost_item', { kind: 'outfit', piece: 'not_here' });
  extra.colors.outfit = ['#111111', '#222222'];
  const game = () => {
    const g = new Game(extra, newWorld(extra), () => 0.5);
    g.ensureScene('kitchen');
    return g;
  };
  const give = (g: Game, item: string) => g.get(g.takeFromDrawer(item, 'kitchen', 2000, 1100)!.uid)!;
  const onto = (g: Game, item: Inst, up = 80) => {
    const m = at(g, doll(g, 'Marlo'));
    return g.drop(item.uid, 'kitchen', m.x, m.y - up);
  };

  it('puts clothes on wherever they are dropped on the doll, and hands back what came off', () => {
    const g = game();
    const marlo = () => doll(g, 'Marlo').look!;
    const frock = give(g, 'frock_item');
    const events = onto(g, frock, 300);
    expect(marlo().outfit).toBe('frock');
    expect(events).toContainEqual({ type: 'react', uid: doll(g, 'Marlo').uid, face: 'happy' });
    const coat = give(g, 'coat_item');
    onto(g, coat, 10);
    expect(marlo()).toMatchObject({ outfit: 'coat', outfitColor: '#222222' });
    expect(coat.def).toBe('frock_item');
    expect(g.childrenOf(doll(g, 'Marlo').uid)).toHaveLength(0);
  });
  it('uses the thing up when nothing that came off is an item', () => {
    const g = game();
    const crown = give(g, 'crown_item');
    onto(g, crown);
    expect(doll(g, 'Marlo').look!.hat).toBe('crown');
    expect(g.get(crown.uid)).toBeUndefined();
  });
  it('is undone, both the doll and the thing', () => {
    const g = game();
    const frock = give(g, 'frock_item');
    const before = doll(g, 'Marlo').look!.outfit;
    onto(g, frock);
    g.undo();
    expect(doll(g, 'Marlo').look!.outfit).toBe(before);
    expect(g.get(frock.uid)!.def).toBe('frock_item');
  });
  it('is only held when the piece is not in the game, and survives saving without it', () => {
    const g = game();
    const ghost = give(g, 'ghost_item');
    onto(g, ghost);
    expect(ghost.at.k).toBe('doll');
    onto(g, give(g, 'frock_item'));
    const loaded = deserialize(serialize(g.world), extra);
    expect(Object.values(loaded.things).find((t) => t.look?.name === 'Marlo')!.look!.outfit).toBe('frock');
    // The set with the frock is missing: the doll keeps it for when it is back.
    const without = deserialize(serialize(g.world), fixture());
    expect(Object.values(without.things).find((t) => t.look?.name === 'Marlo')!.look!.outfit).toBe('frock');
  });
});

describe('a rule on a container', () => {
  it('plays its result and the thing still goes in', () => {
    const extra = fixture();
    extra.items.board = { id: 'board', name: 'board', set: 'home', size: [200, 160], tags: [], parts: { container: { slots: [[0, -40]] } }, states: ['base'] };
    extra.items.photo = { id: 'photo', name: 'photo', set: 'home', size: [60, 60], tags: [], parts: {}, states: ['base'] };
    extra.rules.push({ id: 'm', when: { do: 'drop', item: { id: 'photo' }, on: { id: 'board' } }, then: [{ effect: 'hearts' }] });
    const g = new Game(extra, newWorld(extra), () => 0.5);
    g.ensureScene('kitchen');
    const board = g.takeFromDrawer('board', 'kitchen', 1500, 1100)!.uid;
    const photo = g.takeFromDrawer('photo', 'kitchen', 900, 1100)!.uid;
    const events = g.drop(photo, 'kitchen', 1500, 1060);
    expect(events.some((e) => e.type === 'effect')).toBe(true);
    expect(g.get(photo)!.at).toMatchObject({ k: 'slot', of: board });
  });
});

describe('where a place opens', () => {
  it('puts the first doll a third in from the left, never past an end', () => {
    expect(openingScroll([1500, 900], 900, 2800)).toBe(600);
    expect(openingScroll([100], 900, 2800)).toBe(0);
    expect(openingScroll([2750], 900, 2800)).toBe(1900);
    expect(openingScroll([], 900, 2800)).toBe(950);
    expect(openingScroll([500], 3000, 2800)).toBe(-100);
  });
});

describe('cycle, flat and board', () => {
  const extra = fixture();
  const thing = (id: string, parts: object, tags: string[] = [], states = ['base'], size: [number, number] = [100, 100]) => (extra.items[id] = { id, name: id, set: 'home', size, tags, parts: parts as never, states });
  thing('viewer', { cycle: ['base', 'one', 'two'] }, [], ['base', 'one', 'two']);
  thing('rug', { flat: true }, [], ['base'], [300, 60]);
  thing('sticker', {}, ['wall'], ['base'], [80, 80]);
  extra.scenes.kitchen!.board = [[900, 200, 1600, 700]];
  const game = () => {
    const g = new Game(extra, newWorld(extra), () => 0.5);
    g.ensureScene('kitchen');
    return g;
  };
  const put = (g: Game, id: string, x: number, y: number) => g.get(g.takeFromDrawer(id, 'kitchen', x, y)!.uid)!;

  it('steps through art states on each tap', () => {
    const g = game();
    const v = put(g, 'viewer', 1500, 1100);
    const seen = [1, 2, 3].map(() => (g.tap(v.uid), v.art ?? 'base'));
    expect(seen).toEqual(['one', 'two', 'base']);
  });
  it('draws a rug behind everything that stands on the floor', () => {
    const g = game();
    const rug = put(g, 'rug', 1500, 1150);
    const back = put(g, 'viewer', 1500, 900);
    expect(g.depth(rug)).toBeLessThan(g.depth(back));
    expect(g.depth(rug)).toBeGreaterThan(-10);
  });
  it('keeps a wall thing where it is let go on a board', () => {
    const g = game();
    const s = put(g, 'sticker', 100, 1100);
    g.drop(s.uid, 'kitchen', 1200, 640);
    expect(s.at).toEqual({ k: 'scene', scene: 'kitchen', x: 1200, y: 640 });
  });
});
