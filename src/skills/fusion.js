// 合并双武器技能时区分主副武器的按键与图标。融合技能的展示信息和实际绑定要指向同一招式。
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
    link = n.links?.[t]
  return link && (r ?? skillsFor(t)).some((p) => p.id === link.id)
    ? i + ' ' + link.text
    : n.combo && e.some((p) => p.id === n.combo.id)
      ? i + ' ' + n.combo.text
      : i
}
function m(weapon, e = null, t = skillsFor(weapon), r) {
  let i = !!e
  return t.map((o, index) => ({
    ...o,
    index,
    binding: o.inputSlot ?? keyName(o.id),
    description: v(o, t, e, r),
    fusion: i && o.id === 'ult',
    weapon,
    ...(i && o.id === 'ult'
      ? {
          ...b(weapon, e),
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
