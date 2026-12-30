// 把技能说明与难度规则组合成详情。完美翻滚窗口从秒换算为毫秒，能量比例转成百分比。
import { wardenPatternsWithoutSpin } from '../bosses/warden-patterns.js'
import { threatInfo } from '../combat/hazards.js'
import { lionAttacks, huntMoves } from '../combat/ai.js'
import { I as c } from '../animation/lion.js'
import { describeSkill } from './skill-description.js'
import '../skills/fusion.js'
import '../combat/moves.js'
import '../combat/actions.ts'
import { b as l } from '../config/evasion.ts'
import '../skills/get-skills.js'
import '../input/keyboard.js'
import '../combat/unit.js'
import '../combat/mobility.ts'
import { difficultyRules } from '../config/rules.js'
import '../core/exports.ts'
/**
 * @param {import('../../types/index.ts').BossCard['id']} s
 * @param {import('../../types/index.ts').Tier} i
 */
function w(s, i) {
  if (s === 'warden') {
    let names = Object.values(threatInfo)
      .filter((o) => o.parry)
      .map((o) => o.name)
    if (i !== 'easy') {
      names.push(/** @type {Record<string,string>} */ (threatInfo.strike.labels).whirlwind)
      for (let wardenPatternsWithoutSpinItem of wardenPatternsWithoutSpin)
        (!wardenPatternsWithoutSpinItem.nightmare || i === 'nightmare') && names.push(/** @type {Record<string,string>} */ (threatInfo.strike.labels)[wardenPatternsWithoutSpinItem.id])
    }
    return {
      names,
      automatic: [threatInfo.counter.name],
    }
  }
  if (s === 'lion') {
    let t = /** @type {(typeof huntMoves)[number]} */ (huntMoves.find((huntMove) => huntMove.key === 'hunt-swipe')),
      o = lionAttacks.filter((lionAttack) => (lionAttack.response === 'guard' || lionAttack.guardable) && (!lionAttack.hard || i !== 'easy')),
      r = o.map((e) => (e.seizes === 'gold' ? e.name + ' (charge)' : e.name)),
      p = o.filter((e) => e.alwaysPerfect).map((e) => e.name)
    return {
      names: [t.name, ...r],
      automatic: [t.name, ...p],
    }
  }
}
/**
 * @param {import('../../types/index.ts').PreviewSkill} s
 * @param {import('../../types/index.ts').BossCard['id']} i
 * @param {import('../../types/index.ts').Tier} t
 * @param {boolean} o
 * @returns {import('../../types/index.ts').SkillDescription}
 */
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
  let { facts } = p
  if (r.parry) {
    /** @type {number} */ (s.perfect) > /** @type {number} */ (r.perfect) && facts.push(['Empowered counter', s.perfect + 's'])
    let a = w(i, t)
    a && (facts.push(['Parries', a.names.join(' \xB7 ')]), facts.push(['Always perfect', a.automatic.join(' \xB7 ')]))
  }
  if ((r.id === 'dash' && facts.push(['Protection', 'None']), r.id === 'roll')) {
    i === 'warden' &&
      t !== 'easy' &&
      facts.push(['Stay inside', /** @type {Record<string,string>} */ (threatInfo.nova.labels).refuge + ' \xB7 ' + threatInfo.nova.name])
    let { evade } = l(difficultyRules[t])
    ;(facts.push(['Perfect roll', '<' + evade.within * 1e3 + ' ms \xB7 ' + evade.power + '+ damage']),
      facts.push(['能量', '+' + evade.energy * 100 + '%']),
      facts.push([r.charges ? 'Recharge refund' : 'Cooldown refund', evade.refund + 's']))
  }
  return (
    r.protectionDuration &&
      (facts.push(['Protection starts', Number(/** @type {number} */ (r.protectionStart).toFixed(3)) + 's']),
      facts.push(['Duration', r.protectionDuration + 's'])),
    r.redraw && facts.push(['Before first shot', 'Dash/Roll \xB7 \u2264' + r.redraw + 's CD']),
    p
  )
}
export { soloSkillInfo }
