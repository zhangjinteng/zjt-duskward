// 动作标识同时用于技能名称、空中变体和音效文件查找。新增提示音时保持样本数量与文件序号一致。
/** @param {{ name?: string, description?: string, skill: { clip: string, label: string } } | null} [r] */
function skillLabel(r) {
  if (!r) return
  let { skill, name, description } = r
  return {
    labClip: skill.clip,
    name: name ?? skill.label.replace(/\b(?!and\b)\w/g, (i) => i.toUpperCase()),
    description,
  }
}
var a = {
    dash: {},
    roll: {},
  },
  /** @type {Partial<Record<import("../../types/index.ts").Weapon, Record<string,{name?:string;labClip?:string}>>>} */
  o = {
    nodachi: {
      attack: {
        name: '斩击',
        labClip: 'nodachi_combo_attack_air_all',
      },
      dash: a.dash,
    },
    gunner: {
      attack: {
        name: '双脉冲',
      },
      arc: {
        name: '幽影弹幕',
      },
    },
    'sword-shield': {
      guard: {
        name: '格挡反击',
      },
    },
    bow: a,
    'dual-swords': a,
    fists: a,
    scythe: a,
    staff: a,
    greatsword: a,
    spear: a,
  }
/**
 * @template {import('../../types/index.ts').PreviewSkill} T
 * @param {T} r
 * @returns {(T & { aerial: true }) | undefined}
 */
function airVariant(r) {
  if (r.fusion || r.classic) return
  let e = r.airSkill ?? o[r.weapon]?.[r.id]
  if (e)
    return {
      ...r,
      ...e,
      aerial: !0,
      role: r.id === 'ult' ? 'Aerial ultimate' : '空中',
    }
}
var /** @type {Record<string, number>} */ cueCounts = {
    ambience_arena: 1,
    music_combat: 1,
    music_rage: 1,
    music_victory: 1,
    hero_swing: 5,
    hero_atk: 3,
    hero_hurt: 3,
    hit_boss: 5,
    hit_boss_heavy: 3,
    hit_hero: 3,
    hero_swing_heavy: 3,
    hero_kiai_heavy: 2,
    armor_ring: 3,
    boss_swing: 3,
    boss_atk: 3,
    dash: 4,
    evade: 3,
    bk_slam: 3,
    bk_leap: 2,
    land: 2,
    sk_spin: 2,
    sk_skyfall: 2,
    parry: 3,
    block: 2,
    sk_trinity_charge: 1,
    sk_trinity_split: 1,
    sk_trinity_cut: 6,
    sk_trinity_dive: 2,
    sk_trinity_slam: 2,
    boss_death_3: 1,
    boss_roar_5: 1,
  },
  voiceClips = new Set(['hero_atk', 'hero_hurt', 'hero_kiai_heavy'])
/**
 * @param {string} r
 * @param {string} [e]
 * @returns {string[]}
 */
function voiceFiles(r, e) {
  let s = cueFiles(r)
  return e && voiceClips.has(r) ? s.map((t) => 'voices/' + e + '/' + t) : s
}
/** @param {string} r @returns {string[]} */
function cueFiles(r) {
  let cueCount = cueCounts[r]
  return Array.from(
    {
      length: cueCount,
    },
    (s, t) => r + (/^(music_|ambience_|boss_death|boss_roar)/.test(r) ? '' : '_' + (t + 1)) + '.mp3',
  )
}
export { cueCounts, voiceClips, voiceFiles, cueFiles, skillLabel, airVariant }
