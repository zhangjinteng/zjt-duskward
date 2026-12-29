import { skillsFor } from './get-skills.js'
import { keyName } from '../input/keyboard.js'
import { fusionFinisher, weaponRegistry, v as d } from '../config/rules.js'
var f = (n) => 'other_' + n,
  x = (n) => weaponRegistry.get(n).partner,
  N = (n) => weaponRegistry.get(n)?.name
var b = (n, e) => d(n, e)?.finisher ?? fusionFinisher,
  D = (n, e) => d(n, e)?.className ?? null
function v(n, e, t, r) {
  let i = t && n.pairedDescription ? n.pairedDescription : n.description,
    o = n.links?.[t]
  return o && (r ?? skillsFor(t)).some((p) => p.id === o.id)
    ? i + ' ' + o.text
    : n.combo && e.some((p) => p.id === n.combo.id)
      ? i + ' ' + n.combo.text
      : i
}
function m(n, e = null, t = skillsFor(n), r) {
  let i = !!e
  return t.map((o, p) => ({
    ...o,
    index: p,
    binding: o.inputSlot ?? keyName(o.id),
    description: v(o, t, e, r),
    fusion: i && o.id === 'ult',
    weapon: n,
    ...(i && o.id === 'ult'
      ? {
          ...b(n, e),
          icon: null,
        }
      : null),
  }))
}
function I(n) {
  let e = m(n.weapon, n.secondary),
    t = m(n.secondary ?? x(n.weapon), n.weapon).filter((r) => r.reserve)
  return e
    .map((r) => ({
      ...r,
      id: r.binding,
    }))
    .concat(
      t.map((r) => ({
        ...r,
        id: f(r.binding),
        name: 'II \xB7 ' + r.name,
        secondary: !0,
      })),
    )
}
export { f as a, N as b, b as c, D as d, v as e, m as f, I as g }
