// 根据难度和双武器组合确定保留技能与绑定分组。预加载图标和实际显示需沿用相同槽位顺序。
import { createGamepadBindings } from '../input/gamepad-bindings.js'
import { a as u, f as p } from '../skills/fusion.js'
import { createKeyboardBindings } from '../input/keyboard.js'
import { soundPreference, volumePreference } from '../audio/mixer.js'
import { reserveSkills } from '../config/rules.js'
/** @type {{id:string, name:string, binding?:import('../../types/index.ts').Binding}[]} */
var f = Object.entries({
    attack: '普通攻击',
    arc: 'Skill 1',
    sky: 'Skill 2',
    guard: '格挡反击',
    dash: '冲刺',
    roll: 'Roll',
    ult: '终结技',
    lastLight: 'Skill 3',
    undertow: 'Skill 4',
  }).map(([t, L]) => ({
    id: t,
    name: L,
  })),
  k = f.filter((t) => /** @type {readonly string[]} */ (reserveSkills).includes(t.id)),
  added = ['swap', ...k.map(({ id: t }) => u(/** @type {Parameters<typeof u>[0]} */ (t)))]
/**
 * @param {import('../../types/index.ts').Weapon | null} [t]
 * @param {import('../../types/index.ts').Weapon | null} [L]
 * @param {readonly import('../../types/index.ts').BookSkill[]} [o]
 * @param {readonly import('../../types/index.ts').BookSkill[]} [s]
 * @returns {Array<{ id: string, name: string } & Partial<import('../../types/index.ts').DisplaySkill>>}
 */
function bindingGroups(t, L, o, s) {
  let l = t ? p(t, L, o) : f,
    n = L ? p(L, t, s).filter((r) => r.reserve) : k
  return [
    ...l.map((r) => ({
      ...r,
      id: r.binding ?? r.id,
    })),
    ...n.map((r) => ({
      ...r,
      id: u(/** @type {Parameters<typeof u>[0]} */ (r.binding ?? r.id)),
      name: 'II \xB7 ' + r.name,
    })),
  ]
}
var actions = [
  'forward',
  'back',
  'left',
  'right',
  'orbit',
  'lock',
  'jump',
  'audio',
  'menu',
  'restart',
  ...f.map(({ id: t }) => t),
  ...added,
]
function createSoloKeys(browser = globalThis) {
  return createKeyboardBindings({
    benchmark: !1,
    browser,
    profile: {
      storageKey: 'duskward.solo.keys.v1',
      actions,
      added,
    },
  })
}
function createSoloPad(browser = globalThis) {
  return createGamepadBindings({
    browser,
    profile: {
      storageKey: 'duskward.solo.gamepad.v1',
      actions,
      added,
    },
  })
}
var g = {
    volume: 0.7,
    music: 1,
    effects: 0.5,
    voices: 0.5,
  },
  /** @type {import('../../types/index.ts').AudioChannel[]} */
  v = ['music', 'effects', 'voices']
/**
 * @param {{ readonly sound: boolean, toggle(): void }} t
 * @returns {import('../../types/index.ts').AudioSettings}
 */
function K(t) {
  let L = Object.fromEntries(v.map((e) => [e, volumePreference(void 0, 'solo.level.' + e, g[e])])),
    o = Object.fromEntries(v.map((e) => [e, soundPreference(e === 'voices' ? e : 'solo.' + e)])),
    s = volumePreference(void 0, 'volume', g.volume),
    /** @type {import('../../types/index.ts').MixerOutput | null} */ l
  function n() {
    l &&
      (l.setLevels({
        music: o.music ? L.music : 0,
        effects: o.effects ? L.effects : 0,
        voices: L.voices,
      }),
      l.speech !== o.voices && l.toggleVoices(),
      l.volume !== s &&
        l.setVolume(s, {
          persist: !1,
        }))
  }
  /** @param {import('../../types/index.ts').MixChannel} e */
  function r(e) {
    if (e === 'volume') return t.toggle()
    ;((o[e] = !o[e]), (!l || e !== 'voices') && soundPreference(e === 'voices' ? e : 'solo.' + e, o[e]), n())
  }
  /**
   * @param {import('../../types/index.ts').MixChannel} e
   * @param {number} b
   */
  function M(e, b) {
    let i = Math.max(0, Math.min(1, b))
    ;(e === 'volume' ? ((s = i), volumePreference(s)) : ((L[e] = i), volumePreference(i, 'solo.level.' + e)),
      n())
  }
  return {
    get volume() {
      return s
    },
    get speech() {
      return o.voices
    },
    get sound() {
      return t.sound
    },
    level: (e) => (e === 'volume' ? s : L[e]),
    enabled: (e) => (e === 'volume' ? t.sound : o[e]),
    toggle: r,
    setLevel: M,
    toggleSound: t.toggle,
    toggleVoices: () => r('voices'),
    setVolume: (e) => M('volume', e),
    attach(e) {
      ;((l = e), n())
    },
  }
}
/**
 * @param {import('../../types/index.ts').Tier} t
 * @param {import('../../types/index.ts').Weapon | null} [L]
 * @param {import('../../types/index.ts').Weapon | null} [o]
 * @returns {import('../../types/index.ts').Weapon[]}
 */
function reservedSkills(t, L, o) {
  return t === 'easy'
    ? []
    : /** @type {import('../../types/index.ts').Weapon[]} */ (['bow', 'sword-shield', 'spear', 'scythe', 'greatsword'])
        .filter((s) => s !== L && s !== o)
        .slice(0, t === 'hard' ? 2 : 3)
}
var pause = `
  <path d="M-23 -27H23L17 -21H-17ZM-17 21H17L23 27H-23Z"/>
  <path d="M-15 -19H15Q14 -6 3 0Q14 7 15 19H-15Q-14 7 -3 0Q-14 -6 -15 -19Z"/>
  <path fill="#201716" d="M-12 -17H12Q9 -5 0 -2Q-9 -5 -12 -17ZM-12 17Q-10 6 0 2Q10 6 12 17Z"/>
  <path d="M-8 -12H8L0 -3ZM-10 16L0 9L10 16ZM-1 1H1V7H-1Z"/>`,
  victory = `
  <path d="M-31 -13L-15 -5L-19 -21L-6 -7L0 -25L6 -7L19 -21L15 -5L31 -13L20 14Q0 8 -20 14Z"/>
  <path fill="#673717" d="M-26 -8L-11 2L-15 -13L-3 -1L0 -16L3 -1L15 -13L11 2L26 -8L18 10L0 7L-18 10Z"/>
  <path d="M-21 16L0 12L21 16L19 21L0 18L-19 21ZM0 -14L7 1L0 14L-7 1ZM-16 0L-12 4L-16 8L-20 4ZM16 0L12 4L16 8L20 4ZM0 -38L5 -31L0 -24L-5 -31Z"/>
  <path fill="#fff9dd" d="M0 -14V12L-6 1ZM0 -38V-24L-5 -31Z"/>`,
  defeat = `
  <path d="M-3 -26L-16 -21L-24 -8L-21 12L-13 16L-10 23L-5 24L-6 15L-2 14L-6 5L-1 -5L-9 -9L-4 -14Z"/>
  <path d="M1 -26L16 -19L24 -6L20 13L13 16L10 25L4 26L6 16L1 14L-1 5L5 -7L-3 -11L0 -15Z"/>
  <path fill="#2e0d10" d="M-21 -6L-6 0L-12 6L-19 4ZM20 -5L5 2L11 7L18 5ZM0 6L5 14H-5Z"/>
  <path d="M-19 -14L-31 -19L-37 -33L-35 -13L-18 -6ZM17 -13L29 -18L33 -25L33 -11L18 -5ZM-3 18H1L0 28L-3 26ZM36 -32L39 -37L37 -27ZM-9 28L-6 30L-10 36Z"/>`,
  V = {
    pause: `
    <path d="M-138 0L-77 -2L-65 -7L-54 0L-65 7L-77 2ZM-47 -5L-42 0L-47 5L-52 0Z"/>
    <path fill="none" stroke="currentColor" opacity=".65" d="M-118 -5H-82L-65 -13L-51 -6M-118 5H-82L-65 13L-51 6"/>
    <path d="M-100 0L-84 -5V5ZM-25 -20L-19 -18V18L-25 20L-22 15V-15Z"/>`,
    victory: `
    <path d="M-139 -33Q-101 -19 -55 -21L-34 -10L-58 -15Q-112 -11 -139 -33Z"/>
    <path d="M-127 -18Q-98 -10 -58 -12L-35 -4L-62 -6Q-106 -3 -127 -18Z"/>
    <path d="M-114 -5L-63 -3L-34 2L-63 2Q-96 8 -114 -5Z"/>
    <path d="M-96 8L-59 5L-34 8Q-71 9 -74 16Z M-79 21L-52 12L-33 13L-64 24ZM-63 29L-32 17L-44 27L-57 33Z"/>
    <path fill="none" stroke="currentColor" d="M-120 -33L-83 -26L-54 -26L-36 -17M-95 16L-80 18M-43 -37L-32 -26"/>
    <path d="M-88 -32L-84 -28L-88 -24L-92 -28ZM-54 -35L-49 -28L-54 -21L-59 -28Z"/>`,
    defeat: `
    <path d="M-123 25L-91 3L-84 6ZM-85 0L-69 -9L-37 -16L-65 -3L-76 5Z"/>
    <path d="M-111 32L-89 15L-80 11L-88 21ZM-79 10L-60 -2L-35 -9L-62 7L-77 17Z"/>
    <path d="M-85 32L-72 18L-56 7L-36 -1L-64 22ZM-66 33L-41 9L-35 9L-52 28Z"/>
    <path d="M-108 4L-98 0L-106 8ZM-98 26L-94 34L-99 39ZM-75 30L-71 34L-78 38ZM-44 28L-32 16L-41 33Z"/>
    <path fill="none" stroke="currentColor" opacity=".6" d="M-104 0L-87 -8L-81 -7M-76 -10L-61 -18L-44 -21"/>`,
  },
  w = {
    pause,
    victory,
    defeat,
  },
  S = Array.from(
    {
      length: 48,
    },
    (t, L) => '<path transform="rotate(' + L * 7.5 + ')" d="M0 -37v' + (L % 3 ? 2 : 5) + '"/>',
  ).join('')
/**
 * @param {"pause" | "victory" | "defeat"} t
 * @param {string} [L]
 */
function weaponIcon(t, L = w[t]) {
  let o = V[t]
  return `<svg viewBox="-160 -51 320 102" fill="url(#crestMetal)" aria-hidden="true">
    <defs>
      <linearGradient id="crestMetal" x1="0" x2="0" y1="0" y2="1">
        <stop stop-color="var(--burnish)"/><stop offset=".38" stop-color="var(--shine)"/>
        <stop offset=".68" stop-color="currentColor"/><stop offset="1" stop-color="var(--burnish)"/>
      </linearGradient>
    </defs>
    <g fill="none" stroke="currentColor">
      <circle r="40" opacity=".58"/><circle r="31" opacity=".42"/>
      <g opacity=".75">${S}</g>
      <path d="M-158 0H-42M42 0H158" opacity=".45"/>
    </g>
    <path d="M0 -51L4 -41L0 -35L-4 -41ZM0 51L4 41L0 35L-4 41ZM-158 0L-153 -3L-148 0L-153 3ZM158 0L153 -3L148 0L153 3Z"/>
    ${o}<g transform="scale(-1 1)">${o}</g>${L}
  </svg>`
}
export {
  bindingGroups,
  createSoloKeys,
  createSoloPad,
  K as d,
  reservedSkills,
  weaponIcon,
}
