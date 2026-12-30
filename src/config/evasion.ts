import type { Tier } from '../core/progress.ts'

const hardEvade = Object.freeze({
  moves: ['roll'],
  within: 0.15,
  power: 20,
  refund: 0.65,
  energy: 0.05,
})
const easyEvade = Object.freeze({ ...hardEvade, refund: 0.38 })

function mobilityRecharge(tier: Tier) {
  return tier === 'hard' || tier === 'nightmare' ? 1.65 : 0
}

function withEvasionRules<Rules extends { tier: Tier }>(
  rules: Rules,
  { rangedBasicPoise = 1 }: { rangedBasicPoise?: number } = {},
) {
  const recharge = mobilityRecharge(rules.tier)
  // Easy keeps the original cooldown system. Only hard and nightmare share charges.
  if (!recharge) return { ...rules, evade: easyEvade }
  const solo = Object.freeze({ recharge, rangedBasicEnergy: 0.5, rangedBasicPoise })
  return { ...rules, solo, evade: hardEvade }
}

// Existing combat and tooltip consumers share the compact module exports.
export { mobilityRecharge as a, withEvasionRules as b }
