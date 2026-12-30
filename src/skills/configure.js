// 先按武器和槽位解析可用技能，再生成输入绑定与终结技方案。交换技能时同步更新关联槽位。
import { a as j } from '../combat/combos.js'
import { a as S, d as h } from '../animation/locomotion.js'
import { a as x } from './projectiles.js'
import { W as O } from './techniques.js'
import { validateMove } from '../combat/actions.ts'
import { keyName } from '../input/keyboard.js'
import { c as M } from '../effects/skills.js'
import { skillLabel } from './labels.js'
import { weaponRegistry } from '../config/rules.js'
var slots = Object.freeze(['arc', 'sky', 'lastLight', 'undertow']),
  map = new Map(),
  v = {
    'gun-sword': 'Eclipse Dive',
    gunner: 'Phantom Orbit',
  },
  map2 = new Map([
    ['gunner', O],
    ['gun-sword', S],
  ])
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
function u(t) {
  if (map.has(t)) return map.get(t)
  let weapon = h.weapons.get(t),
    n = weaponRegistry.get(t),
    map3 = new Map()
  weapon.skills.forEach((skill, index) => {
    let artSlot = keyName(skill.id)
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
  let s = Object.freeze([...map3.keys()])
  for (let o of M[t] ?? []) map3.set(o.id, E(t, o))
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
  (t) => [u(t).base.moves.get('ult').name, v[t]]
/**
 * @param {import('../../types/index.ts').Weapon} t
 * @param {unknown} [e]
 * @returns {import('../../types/index.ts').BuildOrder}
 */
function resolveBuild(t, e) {
  let { library, order } = u(t),
    s = e?.order,
    r =
      Array.isArray(s) &&
      s.length === slots.length &&
      new Set(s).size === slots.length &&
      Array.from(s).every((o) => library.has(o))
  return {
    order: r ? [...s] : [...order],
    classic: r && hasClassic(t) && e.classic === !0,
  }
}
/**
 * @param {import('../../types/index.ts').Order} t
 * @param {0 | 1 | 2 | 3} e
 * @param {string} n
 * @returns {[string, string, string, string]}
 */
function swapSkill(t, e, n) {
  let i = [...t],
    s = t.indexOf(n)
  return (s !== -1 && (i[s] = t[e]), (i[e] = n), i)
}
function P(t, e, inputSlot) {
  return validateMove({
    ...t,
    inputSlot,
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
 * @returns {import('../../types/index.ts').BookPlan}
 */
function skillPlan(t, e) {
  let { base, library, order } = u(t),
    build = resolveBuild(t, e),
    { order: order2 } = build,
    a = order2.some((c, index) => c !== order[index])
  if (!a && !build.classic) return base
  let l = build.classic && map2.get(t),
    y = base.skills.map((skill) => {
      let f = slots.indexOf(keyName(skill.id))
      return a && f !== -1
        ? P(library.get(order2[f]), order2[f + 1] ?? 'ult', slots[f])
        : l && skill.id === 'ult'
          ? validateMove({
              ...l.moves.get('ult'),
              classic: !0,
              name: v[t],
            })
          : skill
    }),
    map3 = new Map(base.moves)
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
 * @returns {import('../../types/index.ts').BookPlan}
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
