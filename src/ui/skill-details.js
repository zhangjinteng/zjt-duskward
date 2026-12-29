import { wardenPatternsWithoutSpin } from '../bosses/warden-patterns.js'
import { threatInfo } from '../combat/hazards.js'
import { lionAttacks, huntMoves } from '../combat/ai.js'
import { I as c } from '../animation/lion.js'
import { describeSkill } from './skill-description.js'
import '../skills/fusion.js'
import '../combat/moves.js'
import '../combat/actions.js'
import { b as l } from '../config/evasion.js'
import '../skills/get-skills.js'
import '../input/keyboard.js'
import '../combat/unit.js'
import '../combat/mobility.ts'
import { difficultyRules } from '../config/rules.js'
import '../core/exports.js'
function w(s, i) {
  if (s === 'warden') {
    let t = Object.values(threatInfo)
      .filter((o) => o.parry)
      .map((o) => o.name)
    if (i !== 'easy') {
      t.push(threatInfo.strike.labels.whirlwind)
      for (let o of wardenPatternsWithoutSpin)
        (!o.nightmare || i === 'nightmare') && t.push(threatInfo.strike.labels[o.id])
    }
    return {
      names: t,
      automatic: [threatInfo.counter.name],
    }
  }
  if (s === 'lion') {
    let t = huntMoves.find((e) => e.key === 'hunt-swipe'),
      o = lionAttacks.filter((e) => (e.response === 'guard' || e.guardable) && (!e.hard || i !== 'easy')),
      r = o.map((e) => (e.seizes === 'gold' ? e.name + ' (charge)' : e.name)),
      p = o.filter((e) => e.alwaysPerfect).map((e) => e.name)
    return {
      names: [t.name, ...r],
      automatic: [t.name, ...p],
    }
  }
}
function soloSkillInfo(s, i, t, o) {
  let r =
      s.parry && i === 'lion'
        ? {
            ...s,
            perfect: c,
          }
        : s,
    p = describeSkill(r, o, t)
  p.description = p.description.replaceAll('the Warden', 'the boss')
  let { facts: e } = p
  if (r.parry) {
    s.perfect > r.perfect && e.push(['Empowered counter', s.perfect + 's'])
    let a = w(i, t)
    a && (e.push(['Parries', a.names.join(' \xB7 ')]), e.push(['Always perfect', a.automatic.join(' \xB7 ')]))
  }
  if ((r.id === 'dash' && e.push(['Protection', 'None']), r.id === 'roll')) {
    i === 'warden' &&
      t !== 'easy' &&
      e.push(['Stay inside', threatInfo.nova.labels.refuge + ' \xB7 ' + threatInfo.nova.name])
    let { evade: a } = l(difficultyRules[t])
    ;(e.push(['Perfect roll', '<' + a.within * 1e3 + ' ms \xB7 ' + a.power + '+ damage']),
      e.push(['能量', '+' + a.energy * 100 + '%']),
      e.push([r.charges ? 'Recharge refund' : 'Cooldown refund', a.refund + 's']))
  }
  return (
    r.protectionDuration &&
      (e.push(['Protection starts', Number(r.protectionStart.toFixed(3)) + 's']),
      e.push(['Duration', r.protectionDuration + 's'])),
    r.redraw && e.push(['Before first shot', 'Dash/Roll \xB7 \u2264' + r.redraw + 's CD']),
    p
  )
}
export { soloSkillInfo }
