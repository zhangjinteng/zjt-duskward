// 将技能配置、武器和按键映射转成说明条目。冷却、保护和格挡信息取自技能本身。
import { b as h } from '../skills/fusion.js'
import { keyLabel } from '../input/keyboard.js'
var y = /** @param {import('../../types/index.ts').Threats} e @param {'safeInside' | 'parry' | 'clearance'} t */ (e, t) =>
    Object.values(e)
      .filter((r) => r[t])
      .map((r) => r.name)
      .join(' \xB7 '),
  /** @type {Array<[string, 'clearance' | 'safeInside']>} */
  b = [
    ['Jump', 'clearance'],
    ['Stay inside', 'safeInside'],
  ]
/** @param {import('../../types/index.ts').Threats} e */
function x(e) {
  return b
    .map(([t, r]) => [t, y(e, r)])
    .filter(([, t]) => t)
    .map(([t, r]) => t + ' ' + r)
    .join(' \xB7 ')
}
/**
 * @param {Pick<import('../../types/index.ts').KeyBindings, "keysFor">} e
 * @param {string} t
 * @returns {string[]}
 */
function skillShortcut(e, t) {
  let r = /** @type {string[]} */ (e.keysFor(t).filter(Boolean))
  return r.includes('ShiftLeft') && r.includes('ShiftRight') ? ['Shift'] : r.map(keyLabel)
}
/**
 * @param {import('../../types/index.ts').SkillTiming} e
 * @param {import('../../types/index.ts').Tier} [t]
 */
function m(e, t) {
  return t
    ? (e[t] ?? e.hard).toFixed(2) + 's'
    : 'Easy ' + e.easy.toFixed(2) + 's / Hard ' + e.hard.toFixed(2) + 's'
}
/**
 * @param {import('../../types/index.ts').PreviewSkill} e
 * @param {boolean} t
 * @param {import('../../types/index.ts').Tier} [r]
 * @param {import('../../types/index.ts').Threats} [p]
 * @returns {import('../../types/index.ts').SkillDescription}
 */
function describeSkill(e, t, r, p = {}) {
  let {
      name,
      description,
      id: S,
      weapon,
      fusion,
      role,
      cooldown,
      protection,
      parry,
    } = e,
    /** @type {import('../../types/index.ts').SkillDescription['facts']} */
    facts = []
  if (
    (S === 'ult'
      ? facts.push(['Cost', 'Full energy'])
      : e.charges
        ? facts.push(['Shared charges', String(e.charges)], ['Recharge', cooldown + 's'])
        : cooldown && facts.push([t && e.shared ? 'Shared cooldown' : 'Cooldown', cooldown + 's']),
    parry)
  ) {
    facts.push(['Parry window', m(parry, r)])
    let n = y(p, 'parry')
    n && r !== 'easy' && facts.push([r ? 'Parries' : 'Parries on Hard', n])
  }
  if (protection) {
    facts.push(['Protection', m(protection, r)])
    let n = x(p)
    n && r !== 'easy' && facts.push([r === 'nightmare' ? '梦魇' : '困难', n])
  }
  return (
    e.opens != null && facts.push(['Second tap', e.opens + '\u2013' + e.closes + 's']),
    e.taps && facts.push(['Chain', e.taps + ' taps']),
    e.perfect && facts.push(['Perfect parry', e.perfect + 's']),
    e.rotation && facts.push(['Sweep', e.rotation + 's']),
    e.perfectStart != null && facts.push(['Perfect release', e.perfectStart + '\u2013' + e.perfectEnd + 's']),
    e.limit && facts.push(['Auto release', e.limit + 's']),
    fusion && facts.push(['Cinder Marks', 'Up to ' + e.maxMarks + ' \xB7 ' + e.markDuration + 's']),
    {
      name,
      category: fusion ? role : h(weapon) + ' \xB7 ' + role,
      tone: fusion ? 'paired' : weapon,
      description,
      facts,
    }
  )
}
export { skillShortcut, describeSkill }
