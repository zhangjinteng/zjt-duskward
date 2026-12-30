// 先校验武器能否配对，再结合起手武器生成展示名称。可选搭档与存档校验共用同一规则。
import { c as t, d as a } from '../skills/fusion.js'
import { pairKey } from '../core/loadout.ts'
import { weapons } from './roster.js'
var loadoutRules = {
  pairs: /** @type {Set<string>} */ (new Set([
    pairKey(['nodachi', 'gunner']),
    pairKey(['nodachi', 'gun-sword']),
    pairKey(['gunner', 'gun-sword']),
  ])),
}
/**
 * @param {import('../../types/index.ts').Weapon} r
 * @param {import('../../types/index.ts').Weapon} o
 * @returns {string}
 */
function pairName(r, o) {
  return a(r, o) ?? t(r, o).name
}
/**
 * @param {import('../../types/index.ts').Loadout} loadout
 * @returns {string}
 */
function loadoutName({ sets, opener }) {
  return sets.length === 2 ? pairName(.../** @type {readonly [import('../../types/index.ts').Weapon, import('../../types/index.ts').Weapon]} */ (sets)) : weapons[opener]
}
/**
 * @param {import('../../types/index.ts').Weapon} r
 * @returns {import('../../types/index.ts').Weapon[]}
 */
function availablePartners(r) {
  return /** @type {import('../../types/index.ts').Weapon[]} */ (Object.keys(weapons)).filter((o) => /** @type {ReadonlySet<string | null>} */ (loadoutRules.pairs).has(pairKey([r, o])))
}
export { loadoutRules, pairName, loadoutName, availablePartners }
