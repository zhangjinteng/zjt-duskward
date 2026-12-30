// 合并双武器技能时区分主副武器的按键与图标。融合技能的展示信息和实际绑定要指向同一招式。
/** @import * as Game from "../../types/index.ts" */
import { skillsFor } from './get-skills.js'
import { keyName } from '../input/keyboard.js'
import { fusionFinisher, weaponRegistry, v as d } from '../config/rules.js'
var f = /**
 * @param {Exclude<import('../../types/index.ts').Binding, import('../../types/index.ts').MobilityAction>} n
 * @returns {import('../../types/index.ts').Reserve}
 */
(n) => /** @type {Game.Reserve} */ ('other_' + n),
  x = /** @param {Game.Weapon} n */ (n) => /** @type {{partner:Game.Weapon}} */ (weaponRegistry.get(n)).partner,
  N = /**
   * @param {import('../../types/index.ts').Weapon} n
   * @returns {string | undefined}
   */
  (n) => weaponRegistry.get(n)?.name
var b = /**
 * @param {import('../../types/index.ts').Weapon} n
 * @param {import('../../types/index.ts').Weapon} e
 * @returns {import('../../types/index.ts').Finisher}
 */
(n, e) => d(n, e)?.finisher ?? fusionFinisher,
  D = /**
   * @param {import('../../types/index.ts').Weapon} n
   * @param {import('../../types/index.ts').Weapon} e
   * @returns {string | null}
   */
  (n, e) => d(n, e)?.className ?? null
/**
 * @param {import('../../types/index.ts').BookSkill} n
 * @param {readonly import('../../types/index.ts').BookSkill[]} e
 * @param {import('../../types/index.ts').Weapon | null} [t]
 * @param {readonly import('../../types/index.ts').BookSkill[]} [r]
 * @returns {string}
 */
function v(n, e, t, r) {
  let i = t && n.pairedDescription ? n.pairedDescription : n.description,
    link = /** @type {Partial<Record<Game.Weapon,Game.SkillLink>>|undefined} */ (n.links)?.[/** @type {Game.Weapon} */ (t)]
  return link && (r ?? skillsFor(/** @type {Game.Weapon} */ (t))).some((p) => p.id === link.id)
    ? i + ' ' + link.text
    : n.combo && e.some((p) => p.id === /** @type {Game.SkillLink} */ (n.combo).id)
      ? i + ' ' + n.combo.text
      : i
}
/**
 * @param {import('../../types/index.ts').Weapon} weapon
 * @param {import('../../types/index.ts').Weapon | null} [e]
 * @param {readonly import('../../types/index.ts').BookSkill[]} [t]
 * @param {readonly import('../../types/index.ts').BookSkill[]} [r]
 * @returns {import('../../types/index.ts').DisplaySkill[]}
 */
function m(weapon, e = null, t = skillsFor(weapon), r) {
  let i = !!e
  return t.map((o, index) => ({
    ...o,
    index,
    binding: o.inputSlot ?? /** @type {Game.Binding} */ (keyName(o.id)),
    description: v(o, t, e, r),
    fusion: i && o.id === 'ult',
    weapon,
    ...(i && o.id === 'ult'
      ? {
          ...b(weapon, /** @type {Game.Weapon} */ (e)),
          icon: null,
        }
      : null),
  }))
}
/**
 * @param {{ weapon: import('../../types/index.ts').Weapon, secondary?: import('../../types/index.ts').Weapon | null }} n
 * @returns {import('../../types/index.ts').SecondarySkill[]}
 */
function I(n) {
  let e = m(n.weapon, n.secondary),
    t = m(n.secondary ?? x(n.weapon), n.weapon).filter((r) => r.reserve)
  return e
    .map(/** @returns {Game.SecondarySkill} */ (r) => ({
      ...r,
      id: r.binding,
    }))
    .concat(
      t.map(/** @returns {Game.SecondarySkill} */ (r) => ({
        ...r,
        id: f(/** @type {Parameters<typeof f>[0]} */ (r.binding)),
        name: 'II \xB7 ' + r.name,
        secondary: !0,
      })),
    )
}
export { f as a, N as b, b as c, D as d, v as e, m as f, I as g }
