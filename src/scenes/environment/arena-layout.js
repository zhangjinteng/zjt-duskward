// @ts-check
// 场地半径、门、桥和可站立区域。
import { defineGetters } from '../../core/exports.ts'

var Tn = {}
defineGetters(Tn, {
  bridgeEnd: () => bridgeEnd,
  bridgeStart: () => _i,
  bridgeWidth: () => at,
  compassSpokes: () => Po,
  entryBossZ: () => Fi,
  gateHeight: () => Mn,
  gateRadius: () => kn,
  gateScale: () => so,
  gates: () => arenaGates,
  innerRing: () => So,
  outerRadius: () => fe,
  outerRing: () => yo,
  plateShade: () => Ii,
  radius: () => Ye,
  shelter: () => ji,
  trimRadius: () => No,
  upperSpan: () => position,
})
var Ye = 12,
  fe = 17.5,
  No = 17.02,
  Fi = 3.25,
  So = 5.76,
  yo = 9,
  Po = 16,
  at = 5.3,
  so = 1.46,
  Mn = 5.6794,
  kn = 2.99008
/** @type {{ x: number, z: number, yaw: number }[]} */
var arenaGates = [
    {
      x: -13.76,
      z: 0,
      yaw: -Math.PI / 2,
    },
    {
      x: 0,
      z: -13.76,
      yaw: Math.PI,
    },
    {
      x: 13.76,
      z: 0,
      yaw: Math.PI / 2,
    },
  ],
  position = {
    x: -7.7,
    y: 2.14,
    near: 17.5 + 31,
    far: 17.5 + 21,
    end: 17.5 + 7,
  },
  _i = 17.5 + 81,
  bridgeEnd = 17.5 + 88,
  ji = {
    width: 1.54,
    flare: 0.31,
  },
  Ii = {
    width: 1.06,
    flare: 0.121,
  }
var Wi = position.y + 0.0365,
  pa = bridgeEnd - 3
/** 地表高度。断桥和场地外返回 null。 @param {number} n @param {number} e */
function fa(n, e) {
  return n * n + e * e <= 17.5 * 17.5 || (Math.abs(n) <= 5.3 * 0.5 && e > 0 && e < bridgeEnd)
    ? 0
    : Math.abs(n - position.x) > 1.6 || e < position.end || e > pa || (e > position.far && e < position.near)
      ? null
      : Wi
}
/** 与 CPU 落点判定共享桥面范围。 @param {string} n */
var clipToFloor = (n) => `
  if (${n}.y > 1.) {
    if (abs(${n}.x - (${position.x.toFixed(3)})) > 1.59 ||
      ${n}.z < ${position.end.toFixed(3)} || ${n}.z > ${pa.toFixed(3)} ||
      (${n}.z > ${position.far.toFixed(3)} && ${n}.z < ${position.near.toFixed(3)})) { discard; }
  } else if (length(${n}.xz) > ${(17.5).toFixed(3)} &&
    (abs(${n}.x) > ${(5.3 / 2).toFixed(3)} || ${n}.z < 0. || ${n}.z > ${bridgeEnd.toFixed(3)})) { discard; }`
var ua = Object.freeze({
  id: 'lion-arena',
  ...Tn,
  floorAt: fa,
})

export { Ye, fe, Fi, at, arenaGates, position, _i, bridgeEnd, fa, clipToFloor, ua }
