// 按起手顺序查找双武器脚本。每次切换武器时换算输入绑定，同时保留技能原图标槽位。
import { a as m, f as e } from './fusion.js'
import { pairedCombos } from '../config/paired-combos.js'
/**
 * @param {import('../../types/index.ts').BookPreview} i
 * @param {import('../../types/index.ts').BookPreview} o
 * @returns {{ gap: number, steps: import('../../types/index.ts').DemoStep[] }}
 */
function pairedDemo(i, o) {
  let pairedCombo = /** @type {{gap:number,cues: [number,string,import('../../types/index.ts').Weapon,{hold:number}?][]}} */ (pairedCombos[/** @type {keyof typeof pairedCombos} */ (i.id + '+' + o.id)])
  if (!pairedCombo) throw new RangeError('No paired demo for ' + i.id + ' and ' + o.id)
  let g = e(i.id, o.id, i.skills),
    f = e(o.id, i.id, o.skills),
    r = i.id,
    steps = pairedCombo.cues.map(([b, n, s, h]) => {
      let d = (s === i.id ? g : f).find((k) => k.id === n)
      if (!d) throw new RangeError('Missing paired move ' + s + '/' + n)
      let binding = r === s ? d.binding : m(/** @type {Parameters<typeof m>[0]} */ (d.binding))
      return (
        (r = s),
        {
          ...d,
          at: b,
          binding,
          artSlot: d.artSlot ?? d.binding,
          hold: h?.hold,
        }
      )
    })
  return {
    gap: pairedCombo.gap,
    steps,
  }
}
/**
 * @param {import('../../types/index.ts').BookPreview} i
 * @param {import('../../types/index.ts').BookPreview} o
 */
var pairedSteps = (i, o) => pairedDemo(i, o).steps
export { pairedDemo, pairedSteps }
