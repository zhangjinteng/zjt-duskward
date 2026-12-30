// 先按武器和槽位解析可用技能，再生成输入绑定与终结技方案。交换技能时同步更新关联槽位。
/** @import * as Game from "../../types/index.ts" */
/** @import * as Wm from "./weapon-motions/contracts.ts" */
/** @import * as Runtime from "../combat/runtime.ts" */
/** @typedef {Game.BookSkill & { link?: Runtime.Move["link"] }} SlotSkill */
/** @typedef {NonNullable<ReturnType<typeof weaponRegistry.get>>} WeaponDisplay */
/** @typedef {{base:Game.WeaponPlan, display:WeaponDisplay, order: Game.Order, library:Map<string,SlotSkill>}} Inventory */
import { a as j } from '../combat/combos.js'
import { a as S, d as h } from '../animation/locomotion.js'
import { a as x } from './projectiles.js'
import { W as O } from './techniques.js'
import { validateMove } from '../combat/actions.ts'
import { keyName } from '../input/keyboard.js'
import { c as M } from '../effects/skills.js'
import { skillLabel } from './labels.js'
import { weaponRegistry } from '../config/rules.js'
var /** @type {readonly Game.Binding[]} */ slots = Object.freeze(['arc', 'sky', 'lastLight', 'undertow']),
  /** @type {Map<Game.Weapon, Inventory>} */ map = new Map(),
  /** @type {Partial<Record<Game.Weapon,string>>} */ v = {
    'gun-sword': 'Eclipse Dive',
    gunner: 'Phantom Orbit',
  },
  /** @type {Map<Game.Weapon,typeof O|typeof S>} */ map2 = new Map(/** @type {[Game.Weapon, typeof S | typeof O][]} */ ([
    ['gunner', O],
    ['gun-sword', S],
  ]))
/** @param {Game.Weapon} weapon @param {Wm.Technique & {description:string}} e */
function E(weapon, e) {
  let { id: n, name, cooldown, skill, hits } = e,
    a = skill.ranged || skill.shots?.length === hits.length,
    l = {
      id: weapon,
      ranged: skill.ranged,
      range: a ? 23 : 3.9,
      moves: {
        [n]: e,
      },
    }
  return j(l, {
    id: n,
    weapon,
    name,
    cooldown,
    technique: skill.clip,
    labClip: skill.clip,
    reserve: !0,
    protection: e.protection,
    airSkill: skillLabel(e.air),
    role: e.role ?? (e.support ? 'Support' : hits.length > 1 ? hits.length + ' hits' : 'Heavy attack'),
    description: e.description,
  })
}
/** @param {Game.Weapon} t @returns {Inventory} */
function u(t) {
  if (map.has(t)) return /** @type {Inventory} */ (map.get(t))
  let weapon = /** @type {Game.WeaponPlan} */ (h.weapons.get(t)),
    n = /** @type {WeaponDisplay} */ (weaponRegistry.get(t)),
    /** @type {Map<string,SlotSkill>} */ map3 = new Map()
  weapon.skills.forEach((skill, index) => {
    let artSlot = /** @type {Game.Binding} */ (keyName(skill.id))
    slots.includes(artSlot) &&
      map3.set(
        skill.id,
        validateMove({
          ...skill,
          artIndex: index,
          artSlot,
        }),
      )
  })
  let s = /** @type {Game.Order} */ (Object.freeze([...map3.keys()]))
  for (let o of M[/** @type {keyof typeof M} */ (t)] ?? []) map3.set(o.id, E(t, /** @type {Parameters<typeof E>[1]} */ (o)))
  let r = {
    base: weapon,
    display: n,
    order: s,
    library: map3,
  }
  return (map.set(t, r), r)
}
var defaultOrder = /**
 * @param {import('../../types/index.ts').Weapon} t
 * @returns {import('../../types/index.ts').Order}
 */
(t) => u(t).order,
  choicesFor = /**
   * @param {import('../../types/index.ts').Weapon} t
   * @returns {import('../../types/index.ts').BookSkill[]}
   */
  (t) => [...u(t).library.values()],
  hasClassic = /** @param {import('../../types/index.ts').Weapon} t */
  (t) => map2.has(t),
  finisherNames = /**
   * @param {import('../../types/index.ts').Weapon} t
   * @returns {[string, string | undefined]}
   */
  (t) => [/** @type {Game.BookSkill} */ (u(t).base.moves.get('ult')).name, v[t]]
/**
 * @param {import('../../types/index.ts').Weapon} t
 * @param {unknown} [e]
 * @returns {import('../../types/index.ts').BuildOrder}
 */
function resolveBuild(t, e) {
  let { library, order } = u(t),
    s = /** @type {{order?:Game.Order} | null | undefined} */ (e)?.order,
    r =
      Array.isArray(s) &&
      s.length === slots.length &&
      new Set(s).size === slots.length &&
      Array.from(s).every((o) => library.has(o))
  return {
    order: /** @type {Game.Order} */ (r ? [.../** @type {Game.Order} */ (s)] : [...order]),
    classic: r && hasClassic(t) && /** @type {{classic?:boolean}} */ (e).classic === !0,
  }
}
/**
 * @param {import('../../types/index.ts').Order} t
 * @param {0 | 1 | 2 | 3} e
 * @param {string} n
 * @returns {[string, string, string, string]}
 */
function swapSkill(t, e, n) {
  let /** @type {[string,string,string,string]} */ i = [...t],
    s = t.indexOf(n)
  return (s !== -1 && (i[s] = t[e]), (i[e] = n), i)
}
/** @param {SlotSkill} t @param {string} e @param {Game.Binding} inputSlot */
function P(t, e, inputSlot) {
  return validateMove({
    ...t,
    inputSlot,
    /** @param {Runtime.Battle} i @param {Runtime.Fighter} s @param {Runtime.Action & {connected?:boolean}} r @param {string} o @param {Game.Weapon} a @param {number} l */
    link(i, s, r, o, a, l) {
      return a === s.weapon && o === e && r.connected && l >= r.length - 0.22 && l < r.length
        ? (r.count ?? 1) + 1
        : (t.link?.(i, s, r, o, a, l) ?? 1)
    },
  })
}
/**
 * @param {import('../../types/index.ts').Weapon} t
 * @param {unknown} [e]
 * @returns {Game.WeaponPlan}
 */
function skillPlan(t, e) {
  let { base, library, order } = u(t),
    build = resolveBuild(t, e),
    { order: order2 } = build,
    a = order2.some((c, index) => c !== order[index])
  if (!a && !build.classic) return base
  let l = build.classic && map2.get(t),
    y = base.skills.map((skill) => {
      let f = slots.indexOf(/** @type {Game.Binding} */ (keyName(skill.id)))
      return a && f !== -1
        ? P(/** @type {SlotSkill} */ (library.get(order2[f])), order2[f + 1] ?? 'ult', slots[f])
        : l && skill.id === 'ult'
          ? validateMove({
              .../** @type {SlotSkill} */ (l.moves.get('ult')),
              classic: !0,
              name: /** @type {string} */ (v[t]),
            })
          : skill
    }),
    map3 = new Map(/** @type {ReadonlyMap<string,SlotSkill>} */ (base.moves))
  for (let c of order) map3.delete(c)
  for (let c of y) map3.set(c.id, c)
  return Object.freeze({
    ...base,
    skills: Object.freeze(y),
    moves: map3,
    ultimate: l ? l.ultimate : base.ultimate,
  })
}
/**
 * @param {import('../../types/index.ts').Weapon} t
 * @param {import('../../types/index.ts').Order} e
 * @param {boolean} [classic]
 * @returns {Game.WeaponPlan}
 */
function configureSkills(t, e, classic = !1) {
  let { base, display } = u(t),
    r = skillPlan(t, {
      order: e,
      classic,
    })
  return (
    h.weapons.set(t, r),
    weaponRegistry.set(
      t,
      r === base
        ? display
        : Object.freeze({
            ...display,
            skills: r.skills,
            effects: x,
          }),
    ),
    r
  )
}
export {
  slots,
  defaultOrder,
  choicesFor,
  hasClassic,
  finisherNames,
  resolveBuild,
  swapSkill,
  skillPlan,
  configureSkills,
}
