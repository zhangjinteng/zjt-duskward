// 招式装配。_h 校验命中次数并对齐威力，Ho 附加展示名称、定位与冷却。
import { wn } from './audio.js'
import { M as la } from '../../effects/brush-strokes.js'

/** @import * as Wm from './contracts.ts' */
var b_ = Object.freeze({
    guard: 1.25,
    cover: 1.2,
    challenge: 0.95,
  }),
  xl = Object.freeze({
    heal: `Raise your shield to restore ${0.12 * 100}% of your maximum health.`,
    power: `Your next 3 basic or skill hits deal ${(1.25 - 1) * 100}% more damage.`,
    haste: 'Shorten your other cooldowns by 2s. Dash and Roll charges are unaffected.',
  })
/** @type {(catalog: Wm.Catalog, prefix: string) => Wm.BuildAttack} */
function _h({ skills, details, voice, audio = wn }, n) {
  let map = new Map(skills.map((skill) => [skill.clip, skill]))
  return (c, a, l = {}) => {
    let i = n + c,
      skill = map.get(i),
      p = l.sourceClip ?? i
    if (!skill) throw new Error('Unknown technique ' + i)
    let h = skill.contacts ?? skill.hits
    if (h.length !== a.length) throw new Error('Missing impact strength for ' + i)
    let u = l.pursue && !l.lift && !l.steps && !skill.shots && !skill.ranged
    return {
      skill,
      voice,
      description: xl[/** @type {keyof typeof xl} */ (l.support)] ?? details[i]?.description,
      audio: audio(skill, voice, l.steps),
      sidestep: u ? 1.8 : 0,
      clip: p === 'gun_skill_d_airspinatk_all' || p === 'gun_skill_c_upperatk' ? 'solo_' + p : la(p),
      hits: h.map((f, index) => ({
        at: f,
        power: a[index],
      })),
      ...l,
    }
  }
}
/** @type {(catalog: Wm.Catalog, prefix: string) => Wm.BuildTechnique} */
function Ho(t, o) {
  let { details } = t,
    e = _h(t, o)
  return (n, r, fighter = {}) => {
    let a = e(n, r, fighter),
      { label, clip } = a.skill,
      detail = details[clip]
    return {
      ...a,
      id: clip,
      name: label.replace(/\b(?!and\b)\w/g, (p) => p.toUpperCase()),
      role: fighter.role ?? detail.role,
      cooldown: fighter.cooldown ?? detail.cooldown,
    }
  }
}
/** @type {(build: Wm.BuildTechnique) => Wm.Technique} */
function as(t) {
  /** @type {Wm.Tuning} */
  let o = {
    support: 'power',
  }
  return t('buff', [0], {
    ...o,
    air: t('buff_air', [0], o),
  })
}

export { Ho, as, b_, _h }
