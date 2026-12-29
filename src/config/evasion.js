var n = Object.freeze({
    moves: ['roll'],
    within: 0.15,
    power: 20,
    refund: 0.65,
    energy: 0.05,
  }),
  c = Object.freeze({
    ...n,
    refund: 0.38,
  })
function a(e) {
  return e === 'hard' || e === 'nightmare' ? 1.65 : 0
}
function d(e, { rangedBasicPoise: o = 1 } = {}) {
  let r = a(e.tier)
  if (!r)
    return {
      ...e,
      evade: c,
    }
  let t = Object.freeze({
    recharge: r,
    rangedBasicEnergy: 0.5,
    rangedBasicPoise: o,
  })
  return {
    ...e,
    solo: t,
    evade: n,
  }
}
export { a, d as b }
