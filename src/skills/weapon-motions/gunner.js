// 枪手技能与装配。Mg 校正连发招式的左右手、上方命中和顿帧时间。
import { x } from './shield.js'
import { Ut } from './choreography.js'
import {
  P2,
  a2,
  T2,
  i2,
  I2,
  z2,
  C2,
  l2,
  A2,
  Z2,
  R2,
  d2,
  F2,
  p2,
  D2,
  h2,
  H2,
  u2,
  B2,
  f2,
  G2,
  m2,
  U2,
  _2,
  O2,
  g2,
  W2,
  w2,
  E2,
  v2,
  Y2,
  y2,
  K2,
  M2,
  J2,
  k2,
  X2,
  V2,
  c2,
} from './gunner-effects.js'
import { Ia } from './gunfire.js'
import { Ho } from './combo.js'
import { smoothStep01, clamp } from '../../combat/unit.js'

/** @import * as Wm from './contracts.ts' */
var details2 = {
  gun_skill_a_spinner_all: {
    role: 'Mobile burst',
    cooldown: 4.1,
    range: 10,
    description: 'Spin forward through five bursts to close on a group while covering your approach.',
  },
  gun_skill_b_all: {
    role: '蓄力爆发',
    cooldown: 4.5,
    range: 10,
    description: 'Hold to build a blast that breaks stance. Release as nearby enemies bunch together.',
  },
  gun_skill_c_d_merge: {
    role: '终结技',
    cooldown: 0,
    range: 9,
    description:
      'Leap and fire six shots to interrupt a cast. Two bolts answer each shot from above before the ring collapses on the group.',
  },
  gun_skill_c_upperatk: {
    role: 'Launcher',
    cooldown: 3.6,
    range: 5,
    description: 'Shoot as you spring upward to start an aerial attack above a low sweep.',
  },
  gun_skill_d_airspinatk_all: {
    role: 'Air ultimate',
    cooldown: 0,
    range: 9,
    description:
      'Spin through six volleys while descending. Two spirals close around your landing and scatter bolts outward to clear space.',
  },
  gun_skill_e_ex_all: {
    role: 'Charged barrage',
    cooldown: 6.2,
    range: 13,
    description:
      'Hold to prepare a barrage. Release when a target stops moving so the piercing finish connects.',
  },
  gun_skill_f_spiralshot: {
    role: 'Quick burst',
    cooldown: 2.7,
    range: 8,
    description: 'Step in and fire two spiraling shots during a short pause between enemy attacks.',
  },
  gun_skill_g_rapid_explosion_all: {
    role: 'Area damage',
    cooldown: 6.8,
    range: 10,
    description: 'Keep firing into a packed group. The last blast catches enemies near the target.',
  },
  gun_skill_h_360d_twistshoot: {
    role: 'Area volley',
    cooldown: 4.6,
    range: 7,
    description: 'Turn in place and spread shots around you when enemies approach from several directions.',
  },
  gun_skill_i_boosterattack: {
    role: '突进',
    cooldown: 3.9,
    range: 8,
    description: 'Surge forward behind an opening burst and catch a distant target with a piercing shot.',
  },
  gun_skill_j_uppercut_a: {
    role: 'Close combo',
    cooldown: 3.2,
    range: 3,
    description: 'Step up to an enemy and follow a rising hit with a fast burst before it lands.',
  },
  gun_skill_k_uppercut_b: {
    role: 'Close blast',
    cooldown: 3.6,
    range: 3.5,
    description: 'Drive upward into a single explosion to make space when enemies crowd you.',
  },
  gun_skill_l_jumptwistshot_a_all: {
    role: 'Aerial pursuit',
    cooldown: 5.2,
    range: 9,
    description: 'Jump and twist through four bursts to keep a moving target under fire.',
  },
  gun_skill_l_jumptwistshot_b_all: {
    role: 'Aerial bombardment',
    cooldown: 5.8,
    range: 10,
    description: 'Fire through the jump, then call down three strikes where the group is gathering.',
  },
  gun_atk_2combo_all: {
    role: 'Quick volley',
    cooldown: 2.4,
    range: 8,
    description: 'Fire a pair of short bursts when there is only time for a few shots.',
  },
  gun_atk_3combo_all: {
    role: 'Delayed burst',
    cooldown: 3.6,
    range: 9,
    description: 'Fire three quick shots, then time the explosive follow-up for the end of an enemy dodge.',
  },
  gun_atk_4comboshoot_a_all: {
    role: 'Focused fire',
    cooldown: 4,
    range: 10,
    description: 'Chain four evenly spaced shots to keep pressure on one target from a safe distance.',
  },
  gun_atk_4comboshoot_b_all: {
    role: 'Heavy volley',
    cooldown: 4.4,
    range: 10,
    description: 'Fire in measured bursts and drop the last shots from above to cover a narrow path.',
  },
  gun_atk_8combo_all: {
    role: 'Sustained barrage',
    cooldown: 6.6,
    range: 12,
    description:
      'Commit to a long barrage during a stagger. The last shot pierces the line behind your target.',
  },
}
/** @type {Wm.IconTable} */
var Qh = {
  gun_skill_a_spinner_all: [
    'ember',
    x(
      'M26 206Q-19 87 126 7Q28 85 51 185ZM247 66Q268 179 143 242Q221 167 247 66Z',
      'M2 183Q11 233 83 234L46 222ZM172 3 214 16 243 48 216 29Z',
    ),
    ['swirl', 124, 129, 1.05, 54],
    ['pistol', 119, 122, 0.76, -21],
    ['ring', 119, 142, 0.94, 28],
    ['star', 188, 68, 0.47],
  ],
  gun_skill_b_all: [
    'blood',
    x(
      'M0 64 129 135 3 105ZM250 64 127 135 254 112ZM47 21 128 115 87 22Z',
      'M0 173 101 140 51 147ZM238 167 157 139 256 146ZM156 52 178 1 173 47Z',
    ),
    ['flame', 128, 118, 1.02],
    ['bore', 128, 148, 0.79],
    ['impact', 127, 146, 0.57],
    ['star', 127, 146, 0.55],
  ],
  gun_skill_c_d_merge: [
    'frost',
    x(
      'M27 86 65 38 116 11 151 11 219 41 244 103 199 67 119 48 72 62Z',
      'M43 69 122 210 68 84ZM210 75 138 211 187 107ZM115 76 129 194 140 82 128 31ZM31 201 107 224 54 192ZM232 199 151 223 194 196Z',
    ),
    ['eclipse', 128, 110, 1.04],
    ['battery', 128, 113, 0.93],
    ['ground', 129, 218, 0.83],
    ['star', 128, 213, 0.6],
  ],
  gun_skill_c_upperatk: [
    'rose',
    x(
      'M0 227 145 25 86 155ZM188 251 196 33 218 162ZM223 243 227 123 241 166Z',
      'M61 243 140 60 136 119ZM157 250 182 103 182 172ZM14 127 94 32 41 125Z',
    ),
    ['rush', 111, 146, 1.15, -73],
    ['hero', 90, 163, 0.7, -39],
    ['pistol', 161, 98, 0.73, -71],
    ['star', 165, 37, 0.52],
  ],
  gun_skill_d_airspinatk_all: [
    'dusk',
    x(
      'M126 4 200 198 126 150 54 198ZM4 93Q34 203 116 241L54 222ZM253 67Q230 201 153 240L212 219Z',
      'M81 46 132 195 88 122ZM178 33 176 115 126 195ZM9 211 113 235 57 219Z',
    ),
    ['plume', 55, 112, 0.83, 172],
    ['plume', 199, 98, 0.85, -154],
    ['slinger', 130, 113, 0.75, 12],
    ['ring', 124, 129, 0.94, -15],
    ['impact', 127, 214, 0.51],
  ],
  gun_skill_e_ex_all: [
    'sky',
    x(
      'M4 233 94 87 49 216ZM57 256 240 102 171 184ZM145 254 221 135 205 198Z',
      'M0 111 195 55 95 102ZM14 145 172 64 56 105ZM161 217 201 115 201 154Z',
    ),
    ['rush', 126, 118, 1.28, -35],
    ['reticle', 162, 97, 0.68],
    ['slug', 90, 177, 0.86, -33],
    ['star', 184, 115, 0.49],
  ],
  gun_skill_f_spiralshot: [
    'plum',
    x(
      'M7 138C15 26 188-44 236 84Q128-19 7 138ZM249 122C209 245 92 252 54 192Q117 294 249 122Z',
      'M10 158Q81 272 173 163Q88 247 10 158ZM78 91Q189 4 222 140Q177 35 78 91Z',
    ),
    ['swirl', 130, 128, 1.13, -22],
    ['slug', 141, 130, 0.85, -49],
    ['ring', 122, 137, 0.58, 42],
  ],
  gun_skill_g_rapid_explosion_all: [
    'ember',
    x(
      'M19 48 107 87 127 187 214 104 154 193 126 249 61 199 99 135Z',
      'M0 84 54 76 2 65ZM90 0 84 46 119 13ZM182 241 204 165 195 251ZM237 156 252 196 252 162Z',
    ),
    ['impact', 58, 70, 0.48, 28],
    ['impact', 202, 136, 0.6, 51],
    ['impact', 100, 177, 0.77, 12],
    ['slug', 143, 94, 0.72, 131],
    ['star', 75, 147, 0.56],
  ],
  gun_skill_h_360d_twistshoot: [
    'sun',
    x(
      'M26 86 0 128 26 175 10 128ZM230 88 256 127 230 172 246 127ZM79 219 130 255 185 217 130 236Z',
      'M104 162 129 39 151 163 130 126ZM0 49 79 82 43 57ZM256 62 175 85 224 60Z',
    ),
    ['halo', 127, 127, 0.97, 32],
    ['pistol', 70, 128, 0.56, -28, -1],
    ['pistol', 179, 118, 0.57, 14],
    ['ring', 128, 162, 0.86, -15],
    ['star', 214, 109, 0.43],
  ],
  gun_skill_i_boosterattack: [
    'sky',
    x(
      'M0 46 252 78 87 85ZM0 117 230 95 0 160ZM0 202 250 122 82 207Z',
      'M0 89 143 100 48 102ZM43 242 222 137 145 217ZM0 187 154 124 102 160Z',
    ),
    ['rush', 137, 116, 1.12, -9],
    ['hero', 91, 145, 0.82, 17],
    ['slug', 174, 96, 0.65, -12],
    ['star', 211, 81, 0.46],
  ],
  gun_skill_j_uppercut_a: [
    'sun',
    x(
      'M48 231Q216 172 223 30Q244 149 101 242ZM26 115 117 11 93 98Z',
      'M113 247Q222 175 238 74Q235 172 157 231ZM17 89 88 34 31 98Z',
    ),
    ['rush', 109, 112, 1.09, -53],
    ['fist', 82, 157, 0.76, 11],
    ['slug', 171, 82, 0.64, -57],
    ['star', 193, 42, 0.39],
  ],
  gun_skill_k_uppercut_b: [
    'blood',
    x(
      'M25 214 67 44 117 125 145 14 178 104 235 73 202 196 168 232Z',
      'M0 206 57 145 44 194ZM255 136 177 220 225 154ZM60 105 3 41 29 99Z',
    ),
    ['impact', 147, 78, 0.85],
    ['flame', 84, 132, 0.82, -11],
    ['fist', 148, 157, 0.87, 22],
    ['star', 171, 84, 0.58],
  ],
  gun_skill_l_jumptwistshot_a_all: [
    'rose',
    x(
      'M14 213Q18 89 238 30Q86 93 14 213ZM231 235Q233 86 18 28Q178 124 231 235Z',
      'M0 251 63 130 39 211ZM254 229 206 121 248 185ZM87 18 146 82 108 17Z',
    ),
    ['wing', 128, 132, 1.05, -11],
    ['pistol', 107, 125, 0.67, -42],
    ['pistol', 157, 167, 0.67, 29, -1],
    ['star', 84, 110, 0.37],
  ],
  gun_skill_l_jumptwistshot_b_all: [
    'sky',
    x(
      'M12 41 54 220 48 17ZM91 25 113 238 138 35ZM200 19 175 224 241 53Z',
      'M11 231 108 215 24 193ZM94 234 221 195 161 230ZM15 88 62 188 52 132Z',
    ),
    ['cloud', 123, 46, 0.97, 8],
    ['slug', 62, 115, 0.57, 107],
    ['slug', 194, 146, 0.57, 106],
    ['slug', 122, 133, 0.78, 106],
    ['ground', 105, 227, 0.72],
  ],
  gun_atk_2combo_all: [
    'ember',
    x(
      'M0 130 212 7 94 109ZM25 256 249 109 173 203Z',
      'M0 101 176 20 85 44ZM4 235 208 106 88 164ZM94 249 230 158 149 229Z',
    ),
    ['rush', 137, 152, 1.08, -25],
    ['slug', 89, 95, 0.76, -32],
    ['slug', 155, 159, 0.87, -32],
    ['star', 214, 121, 0.43],
  ],
  gun_atk_3combo_all: [
    'blood',
    x(
      'M8 62 86 15 238 51 158 74 245 110 169 135 236 185 120 224 25 213 155 150Z',
      'M0 122 90 91 88 103ZM255 19 199 84 231 67ZM253 235 201 152 233 191Z',
    ),
    ['eclipse', 104, 138, 0.84],
    ['slug', 136, 63, 0.67, -9],
    ['slug', 90, 134, 0.72, -9],
    ['slug', 128, 199, 0.77, -9],
    ['impact', 210, 111, 0.42],
  ],
  gun_atk_4comboshoot_a_all: [
    'rose',
    x(
      'M5 6 79 43 42 79ZM251 5 216 82 175 44ZM251 250 169 218 217 174ZM3 250 36 174 80 220Z',
      'M130 0 140 66 117 66ZM0 128 67 111 67 137ZM254 125 191 138 191 115ZM128 255 116 189 142 189Z',
    ),
    ['bore', 125, 125, 0.68, 38],
    ['reticle', 125, 125, 0.96, 38],
    ['star', 123, 123, 0.49],
  ],
  gun_atk_4comboshoot_b_all: [
    'ember',
    x(
      'M11 213 57 12 71 163ZM84 224 166 4 152 143ZM159 230 252 29 225 173Z',
      'M13 18 23 161 37 83ZM96 12 90 123 124 42ZM201 20 151 174 173 75Z',
    ),
    ['flame', 136, 114, 0.98, 141],
    ['slug', 125, 112, 0.98, 125],
    ['ground', 61, 205, 0.88, 14],
    ['star', 71, 190, 0.56],
  ],
  gun_atk_8combo_all: [
    'sun',
    x(
      'M0 157 129 78 253 158 201 139 236 209 128 163 31 212 64 132Z',
      'M0 177 88 130 47 179ZM193 133 254 154 251 191ZM110 10 130 86 143 10ZM17 19 85 86 39 60Z',
    ),
    ['impact', 127, 126, 1.07],
    ['slinger', 128, 148, 0.84, -8],
    ['star', 27, 96, 0.49],
    ['star', 210, 51, 0.49],
  ],
}
var voice2 = {
    pitch: 0.91,
    edge: 'pulse',
    hit: 'hit_hero',
    swing: 'dash',
    shot: 'pulse',
  },
  /** @type {Wm.Camera & Wm.Kit & Wm.Palette} */
qh = {
    tint: [1, 0.119, 0.07],
    accent: [1, 0.73, 0.21],
    source: 'caster',
    turn: -1.95,
    pitch: 0.17,
    distance: 1.55,
    lead: 0.68,
  },
  N2 = Ut(qh, [
    {
      ...P2,
      ...a2,
      clip: 'gun_skill_a_spinner_all',
      label: 'Spinning burst',
      style: 'volley',
      hits: [0.31, 0.47, 0.63, 0.83, 0.98],
    },
    {
      ...T2,
      ...i2,
      clip: 'gun_skill_b_all',
      label: 'Charged blast',
      style: 'nova',
      hits: [1.71],
      charge: 1.47,
    },
    {
      ...I2,
      ...z2,
      clip: 'gun_skill_c_d_merge',
      label: '弹幕风暴',
      style: 'storm',
      hits: [0.22, 0.87, 1.09, 1.28, 1.48, 1.67],
    },
    {
      ...C2,
      ...l2,
      clip: 'gun_skill_c_upperatk',
      label: 'Rising shot',
      style: 'flare',
      hits: [0.258],
    },
    {
      ...A2,
      ...Z2,
      clip: 'gun_skill_d_airspinatk_all',
      label: 'Diving barrage',
      style: 'barrage',
      hits: [0.26, 0.39, 0.52, 0.65, 0.78, 0.91],
    },
    {
      ...R2,
      ...d2,
      clip: 'gun_skill_e_ex_all',
      label: 'Charged barrage',
      style: 'lance',
      hits: [1.56, 1.83, 2.11, 2.36],
      charge: 1.44,
    },
    {
      ...F2,
      ...p2,
      clip: 'gun_skill_f_spiralshot',
      label: 'Spiral shot',
      style: 'flare',
      hits: [0.36, 0.68],
    },
    {
      ...D2,
      ...h2,
      clip: 'gun_skill_g_rapid_explosion_all',
      label: 'Rapid explosions',
      style: 'nova',
      hits: [0.304, 0.694, 1.108, 1.496, 1.9, 2.206],
    },
    {
      ...H2,
      ...u2,
      clip: 'gun_skill_h_360d_twistshoot',
      label: 'Turning volley',
      style: 'volley',
      hits: [0.32, 0.62, 0.92, 1.21, 1.55],
    },
    {
      ...B2,
      ...f2,
      clip: 'gun_skill_i_boosterattack',
      label: 'Boost shot',
      style: 'lance',
      hits: [0.24, 0.62],
    },
    {
      ...G2,
      ...m2,
      clip: 'gun_skill_j_uppercut_a',
      label: 'Uppercut burst',
      style: 'barrage',
      hits: [0.39, 0.59],
    },
    {
      ...U2,
      ..._2,
      clip: 'gun_skill_k_uppercut_b',
      label: 'Uppercut blast',
      reaction: {
        lift: 0.86,
        push: 0.75,
      },
      style: 'nova',
      hits: [0.39],
    },
    {
      ...O2,
      ...g2,
      clip: 'gun_skill_l_jumptwistshot_a_all',
      label: 'Jumping crossfire',
      style: 'flare',
      hits: [0.47, 1.15, 1.63, 2.2],
    },
    {
      ...W2,
      ...w2,
      clip: 'gun_skill_l_jumptwistshot_b_all',
      label: 'Jumping barrage',
      style: 'storm',
      hits: [0.48, 1.18, 1.66, 2.23],
    },
    {
      ...E2,
      ...v2,
      clip: 'gun_atk_2combo_all',
      label: 'Double burst',
      style: 'barrage',
      hits: [0.55, 1.25],
    },
    {
      ...Y2,
      ...y2,
      clip: 'gun_atk_3combo_all',
      label: 'Triple shot',
      style: 'nova',
      hits: [0.317, 0.617, 0.95, 2.05],
    },
    {
      ...K2,
      ...M2,
      clip: 'gun_atk_4comboshoot_a_all',
      label: 'Rapid four',
      style: 'flare',
      hits: [0.717, 1, 1.367, 1.717],
    },
    {
      ...J2,
      ...k2,
      clip: 'gun_atk_4comboshoot_b_all',
      label: 'Heavy four',
      style: 'storm',
      hits: [0.583, 1.067, 1.55],
    },
    {
      ...X2,
      ...V2,
      clip: 'gun_atk_8combo_all',
      label: 'Full barrage',
      style: 'lance',
      hits: [0.35, 0.683, 1.167, 2.317, 2.833, 3.45],
    },
  ])
var jh = {
    details: details2,
    voice: voice2,
    audio: Ia,
    skills: N2.map((t) =>
      c2({
        ...t,
        weapon: 'gunner',
      }),
    ),
  },
  Ph = Ho(jh, 'gun_')
/** @param {number} t */
function Th(t) {
  let fraction = smoothStep01((t - 1.13) / 0.19),
    fraction2 = clamp((t - 1.52) / 0.79)
  return 1.65 * fraction * (1 - fraction2 * fraction2)
}
/** @type {(suffix: string, powers: (number | number[])[], tuning?: Wm.Tuning) => Wm.Technique} */
function Mg(t, o, s) {
  let e = Ph(t, o.flat(), {
      ...s,
      poseHeight: Th,
    }),
    { rounds, hitStops } = /** @type {Wm.Motion & {rounds:Wm.Round[],hitStops:number[]}} */ (e.skill)
  for (let [c, action] of e.hits.entries())
    ((action.hand = rounds[c].hand === 'shield' ? 'left' : 'right'),
      (action.overhead = rounds[c].kind === 'drop'),
      (action.hitStop = c === rounds.length - 1 ? hitStops[c] : 0))
  return e
}

export { jh, Ph, Mg, Qh }
