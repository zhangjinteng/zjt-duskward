// 对外角色资源库及装备入口。
/** @import * as ContractsTypes from './wardrobe/contracts.ts' */
/** @import * as THREE from 'three' */
import { g as jn } from '../animation/motion-rig.js'
import { a as he, b as je } from '../animation/skeleton.js'
import { i as Un } from '../animation/moves.js'
import { d as Bn } from '../animation/locomotion.js'
import '../skills/techniques.js'
import '../config/outfits.js'
import '../core/next-frame.ts'
import '../skills/hammer.js'
import '../skills/attack-preview.js'
import '../effects/brush-strokes.js'
import '../vendor/three-webgl.js'
import '../combat/unit.js'
import '../animation/idle.ts'
import { readJson, readBinary } from '../core/assets.ts'
import '../config/rules.js'
import { loadWardrobePresets, Ys, de } from './wardrobe/materials.js'
import './wardrobe/cloth.js'
import { ye } from './wardrobe/clips.js'
import { ro, lo, wo } from './wardrobe/retarget.js'
import { xo, bo } from './wardrobe/armor.js'
import { Mo } from './wardrobe/ornaments.js'
import './wardrobe/tints.js'
import './wardrobe/palettes.js'
import { Eo, Oo } from './wardrobe/outfit.js'
import { Qo } from './wardrobe/accessories.js'

var Ho = class extends jn {
  model = Qo
  createMotion = Oo
  /** @type {Promise<[import('../animation/library.ts').Index, ArrayBuffer]> | undefined} */
  #t
  /** @type {Promise<void> | undefined} */
  #e
  /** @type {Promise<void> | undefined} */
  #n
  /** @param {readonly ContractsTypes.Weapon[]} [o] @param {ContractsTypes.TextureCache} [sources] */
  constructor(o, sources) {
    ;(super(o), (this.sources = sources))
  }
  /** @returns {[Promise<import('../animation/library.ts').Index>, Promise<ArrayBuffer>]} */
  #o() {
    let standalone = this.standalone
    return [
      /** @type {Promise<import('../animation/library.ts').Index>} */ (readJson('cast/index')).then(
        (r) => (
          standalone &&
            (r.hero.clips = {
              ...r.hero.handClips,
            }),
          r
        ),
      ),
      readBinary(standalone ? 'cast/hands.poses' : 'cast/hero.poses'),
    ]
  }
  /** @returns {InstanceType<typeof Ho>} */
  preloadCombat() {
    if (this.#t) return this
    let [o, r] = this.#o()
    this.#t = Promise.all([o, r])
    let a = o.then((t) => this.attach(t.hero))
    return (
      (this.#e = a.then(() => this.readTechniques())),
      (this.#n = a.then(() => this.#r())),
      Promise.all([this.#t, this.#e, this.#n]).catch(() => {}),
      this
    )
  }
  loadHero() {
    return this.#t ?? Promise.all(this.#o())
  }
  loadTechniques() {
    return this.#e ?? this.readTechniques()
  }
  load() {
    return this.#n ?? this.#r()
  }
  readTechniques() {
    return super.loadTechniques()
  }
  #r() {
    return super.load(
      Un(Bn.weapons, {
        paired: this.paired,
      }),
    )
  }
}
/** @overload @param {THREE.Object3D} n @param {ContractsTypes.Weapon} o @param {true} [r] @returns {ContractsTypes.OutfitParts} */
/** @overload @param {THREE.Object3D} n @param {ContractsTypes.Weapon} o @param {false} r @returns {{ update: undefined; dispose(): void }} */
function attachOutfit(/** @type {THREE.Object3D} */ n, /** @type {ContractsTypes.Weapon} */ o, r = !0) {
  let a = he[o]
  bo(n, a)
  let t = xo(n, o, a),
    e = Mo(n, o, a),
    c = r ? Eo(n, o, a) : null,
    i = wo(n, o)
  return {
    update: c?.update,
    dispose() {
      ;(i?.dispose(), c?.dispose(), e.dispose(), t.dispose())
    },
  }
}
async function mi(/** @type {ContractsTypes.Weapon} */ weapon, /** @type {ReturnType<typeof Ys> | undefined} */ o, /** @type {THREE.WebGLRenderer} */ r) {
  let a = await (o?.cast.presets() ?? loadWardrobePresets()),
    t = je(weapon, a),
    e = await ye(t, de(r, o?.outfit, t.textureAliases))
  try {
    let c = attachOutfit(e.root, weapon, !1)
    return {
      weapon,
      root: e.root,
      dispose() {
        ;(c.dispose(), e.dispose())
      },
    }
  } catch (c) {
    throw (e.dispose(), c)
  }
}
/** @param {AbortSignal} [r] */
function di(/** @type {ContractsTypes.Weapon} */ n, /** @type {ReturnType<typeof Ys> | undefined} */ o, r) {
  return async (/** @type {import('../../types/index.ts').BackendRenderer} */ a) => {
    let t = await (o?.cast.presets() ?? loadWardrobePresets())
    return (r?.throwIfAborted(), lo(je(n, t), a, (/** @type {THREE.Object3D} */ e) => attachOutfit(e, n), o?.outfit, r))
  }
}
export { Ys as a, ro as b, Ho as c, mi as d, di as e }
