import { a as m, f as e } from './fusion.js'
import { pairedCombos } from '../config/paired-combos.js'
function pairedDemo(i, o) {
  let t = pairedCombos[i.id + '+' + o.id]
  if (!t) throw new RangeError('No paired demo for ' + i.id + ' and ' + o.id)
  let g = e(i.id, o.id, i.skills),
    f = e(o.id, i.id, o.skills),
    r = i.id,
    u = t.cues.map(([b, n, s, h]) => {
      let d = (s === i.id ? g : f).find((k) => k.id === n)
      if (!d) throw new RangeError('Missing paired move ' + s + '/' + n)
      let v = r === s ? d.binding : m(d.binding)
      return (
        (r = s),
        {
          ...d,
          at: b,
          binding: v,
          artSlot: d.artSlot ?? d.binding,
          hold: h?.hold,
        }
      )
    })
  return {
    gap: t.gap,
    steps: u,
  }
}
var pairedSteps = (i, o) => pairedDemo(i, o).steps
export { pairedDemo, pairedSteps }
