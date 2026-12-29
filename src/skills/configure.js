import { a as j } from '../combat/combos.js'
import { a as S, d as h } from '../animation/locomotion.js'
import { a as x } from './projectiles.js'
import { W as O } from './techniques.js'
import { validateMove } from '../combat/actions.js'
import { keyName } from '../input/keyboard.js'
import { c as M } from '../effects/skills.js'
import { skillLabel } from './labels.js'
import { weaponRegistry } from '../config/rules.js'
var slots = Object.freeze(['arc', 'sky', 'lastLight', 'undertow']),
  b = new Map(),
  v = {
    'gun-sword': 'Eclipse Dive',
    gunner: 'Phantom Orbit',
  },
  A = new Map([
    ['gunner', O],
    ['gun-sword', S],
  ])
function E(t, e) {
  let { id: n, name: i, cooldown: s, skill: r, hits: o } = e,
    a = r.ranged || r.shots?.length === o.length,
    l = {
      id: t,
      ranged: r.ranged,
      range: a ? 23 : 3.9,
      moves: {
        [n]: e,
      },
    }
  return j(l, {
    id: n,
    weapon: t,
    name: i,
    cooldown: s,
    technique: r.clip,
    labClip: r.clip,
    reserve: !0,
    protection: e.protection,
    airSkill: skillLabel(e.air),
    role: e.role ?? (e.support ? 'Support' : o.length > 1 ? o.length + ' hits' : 'Heavy attack'),
    description: e.description,
  })
}
function u(t) {
  if (b.has(t)) return b.get(t)
  let e = h.weapons.get(t),
    n = weaponRegistry.get(t),
    i = new Map()
  e.skills.forEach((o, a) => {
    let l = keyName(o.id)
    slots.includes(l) &&
      i.set(
        o.id,
        validateMove({
          ...o,
          artIndex: a,
          artSlot: l,
        }),
      )
  })
  let s = Object.freeze([...i.keys()])
  for (let o of M[t] ?? []) i.set(o.id, E(t, o))
  let r = {
    base: e,
    display: n,
    order: s,
    library: i,
  }
  return (b.set(t, r), r)
}
var defaultOrder = (t) => u(t).order,
  choicesFor = (t) => [...u(t).library.values()],
  hasClassic = (t) => A.has(t),
  finisherNames = (t) => [u(t).base.moves.get('ult').name, v[t]]
function resolveBuild(t, e) {
  let { library: n, order: i } = u(t),
    s = e?.order,
    r =
      Array.isArray(s) &&
      s.length === slots.length &&
      new Set(s).size === slots.length &&
      Array.from(s).every((o) => n.has(o))
  return {
    order: r ? [...s] : [...i],
    classic: r && hasClassic(t) && e.classic === !0,
  }
}
function swapSkill(t, e, n) {
  let i = [...t],
    s = t.indexOf(n)
  return (s !== -1 && (i[s] = t[e]), (i[e] = n), i)
}
function P(t, e, n) {
  return validateMove({
    ...t,
    inputSlot: n,
    link(i, s, r, o, a, l) {
      return a === s.weapon && o === e && r.connected && l >= r.length - 0.22 && l < r.length
        ? (r.count ?? 1) + 1
        : (t.link?.(i, s, r, o, a, l) ?? 1)
    },
  })
}
function skillPlan(t, e) {
  let { base: n, library: i, order: s } = u(t),
    r = resolveBuild(t, e),
    { order: o } = r,
    a = o.some((c, f) => c !== s[f])
  if (!a && !r.classic) return n
  let l = r.classic && A.get(t),
    y = n.skills.map((c) => {
      let f = slots.indexOf(keyName(c.id))
      return a && f !== -1
        ? P(i.get(o[f]), o[f + 1] ?? 'ult', slots[f])
        : l && c.id === 'ult'
          ? validateMove({
              ...l.moves.get('ult'),
              classic: !0,
              name: v[t],
            })
          : c
    }),
    m = new Map(n.moves)
  for (let c of s) m.delete(c)
  for (let c of y) m.set(c.id, c)
  return Object.freeze({
    ...n,
    skills: Object.freeze(y),
    moves: m,
    ultimate: l ? l.ultimate : n.ultimate,
  })
}
function configureSkills(t, e, n = !1) {
  let { base: i, display: s } = u(t),
    r = skillPlan(t, {
      order: e,
      classic: n,
    })
  return (
    h.weapons.set(t, r),
    weaponRegistry.set(
      t,
      r === i
        ? s
        : Object.freeze({
            ...s,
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
