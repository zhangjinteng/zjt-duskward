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
function loadoutName({ sets: r, opener: o }) {
  return r.length === 2 ? pairName(...r) : weapons[o]
}
function availablePartners(r) {
  return Object.keys(weapons).filter((o) => loadoutRules.pairs.has(pairKey([r, o])))
}
export { loadoutRules, pairName, loadoutName, availablePartners }
