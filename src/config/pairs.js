// 先校验武器能否配对，再结合起手武器生成展示名称。可选搭档与存档校验共用同一规则。
import { c as t, d as a } from '../skills/fusion.js'
import { pairKey } from '../core/loadout.ts'
import { weapons } from './roster.js'
var loadoutRules = {
  pairs: new Set([
    pairKey(['nodachi', 'gunner']),
    pairKey(['nodachi', 'gun-sword']),
    pairKey(['gunner', 'gun-sword']),
  ]),
}
function pairName(r, o) {
  return a(r, o) ?? t(r, o).name
}
function loadoutName({ sets, opener }) {
  return sets.length === 2 ? pairName(...sets) : weapons[opener]
}
function availablePartners(r) {
  return Object.keys(weapons).filter((o) => loadoutRules.pairs.has(pairKey([r, o])))
}
export { loadoutRules, pairName, loadoutName, availablePartners }
