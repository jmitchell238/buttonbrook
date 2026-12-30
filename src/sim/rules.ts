/** Which rule wins when an action happens. */
import { artState, defOf, isDoll } from './geometry';
import type { Content, Inst, Match, RuleDef } from './types';

export const MAX_RULES_PER_ACTION = 8;

export function tagsOf(content: Content, inst: Inst): string[] {
  if (isDoll(inst)) return ['doll'];
  const def = defOf(content, inst);
  if (!def) return [];
  return def.parts.cook ? [...def.tags, def.parts.cook] : def.tags;
}

/** How exactly a match describes this thing, or -1 when it does not. Id beats tag beats quality. */
export function score(content: Content, m: Match | undefined, inst: Inst | undefined): number {
  if (!m) return 0;
  if (!inst) return -1;
  let s = 0;
  if (m.id !== undefined) {
    if (inst.def !== m.id) return -1;
    s += 100;
  }
  if (m.tag !== undefined) {
    if (!tagsOf(content, inst).includes(m.tag)) return -1;
    s += 10;
  }
  if (m.doll) {
    if (!isDoll(inst)) return -1;
    s += 10;
  }
  if (m.quality !== undefined) {
    if (!((inst.q?.[m.quality] ?? 0) > 0)) return -1;
    s += 1;
  }
  return s;
}

/** Whether a thing shows the art state a rule asks for. */
function showing(content: Content, state: string | undefined, inst: Inst | undefined): number {
  if (state === undefined) return 0;
  const def = inst && defOf(content, inst);
  return def && artState(def, inst!) === state ? 1 : -1;
}

const ROWDY_EFFECTS = ['confetti', 'party', 'fireworks', 'crumbs', 'drips', 'bubbles'];
const ROWDY_QUALITIES = ['messy', 'soapy'];

/** Makes mess, noise or silliness, or turns a thing into something else. */
const rowdy = (rule: RuleDef): boolean => rule.then.some((t) => !!t.make || t.react === 'giggle' || ROWDY_EFFECTS.includes(t.effect ?? '') || ROWDY_QUALITIES.includes(t.quality ?? ''));

export const isQuiet = (content: Content, inst: Inst): boolean => tagsOf(content, inst).includes('quiet');

/** A `quiet` thing only takes part in a rule that names it, or a gentle rule of its own set. */
function mayAct(content: Content, rule: RuleDef, inst: Inst | undefined, match: Match | undefined): boolean {
  if (!inst || !isQuiet(content, inst)) return true;
  return match?.id === inst.def || (rule.set === defOf(content, inst)!.set && !rowdy(rule));
}

export function findRule(content: Content, action: RuleDef['when']['do'], item: Inst, on?: Inst): RuleDef | undefined {
  let best: RuleDef | undefined;
  let bestScore = -1;
  let bestPriority = -Infinity;
  for (const rule of content.rules) {
    if (rule.when.do !== action) continue;
    // A rule that names a target needs one.
    if (rule.when.on && !on) continue;
    // A drop or near rule with no target would fire everywhere.
    if (!rule.when.on && (action === 'drop' || action === 'near')) continue;
    const a = score(content, rule.when.item, item);
    const b = score(content, rule.when.on, on);
    const c = showing(content, rule.when.itemState, item);
    const d = showing(content, rule.when.onState, on);
    if (a < 0 || b < 0 || c < 0 || d < 0) continue;
    if (!mayAct(content, rule, item, rule.when.item) || !mayAct(content, rule, on, rule.when.on)) continue;
    const s = a + b + c + d;
    const p = rule.priority ?? 0;
    if (s > bestScore || (s === bestScore && p > bestPriority)) {
      best = rule;
      bestScore = s;
      bestPriority = p;
    }
  }
  return best;
}
