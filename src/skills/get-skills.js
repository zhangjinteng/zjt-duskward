// 仅在省略武器时使用默认值。显式传入未注册的武器会抛错，便于及早定位配置问题。
import { weaponRegistry, defaultWeapon } from '../config/rules.js'
/**
 * @param {import('../../types/index.ts').Weapon} [e]
 * @returns {readonly import('../../types/index.ts').BookSkill[]}
 */
function skillsFor(e = /** @type {import("../../types/index.ts").Weapon} */ (defaultWeapon)) {
  let r = weaponRegistry.get(e)
  if (!r) throw new RangeError('Unknown weapon')
  return r.skills
}
export { skillsFor }
