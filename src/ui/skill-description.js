import { b as h } from '../skills/fusion.js'
import { keyLabel } from '../input/keyboard.js'
var y = (e, t) =>
    Object.values(e)
      .filter((r) => r[t])
      .map((r) => r.name)
      .join(' \xB7 '),
  b = [
    ['Jump', 'clearance'],
    ['Stay inside', 'safeInside'],
  ]
function x(e) {
  return b
    .map(([t, r]) => [t, y(e, r)])
    .filter(([, t]) => t)
    .map(([t, r]) => t + ' ' + r)
    .join(' \xB7 ')
}
function skillShortcut(e, t) {
  let r = e.keysFor(t).filter(Boolean)
  return r.includes('ShiftLeft') && r.includes('ShiftRight') ? ['Shift'] : r.map(keyLabel)
}
function m(e, t) {
  return t
    ? (e[t] ?? e.hard).toFixed(2) + 's'
    : 'Easy ' + e.easy.toFixed(2) + 's / Hard ' + e.hard.toFixed(2) + 's'
}
function describeSkill(e, t, r, p = {}) {
  let {
      name: w,
      description: g,
      id: S,
      weapon: i,
      fusion: a,
      role: c,
      cooldown: s,
      protection: u,
      parry: d,
    } = e,
    o = []
  if (
    (S === 'ult'
      ? o.push(['Cost', 'Full energy'])
      : e.charges
        ? o.push(['Shared charges', String(e.charges)], ['Recharge', s + 's'])
        : s && o.push([t && e.shared ? 'Shared cooldown' : 'Cooldown', s + 's']),
    d)
  ) {
    o.push(['Parry window', m(d, r)])
    let n = y(p, 'parry')
    n && r !== 'easy' && o.push([r ? 'Parries' : 'Parries on Hard', n])
  }
  if (u) {
    o.push(['Protection', m(u, r)])
    let n = x(p)
    n && r !== 'easy' && o.push([r === 'nightmare' ? '梦魇' : '困难', n])
  }
  return (
    e.opens != null && o.push(['Second tap', e.opens + '\u2013' + e.closes + 's']),
    e.taps && o.push(['Chain', e.taps + ' taps']),
    e.perfect && o.push(['Perfect parry', e.perfect + 's']),
    e.rotation && o.push(['Sweep', e.rotation + 's']),
    e.perfectStart != null && o.push(['Perfect release', e.perfectStart + '\u2013' + e.perfectEnd + 's']),
    e.limit && o.push(['Auto release', e.limit + 's']),
    a && o.push(['Cinder Marks', 'Up to ' + e.maxMarks + ' \xB7 ' + e.markDuration + 's']),
    {
      name: w,
      category: a ? c : h(i) + ' \xB7 ' + c,
      tone: a ? 'paired' : i,
      description: g,
      facts: o,
    }
  )
}
export { skillShortcut, describeSkill }
