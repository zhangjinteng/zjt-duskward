// 从首领、难度和武器列表校验入口选择。遇到无效标识时按注册顺序回退到可用选项。
/**
 * @param {string} id
 * @param {string} title
 * @param {string} epithet
 * @param {string} quote
 * @param {string} copy
 * @param {import('../../types/index.ts').BossEntry} [encounter]
 * @returns {import('../../types/index.ts').BossCard}
 */
function defineBoss(id, title, epithet, quote, copy, encounter) {
  return { id, title, epithet, name: title + ', ' + epithet, quote, copy, ...encounter }
}

// Entries without a load function are visible in the gallery but cannot start a fight.
const bosses = [
  defineBoss(
    'warden',
    '奥尔斯',
    '铸钟者',
    '他为熔炉夺走的每一个灵魂铸了一口钟，而你的那一口仍在冷却。',
    '引他脚下喷发，待铁甲崩裂便贴近猛攻。到第三次钟响时，曾庇护你的地面也将化作火海。',
    {
      threats: ['锤落', '地裂', '喷发', '冲击波', '火山口', '逆火'],
      surface: 'plate',
      phases: 3,
      load: () => import('../bosses/warden.js'),
    },
  ),
  defineBoss(
    'lion',
    '奥瑞尔',
    '窃日者',
    '最后一缕日出悬在他的双角之间。',
    '每一次强力攻击都会烧去他一缕金鬃。趁他咬空时贴近，待最后一缕金发坠落，便直击被窃的太阳。',
    {
      threats: ['金爪', '扑击', '尾镰', '日晷', '全食'],
      surface: 'hide',
      phases: 2,
      load: () => import('../bosses/lion.js'),
    },
  ),
  defineBoss(
    'morrow',
    '莫罗',
    '镜中骑士',
    '他曾与你交手过，记得你教给他的每一个招式。',
    '每当你重复同一套连招，骑士便学会新的反制。打破节奏，才能击碎他的防御。',
    {
      threats: ['镜影复刻', '预判', '虚影反射', '交锋之刃', '碎裂未来', '镜影处决', '完美反射'],
      surface: 'glass',
      phases: 3,
      load: () => import('../bosses/morrow.js'),
    },
  ),
  defineBoss(
    'vesper',
    '维斯珀',
    '空壳唱诗班',
    '瓷面具后有一千个声音在歌唱，其中一个属于你。',
    '她的唱诗班会慢一拍重复你的上一次攻击。将回声引回唱出它的面具。',
  ),
  defineBoss(
    'nhal',
    '纳尔',
    '沉没之王',
    '灯塔在一个世纪前熄灭，却有某样东西仍携带着它的光。',
    '每一次潮涌都令另一座塔沉没。穿过水雾追随提灯，在巨颚合拢前跃起。',
  ),
  defineBoss(
    'mara',
    '玛拉',
    '红衣圣徒',
    '她跪过的地方长出了花园，天亮时已吞没整座城。',
    '每一道伤口都会种下一株玫瑰。趁花园最后的出路尚未封闭，引她穿过荆棘。',
  ),
  defineBoss(
    'khar',
    '卡尔',
    '行走的堡垒',
    '王都的百姓在它迈出最初百里时仍在沉睡。',
    '趁城市尚未升起，攀上它倒下的手臂。下一次落脚时，每条街道都会变成悬崖。',
  ),
  defineBoss(
    'twins',
    '象牙与墨',
    '同源双子',
    '两副身躯，一次心跳，之间绷着一根金线。',
    'Each twin takes the other\u2019s wounds. Cross the thread at the instant they trade places to sever their bond.',
  ),
  defineBoss(
    'sileth',
    '西莱斯',
    '终末之冬',
    '他每一根鹿角上，都挂着一盏属于未曾到来之春的灯。',
    '躲进他冠下温暖的池光中。每一次冲锋都会熄灭一盏灯。',
  ),
  defineBoss(
    'eidra',
    '艾德拉',
    '噬星者',
    '星辰逐颗熄灭，随后黑暗开始呼吸。',
    '她每吞下一颗星，竞技场便崩落一块。夺回一颗，带着它的光冲入她的巨颚。',
  ),
]

const difficulties = {
  easy: '普通',
  hard: '困难',
  nightmare: '梦魇',
}

const weapons = {
  nodachi: '幻影刀',
  'sword-shield': '剑与盾',
  bow: '弓',
  'dual-swords': '双剑',
  gunner: '双枪',
  'gun-sword': '枪与剑',
  fists: '拳套',
  scythe: '镰刀',
  staff: '法杖',
  greatsword: '大剑',
  spear: '长枪',
  hammer: '战锤',
}

/** @param {number} value */
const padTime = (value) => String(value).padStart(2, '0')

/** @param {number} [seconds] */
function formatTime(seconds) {
  if (!/** @type {(v: number | undefined) => v is number} */ (Number.isFinite)(seconds) || seconds < 0) return '—'
  const hundredths = Math.floor(seconds * 100 + 1e-8)
  return (
    padTime(Math.floor(hundredths / 6000)) +
    ':' +
    padTime(Math.floor(hundredths / 100) % 60) +
    '.' +
    padTime(hundredths % 100)
  )
}

/**
 * @param {Pick<URLSearchParams, "get">} query
 * @param {import('../../types/index.ts').SelectionParams | null} [saved]
 * @returns {import('../../types/index.ts').Selection}
 */
function resolveSelection(query, saved = {}) {
  /**
   * @template {object} T
   * @param {T} choices
   * @param {...import('../../types/index.ts').SavedLoadout['opener']} values
   * @returns {keyof T & string}
   */
  const firstValid = (choices, ...values) =>
    /** @type {keyof T & string} */ (values.find((value) => Object.hasOwn(choices, /** @type {PropertyKey} */ (value))) ?? Object.keys(choices)[0])
  const boss = [query.get('boss'), saved?.boss]
    .map((id) => bosses.find((entry) => entry.id === id && entry.load))
    .find(Boolean)
  return {
    boss: /** @type {import('../../types/index.ts').Selection['boss']} */ (boss ?? bosses[0]),
    tier: firstValid(difficulties, query.get('mode'), saved?.tier),
    weapon: firstValid(weapons, query.get('weapon'), saved?.loadout?.opener, saved?.weapon),
  }
}
export {
  bosses,
  bosses as a,
  difficulties,
  difficulties as b,
  weapons,
  weapons as c,
  padTime,
  padTime as d,
  formatTime,
  formatTime as e,
  resolveSelection,
  resolveSelection as f,
}
