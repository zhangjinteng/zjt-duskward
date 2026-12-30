// 对外集中提供技能配置、换位和方案解析。具体槽位规则由 configure 模块维护，供编辑器与战斗共用。
import {
  slots,
  defaultOrder,
  choicesFor,
  hasClassic,
  finisherNames,
  resolveBuild,
  swapSkill,
  skillPlan,
  configureSkills,
} from './configure.js'
import '../combat/combos.js'
import '../animation/locomotion.js'
import './projectiles.js'
import './techniques.js'
import '../config/paired-combos.js'
import '../combat/moves.js'
import '../combat/actions.ts'
import '../input/keyboard.js'
import '../effects/skills.js'
import './weapon-motions.js'
import './attack-preview.js'
import '../effects/brush-strokes.js'
import '../vendor/three-webgl.js'
import '../combat/unit.js'
import './labels.js'
import '../animation/idle.ts'
import '../core/assets.ts'
import '../combat/mobility.ts'
import '../config/rules.js'
import '../core/exports.ts'
export {
  choicesFor,
  configureSkills,
  defaultOrder,
  finisherNames,
  hasClassic,
  resolveBuild,
  skillPlan,
  slots,
  swapSkill,
}
