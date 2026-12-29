var isHero = (t) => t.id === 0,
  isBoss = (t) => t.id === 1,
  isRival = (t) => !!t?.rival,
  isAlly = (t) => !!t && !t.rival && !t.echo && t.id >= 2 && t.id < 102,
  isEcho = (t) => !!t && (!!t.echo || t.id >= 102),
  isPrimaryEcho = (t) => t.id >= 102 && t.id < 104,
  isSecondaryEcho = (t) => t.id >= 104
function createActor(t, o, s, e, i) {
  return {
    id: t,
    side: o,
    x: s,
    y: 0,
    z: e,
    yaw: i,
    time: 0,
    clip: o === 'boss' ? 'hammer_idle' : 'idle_combat',
    loop: !0,
    flash: 0,
    trail: 0,
    dashing: !1,
    opacity: 1,
    hp: 1,
  }
}
function setClip(t, o, s, e = !1, i = 0) {
  ;((t.visualWeapon = null), (t.clip = o), (t.pitch = i), (t.time = Math.max(0, s)), (t.loop = e))
}
var clamp = (t, o = 0, s = 1) => Math.min(s, Math.max(o, t)),
  lerp = (t, o, s) => t + (o - t) * s,
  distanceBetween = (t, o) => Math.hypot(t.x - o.x, t.z - o.z),
  yawTowards = (t, o) => Math.atan2(o.x - t.x, o.z - t.z),
  angleDelta = (t, o) => Math.atan2(Math.sin(o - t), Math.cos(o - t)),
  smoothStep = (t) => clamp(t) ** 2 * (3 - 2 * clamp(t)),
  easeOutCubic = (t) => 1 - (1 - clamp(t)) ** 3,
  TAU = Math.PI * 2
function confineActor(t, o = 11.85) {
  let s = Math.hypot(t.x, t.z)
  s > o && ((t.x *= o / s), (t.z *= o / s))
}
var p = [0.417, 0.233, 0.233, 0.25],
  A = p.map((t, o) => 'combo_attack_01_0' + (o + 1)),
  g = p.map((t, o) => 'combo_attack_air_0' + (o + 1))
export {
  isHero,
  isBoss,
  isRival,
  isAlly,
  isEcho,
  isPrimaryEcho,
  isSecondaryEcho,
  createActor,
  setClip,
  clamp,
  lerp,
  distanceBetween,
  yawTowards,
  angleDelta,
  smoothStep,
  easeOutCubic,
  TAU as q,
  confineActor,
}
