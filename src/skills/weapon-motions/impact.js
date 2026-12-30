// 武器反馈。由命中类型、伤害、护甲与左右手推导震动强度和朝向。
/** @import * as Wm from './contracts.ts' */
var set3 = new Set(['hit', 'heavy', 'cut', 'bolt', 'finish'])
/** @type {(event: Wm.Hit) => Wm.Feedback | null} */
function Ca(t) {
  let o = /** @type {number} */ (t.damage ?? t.impactPower)
  if (!set3.has(t.kind) || !(o > 0)) return null
  let armored = /** @type {number} */ (t.armor) < 1,
    weight = t.kind === 'finish' ? 1 : Math.min(1, Math.sqrt(o / 150)),
    /** @type {1 | -1} */
    n = t.index % 2 ? -1 : 1,
    /** @type {1 | -1} */
    side = t.hand === 'left' ? -1 : t.hand === 'right' ? 1 : n,
    c = t.kind === 'cut' || (t.kind === 'bolt' && !t.finisher),
    kick = weight * weight * (c ? 0.65 : 1) * (armored ? 0.55 : 1)
  return {
    weight,
    side,
    armored,
    kick,
    overhead: !!t.overhead,
  }
}

export { Ca }
