import { weaponRegistry, defaultWeapon } from '../config/rules.js'
function skillsFor(e = defaultWeapon) {
  let r = weaponRegistry.get(e)
  if (!r) throw new RangeError('Unknown weapon')
  return r.skills
}
export { skillsFor }
