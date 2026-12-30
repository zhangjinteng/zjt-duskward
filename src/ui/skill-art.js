// 按当前技能预热图集和图标，设备条件允许时才预测后续图片。离开战斗时清理技能栏缓存。
import { b as clips } from '../config/clip-names.js'
import { weaponRegistry } from '../config/rules.js'
import { orderedWeapons } from '../core/loadout.ts'
import { f as displaySkills } from '../skills/fusion.js'

// Vite indexes filenames, not SVG contents. Never issue a speculative 404 for a
// retired clip, and keep the original artwork whenever its URL is available.
const icons = new Set(typeof __MOTION_ICONS__ === 'undefined' ? [] : __MOTION_ICONS__)
/** @param {string | null | undefined} name */
const motion = (name) => (name && icons.has(name) ? '/app/motions/' + name + '.svg' : null)
/** @type {Partial<Record<string, string>>} */
const shieldIcons = {
  sword_shield_skill_k: 'rush',
  sword_shield_skill_l_all: 'extra-dive',
  sword_shield_skill_g_all: 'ultimate',
  sword_shield_skill_h_all: 'bash',
  sword_shield_skill_b: 'spin',
  sword_shield_skill_c: 'rising-slash',
  sword_shield_skill_j_all: 'rapid',
  sword_shield_coolswordshield_attack_c_throw: 'pull',
  sword_shield_guard_all: 'cover',
  sword_shield_handsomeswordshield_impact: 'repulse',
  sword_shield_dsas_v3_buff: 'extra-rally',
  sword_shield_atk_aircombo_all: 'extra-barrage',
}

/**
 * @param {import('../../types/index.ts').SkillIcon} skill
 * @returns {import('../../types/index.ts').ArtResult}
 */
export function skillArt(skill) {
  const { weapon, fusion, classic, icon, iconUrl, technique, labClip, emblem } = skill
  const slot = skill.artSlot ?? skill.binding ?? skill.id
  const clip = !classic && !fusion && (labClip ?? /** @type {Partial<Record<import('../../types/index.ts').Weapon, Record<string, string>>>} */ (clips)[weapon]?.[slot])
  const shield = shieldIcons[/** @type {keyof typeof shieldIcons} */ (clip || technique)]
  const single =
    !fusion &&
    (iconUrl ||
      (clip && motion('solo/' + clip)) ||
      motion(icon) ||
      (!classic && technique && motion('solo/' + technique)) ||
      (shield && motion('sword-shield/' + shield)))
  const overlay = fusion && motion(emblem)
  const index = skill.artIndex ?? skill.index ?? 0
  const url = single || skill.sheet || /** @type {NonNullable<ReturnType<typeof weaponRegistry.get>>} */ (weaponRegistry.get(weapon)).sheet
  const pistols = /** @type {NonNullable<ReturnType<typeof weaponRegistry.get>>} */ (weaponRegistry.get('gunner')).sheet
  return {
    url,
    size: single ? 'cover' : '',
    position: single ? 'center' : ((index % 4) * 100) / 3 + '% ' + (index > 3 ? 100 : 0) + '%',
    overlay: fusion ? overlay || (url === pistols ? /** @type {NonNullable<ReturnType<typeof weaponRegistry.get>>} */ (weaponRegistry.get('nodachi')).sheet : pistols) : null,
    accent: overlay ? skill.accent : null,
  }
}

// Hold only the active images through first paint. The browser shares these
// requests with CSS. A failed decode can be retried and never gates the fight.
/** @type {Map<string, HTMLImageElement>} */
const images = new Map()
/** @type {Map<string, HTMLLinkElement>} */
const promotions = new Map()
/**
 * @param {string | undefined | null} url
 * @param {HTMLImageElement["fetchPriority"]} priority
 */
function warm(url, priority) {
  if (!url || url.startsWith('data:') || !globalThis.Image) return
  const existing = images.get(url)
  if (existing) {
    // A speculative image can already be queued behind large mesh requests.
    // Reuse its URL with a high priority preload when this kit is confirmed.
    if (priority === 'high' && existing.fetchPriority !== 'high') {
      existing.fetchPriority = 'high'
      if (!existing.complete && globalThis.document?.head && !promotions.has(url)) {
        const link = document.createElement('link')
        link.rel = 'preload'
        link.as = 'image'
        link.fetchPriority = 'high'
        link.href = url
        promotions.set(url, link)
        document.head.append(link)
      }
    } else if (existing.fetchPriority === 'low') existing.fetchPriority = priority
    return
  }
  const image = new Image()
  image.decoding = 'async'
  image.fetchPriority = priority
  images.set(url, image)
  image.onerror = () => {
    if (images.get(url) === image) images.delete(url)
  }
  image.src = url
  image.decode?.().catch(image.onerror)
}

// The two shared sheets are known before class modules have finished loading.
/**
 * @param {import('../../types/index.ts').Loadout | null | undefined} loadout
 * @param {"auto" | "low" | "high"} [priority]
 */
export function warmSkillSheets(loadout, priority = 'low') {
  for (const weapon of loadout?.sets ?? []) {
    warm(/** @type {NonNullable<ReturnType<typeof weaponRegistry.get>>} */ (weaponRegistry.get(weapon === 'gunner' ? 'gunner' : 'nodachi')).sheet, priority)
  }
}

/**
 * @param {import('../../types/index.ts').Loadout} loadout
 * @param {(weapon: import('../../types/index.ts').Weapon) => Pick<import('../../types/index.ts').BookPlan, "skills"> | undefined} [plan]
 * @param {"auto" | "low" | "high"} [priority]
 */
export function warmSkillArt(loadout, plan, priority = 'auto') {
  const weapons = orderedWeapons(loadout)
  const sets = weapons.map((weapon) => plan?.(weapon)?.skills)
  for (const [i, weapon] of weapons.entries()) {
    for (const skill of displaySkills(weapon, weapons[1 - i], sets[i], sets[1 - i])) {
      const { url, overlay } = skillArt(skill)
      const rank = i && !skill.reserve ? 'low' : priority
      warm(url, rank)
      warm(overlay, rank)
      warm(skill.airSkill?.iconUrl, 'low')
    }
  }
  for (const name of ['skill_slot', 'bar_frame', 'boss_frame', 'center_crest', 'pip_empty']) {
    warm('/app/hud/' + name + '.webp', priority === 'high' ? 'high' : 'low')
  }
  if (loadout?.sets.length === 2) {
    for (const name of ['pip_full', 'key_cap']) warm('/app/hud/' + name + '.webp', 'low')
  }
}

export function canPredictImages(host = globalThis) {
  const connection = host.navigator?.connection
  return (
    !host.document.hidden && !connection?.saveData && !/** @type {(string | undefined)[]} */ (['slow-2g', '2g']).includes(connection?.effectiveType)
  )
}

/** @param {Iterable<{ action: import('../../types/index.ts').SkillIcon }>} variants */
export function warmAirPreview(variants) {
  if (!canPredictImages()) return
  for (const { action } of variants) warm(skillArt(action).url, 'low')
}

export function releaseHud() {
  for (const link of promotions.values()) link.remove()
  promotions.clear()
  images.clear()
}
