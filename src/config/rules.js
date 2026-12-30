// 难度规则决定格挡窗口、能量和硬直，武器表提供技能与衔接配置。改动时间参数后同步检查提示和战斗判定。
var hard = Object.freeze({
    tier: 'hard',
    parryWindow: 0.23,
    jumpCancel: !0,
    energyPerFill: 520,
    startEnergy: 0,
    breakStun: 0.87,
    ultimateStun: 0.42,
    strainWhileStunned: !1,
  }),
  difficultyRules = Object.freeze({
    easy: Object.freeze({
      tier: 'easy',
      parryWindow: 0.46,
      energyPerFill: 348,
      startEnergy: 1,
      breakStun: 1.03,
      ultimateStun: 2.57,
    }),
    hard,
    nightmare: Object.freeze({
      ...hard,
      tier: 'nightmare',
    }),
  })
var tempest = Object.freeze({
    id: 'tempest',
    name: '升腾风暴',
    role: '空中连招',
    weapon: 'gunner',
    reserve: !0,
    slot: 'lastLight',
    unbuffered: !0,
    icon: 'rising-tempest',
    cooldown: 3.6,
    opens: 0.12,
    closes: 0.74,
    apex: 0.55,
    description: '以一记先手射击起势，在空中再按可旋身向下连射六发。',
    links: Object.freeze({
      nodachi: {
        id: 'sky',
        text: '在空中切换至「天坠」，以俯冲终结。',
      },
    }),
  }),
  drawcut = Object.freeze({
    id: 'drawcut',
    name: '疾拔',
    role: '收势连招',
    weapon: 'nodachi',
    reserve: !0,
    slot: 'lastLight',
    unbuffered: !0,
    icon: 'drawcut',
    cooldown: 3.2,
    opens: 0.13,
    closes: 0.57,
    description: '以疾速拔刀拉近距离，再按施以重劈。',
    links: Object.freeze({
      gunner: {
        id: 'tempest',
        text: '首击命中后切换至「升腾风暴」，将战斗带向空中。',
      },
    }),
  }),
  sweep = Object.freeze({
    id: 'sweep',
    name: '满月',
    role: '蓄力横扫',
    weapon: 'nodachi',
    reserve: !0,
    slot: 'undertow',
    unbuffered: !0,
    icon: 'sweep',
    cooldown: 4.8,
    perfectStart: 0.77,
    perfectEnd: 1.02,
    limit: 1.42,
    description: '轻按短距横扫，长按扩大范围。在金色时机松开可破更多架势，闪避可取消。',
  }),
  starfall = Object.freeze({
    id: 'starfall',
    name: '星陨',
    role: '蓄力爆发',
    weapon: 'gunner',
    reserve: !0,
    slot: 'undertow',
    unbuffered: !0,
    icon: 'starfall',
    cooldown: 4.5,
    perfectStart: 0.8,
    perfectEnd: 1.05,
    limit: 1.4,
    description:
      'Tap for a quick shot or hold to build power. Release in the gold window to break more of the Warden\u2019s stance. Evade to cancel.',
  })
/**
 * @param {number} e
 * @param {{ perfectStart: number, perfectEnd: number }} [t]
 */
function chargeRating(e, t = starfall) {
  return e < t.perfectStart - 1e-8 ? '迅捷' : e <= t.perfectEnd + 1e-8 ? '完美' : '蓄力'
}
var crossfire = Object.freeze({
    id: 'arc',
    name: '交叉火力',
    role: '分支连招',
    weapon: 'gun-sword',
    reserve: !0,
    icon: 'crossfire',
    cooldown: 3.2,
    taps: 3,
    description: '突进斩击，再按射击，第三次滑步贴身重射；最后一段后拉方向可边退边射。两种收招都无法免伤。',
  }),
  W = Object.freeze({
    id: 'sky',
    name: '天顶',
    role: '空中连招',
    weapon: 'gun-sword',
    reserve: !0,
    icon: 'zenith',
    cooldown: 4.4,
    opens: 0.12,
    closes: 0.68,
    apex: 0.55,
    description: '斩击升空，再按于空中射击。',
    pairedDescription: '斩击升空，再按于空中射击或命中后切换武器；空中连招时切入「天顶」可后撤射击。',
  }),
  lastLight = Object.freeze({
    id: 'lastLight',
    name: '余晖',
    role: '蓄力射击',
    weapon: 'gun-sword',
    reserve: !0,
    icon: 'last-light',
    cooldown: 4.2,
    tap: 0.2,
    perfectStart: 0.72,
    perfectEnd: 0.96,
    limit: 1.25,
    description: '轻按速射，长按蓄势；金色时机松开可造成最高架势伤害。蓄力射击会击退自身。',
  }),
  undertow = Object.freeze({
    id: 'undertow',
    name: '暗涌',
    role: '推进横扫',
    weapon: 'gun-sword',
    reserve: !0,
    icon: 'undertow',
    cooldown: 5.2,
    rotation: 0.4,
    limit: 1.2,
    speed: 6.5,
    range: 7.4,
    description: '向首领突进，每次旋身向前斩出月牙剑气。最多长按三圈，松开即收招近斩。',
  }),
  parry = /** @type {Readonly<import('../../types/index.ts').SkillTiming>} */ (Object.freeze(Object.fromEntries(Object.entries(difficultyRules).map(([e, t]) => [e, t.parryWindow])))),
  g = {
    attack: {
      reserve: !0,
    },
    arc: {
      reserve: !0,
    },
    sky: {
      reserve: !0,
    },
    guard: {
      reserve: !0,
      shared: !0,
      parry,
    },
    dash: {
      shared: !0,
    },
    roll: {
      shared: !0,
    },
    ult: {
      reserve: !0,
      shared: !0,
    },
  }
/**
 * @param {Record<keyof typeof g, Omit<import('../../types/index.ts').BookSkill, 'id'>>} e
 * @param {import('../../types/index.ts').BookSkill} t
 * @param {import('../../types/index.ts').BookSkill} r
 * @returns {readonly import('../../types/index.ts').BookSkill[]}
 */
function b(e, t, r) {
  return Object.freeze(
    /** @type {(keyof typeof g)[]} */ (Object.keys(g))
      .map(/** @returns {import('../../types/index.ts').BookSkill} */ (o) => {
        let a = e[o]
        if (!a) throw new Error('缺少技能 ' + o)
        return (
          a.protection && Object.freeze(a.protection),
          Object.freeze({
            id: o,
            ...g[o],
            ...a,
          })
        )
      })
      .concat(t, r),
  )
}
var nodachiSkills = b(
    {
      attack: {
        name: '斩击',
        role: '普通攻击',
        cooldown: 0,
        description: '地面或空中连续四斩，贴近目标才能打出力重收招。',
      },
      arc: {
        name: '余烬弧',
        role: '近战爆发',
        cooldown: 3.8,
        description: '踏前两连斩，利用挥剑后的短暂破绽打满两段。',
      },
      sky: {
        name: '天坠',
        role: '空中砸击',
        cooldown: 6,
        protection: {
          easy: 0.98,
          hard: 0.46,
        },
        description: '上挑后猛砸落地，把握升空躲避攻击、落地惩罚硬直。',
      },
      guard: {
        name: '反击',
        role: '格挡反击',
        cooldown: 2.6,
        description: '在受击瞬间格挡，令首领踉跄并反击。',
      },
      dash: {
        name: '冲刺',
        role: '突进',
        cooldown: 0.74,
        protection: {
          easy: 0.28,
          hard: 0.16,
        },
        description: '突进斩击，可转向脱离危险，或松开方向直冲首领。',
      },
      roll: {
        name: '闪避',
        role: '闪躲',
        cooldown: 1.05,
        protection: {
          easy: 0.43,
          hard: 0.28,
        },
        description: '翻滚穿过来袭攻击，用方向键控制翻滚方向，松开则向后翻滚。',
      },
      ult: {
        name: '余烬三重',
        role: '终结技',
        cooldown: 0,
        description: '唤出两道残影连续斩击并俯冲砸落，可打断危险吟唱。',
      },
    },
    drawcut,
    sweep,
  ),
  gunnerSkills = b(
    {
      attack: {
        name: '双脉冲',
        role: '普通攻击',
        cooldown: 0,
        description: '移动中交替射击，贴近首领可打满伤害，第四发威力更强。',
      },
      arc: {
        name: '幽影弹幕',
        role: '远程爆发',
        cooldown: 4.1,
        description: '移动中连射七发。',
        combo: {
          id: 'sky',
          text: '接续「空雨」可在空中持续射击。',
        },
      },
      sky: {
        name: '空雨',
        role: '空中爆发',
        cooldown: 6.4,
        protection: {
          easy: 0.76,
          hard: 0.32,
        },
        description: '侧跃并发射六发，注意转向避开危险。',
        combo: {
          id: 'arc',
          text: '落地前可衔接「幽影弹幕」。',
        },
      },
      guard: {
        name: '幻影诱饵',
        role: '格挡反击',
        cooldown: 3.2,
        description: '命中前一瞬弹反令首领踉跄，随后侧步与残影一同射击。',
      },
      dash: {
        name: '流影滑步',
        role: '换位',
        cooldown: 0.82,
        protection: {
          easy: 0.25,
          hard: 0.15,
        },
        description: '朝指定方向快速滑步；贴近可恢复完整射击伤害，也可脱离标记区域。',
      },
      roll: {
        name: '越袭',
        role: '闪躲',
        cooldown: 1.12,
        protection: {
          easy: 0.4,
          hard: 0.26,
        },
        description: '俯冲穿过攻击，俯冲中接「双脉冲」可速射两发。',
      },
      ult: {
        name: '弹幕风暴',
        role: '终结技',
        cooldown: 0,
        description:
          '跃起打断吟唱，每发子弹都会召来首领上方环阵的额外两发。接续「弹幕风暴」可打出更强终结爆发。',
      },
    },
    tempest,
    starfall,
  ),
  [E, , , T, P, A, D] = nodachiSkills,
  J = {
    ...E,
    description: '长按打出两记快斩、一记后撤射击，再旋身突进贴身。',
  },
  L = {
    ...T,
    name: '逆转',
    icon: 'reversal',
    perfect: parry.hard,
    description: '弹反挥击后以重斩反击；挥击落下时后拉方向则改为射击后撤。极限弹反伤害更高。',
  },
  B = {
    ...P,
    description: '向首领冲刺，或转向从挥击侧滑过。',
  },
  M = {
    ...D,
    name: '暮色终曲',
    icon: 'eventide',
    description: '打断首领，交织空中斩击与射击，最终俯冲突袭。',
  },
  skills = Object.freeze([J, crossfire, W, L, B, A, M, lastLight, undertow].map(/** @type {<T>(value: T) => Readonly<T>} */ (Object.freeze))),
  /** @type {readonly string[]} */
  reserveSkills = Object.freeze([
    ...new Set([...nodachiSkills, ...gunnerSkills, ...skills].filter((e) => e.reserve).map((e) => e.id)),
  ]),
  fusionFinisher = Object.freeze({
    name: '蚀日安魂曲',
    role: '双武器终结技',
    maxMarks: 3,
    markDuration: 4,
    description: '以双武器打断首领，交替连击累积印记，强化终结一击。',
  })
var i = Object.freeze({
    twinHands: !1,
    bladeShine: !1,
    offhand: !1,
    shield: !0,
    bolts: !1,
    dense: !1,
    docks: !0,
    gripBlend: !1,
    cold: !1,
    warm: !1,
    shade: 0,
    crest: 2.02,
    scores: Object.freeze([]),
  }),
  scores = Object.freeze(['*']),
  /** @type {(asset: string) => string} */
  k = (e) => '/assets/' + e + '.webp',
  s = {
    blade: k('skills'),
    pistols: k('gunner'),
  },
  S = [
    {
      id: 'nodachi',
      name: '幻影刀',
      link: 'mirage',
      partner: 'gunner',
      skills: nodachiSkills,
      theme: null,
      deferred: !1,
      ranged: !1,
      sheet: s.blade,
      look: Object.freeze({
        ...i,
        bladeShine: !1,
        warm: !0,
        crest: 2.9,
      }),
      lobby: Object.freeze({
        secondJump: 9.2,
      }),
      secondJump: '空中再按可向前斩击。',
    },
    {
      id: 'gunner',
      name: '双枪',
      link: 'gunner',
      partner: 'nodachi',
      skills: gunnerSkills,
      theme: 'gunner',
      deferred: !1,
      ranged: !0,
      sheet: s.pistols,
      lobby: Object.freeze({
        secondJump: 7.9,
      }),
      look: Object.freeze({
        ...i,
        twinHands: !0,
        shield: !1,
        bolts: !0,
        dense: !0,
        cold: !0,
        shade: 2,
        scores,
      }),
      secondJump: '空中再按可向侧方翻滚。',
    },
    {
      id: 'gun-sword',
      name: '枪与剑',
      link: 'gun-sword',
      partner: 'nodachi',
      skills,
      theme: 'hybrid',
      deferred: !0,
      ranged: !1,
      sheet: s.blade,
      lobby: null,
      look: Object.freeze({
        ...i,
        bladeShine: !0,
        offhand: !0,
        dense: !0,
        docks: !1,
        gripBlend: !0,
        scores: Object.freeze(['link']),
      }),
      secondJump: '空中再按可越向首领。',
    },
  ],
  /** @typedef {Readonly<{ [K in keyof typeof i]: K extends 'scores' ? readonly string[] : typeof i[K] extends boolean ? boolean : number } & { handGrips?: boolean; poseGrip?: boolean }>} WeaponLook */
  /** @typedef {Readonly<Omit<(typeof S)[number], 'skills'|'look'> & {skills:(typeof S)[number]['skills']|readonly import('../../types/index.ts').BookSkill[]; look:WeaponLook; score?: (output: import('../../types/index.ts').CueOutput, event: import('../../types/index.ts').MixEvent) => boolean | void; effects?: typeof import('../skills/projectiles.js').a}>} WeaponDisplay */
  /** @type {Map<string | null | undefined, WeaponDisplay>} */
  weaponRegistry = new Map(S.map((e) => [e.id, Object.freeze(e)])),
  defaultWeapon = S[0].id,
  /** @type {(e?: import('../../types/index.ts').Weapon | null) => boolean} */
  isDeferredWeapon = (e) => !!weaponRegistry.get(e)?.deferred,
  weaponLook = /** @param {import('../../types/index.ts').Weapon | 'sword' | null} [e] @returns {WeaponLook} */ (e) => weaponRegistry.get(e)?.look ?? i,
  supportsScore = /** @param {import('../../types/index.ts').Weapon} e @param {string} t */ (e, t) => weaponLook(e).scores.some((score) => score === '*' || score === t)
var y = /** @param {import('../../types/index.ts').Weapon} e */ (e) => /** @type {Readonly<(typeof S)[number]>} */ (weaponRegistry.get(e)).name,
  /** @type {(a: import('../../types/index.ts').Weapon, b: import('../../types/index.ts').Weapon) => string} */
  d = (e, t) => [e, t].sort().join('+'),
  /** @type {(name: string, accent: import('../../types/index.ts').Weapon, description: string) => import('../../types/index.ts').Finisher} */
  v = (e, accent, description) =>
    Object.freeze({
      ...fusionFinisher,
      name: e,
      description,
      accent,
      emblem: 'eventide',
      sheet: /** @type {Readonly<(typeof S)[number]>} */ (weaponRegistry.get(accent)).sheet,
    }),
  map = new Map([
    [
      d('gunner', 'nodachi'),
      {
        className: '幽魂',
        finisher: Object.freeze({
          ...fusionFinisher,
          sheet: s.blade,
        }),
      },
    ],
    [
      d('gun-sword', 'nodachi'),
      {
        className: null,
        finisher: v(
          '夜幕',
          'nodachi',
          `Interrupt the Warden with aerial cuts and shots. Draw ${y('nodachi')} at the apex and plunge into a heavy slam. Cinder Marks strengthen the impact.`,
        ),
      },
    ],
    [
      d('gun-sword', 'gunner'),
      {
        className: null,
        finisher: v(
          '星雨',
          'gunner',
          `Interrupt the Warden and rise through a flurry of cuts and shots. Switch to ${y('gunner')} for a six-shot volley and land at range. Cinder Marks strengthen the final burst.`,
        ),
      },
    ],
  ]),
  /** @type {(e: import('../../types/index.ts').Weapon, t?: import('../../types/index.ts').Weapon | null) => { className: string | null, finisher: import('../../types/index.ts').Finisher } | null} */
  X = (e, t) => (t && map.get(d(e, t))) || null
export {
  difficultyRules,
  tempest,
  drawcut,
  sweep,
  starfall,
  chargeRating,
  crossfire,
  W as h,
  lastLight,
  undertow,
  parry as k,
  nodachiSkills,
  gunnerSkills,
  skills as n,
  reserveSkills,
  fusionFinisher,
  weaponRegistry,
  defaultWeapon,
  isDeferredWeapon,
  weaponLook,
  supportsScore,
  X as v,
}
