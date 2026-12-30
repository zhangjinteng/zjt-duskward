import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import test from 'node:test'
import { gameModule } from './game-module.mjs'

// These digests are from the production release 61068b4. The earlier 53935be
// predates the lion skill ID correction and cannot run this three-boss fixture.
const reference = {
  warden: 'c7275ac004c7b8ec4082836cf06ce4a4d0fb127a99bd69b68195af138a7ad844',
  lion: 'af9fd40a835f05531c40f4c3e4708a7a9cc60b14124e9923fc878f44da3f0bb8',
  morrow: '91fe68d70f03a37440ddc17c28d287bd41a4dd1df5792c88623e92b74b6d3964',
}
const commands = new Map([[60, 'arc'], [180, 'guard'], [280, 'sky'], [350, 'dash'], [550, 'guard'], [690, 'roll']])
const state = unit => [
  unit.id, unit.x, unit.y, unit.z, unit.yaw, unit.clip, unit.time, unit.loop, unit.dashing, unit.trail,
  unit.health, unit.energy, unit.poise, unit.immune, unit.hitstop, unit.stun, unit.action?.id, unit.action?.next,
]

if (!process.env.DUSKWARD_BASELINE) {
  const { registerSoloClasses } = await gameModule('characters/solo.js')
  const { c: Library } = await gameModule('characters/wardrobe.js')
  registerSoloClasses()
  for (const id of Object.keys(reference)) {
    test(id + ' 每步位置、朝向、动作、命中和受击反馈与线上基线相同', async t => {
      if (Object.getOwnPropertyDescriptor(globalThis, 'localStorage')?.get)
        t.mock.getter(globalThis, 'localStorage', () => undefined)
      const { createEncounter } = await gameModule('bosses/' + id + '.js')
      t.mock.method(Math, 'random', () => 927 / 2 ** 32)
      t.mock.method(Library.prototype, 'preloadCombat', function () { return this })
      t.mock.method(Library.prototype, 'loadTechniques', async () => {})
      t.mock.method(Library.prototype, 'load', async () => {})
      globalThis.matchMedia = () => ({ matches: false })
      t.after(() => { delete globalThis.matchMedia })
      const view = (_, { graphics }) => {
        if (graphics) graphics.connect = () => {}
        return {
          reset() {}, prepare() {}, render() {}, redraw() {}, applyTier() {}, sync() {},
          fx: { reset() {}, burst() {} }, lion: { reset() {}, spend() {} },
        }
      }
      const scene = await createEncounter(null, {
        tier: 'easy', loadout: { sets: ['nodachi'], opener: 'nodachi' },
      }, new URLSearchParams(), null, null, view)
      t.after(() => scene.dispose?.())
      if (id !== 'morrow') scene.reset()
      const { battle } = scene
      const { combat } = battle
      const hz = id === 'lion' ? 120 : 60
      assert.equal(combat.tick, 1 / hz)
      const digest = createHash('sha256')
      for (let tick = 1; tick <= hz * 13; tick++) {
        const frame = tick * 60 / hz
        const action = tick === 1 ? 'dash' : commands.get(frame)
        const keys = { x: 0, z: frame < 50 ? -1 : 0, attack: frame >= 40, skills: action ? [{ action }] : [] }
        if (id === 'morrow') battle.step(combat.tick, keys)
        else scene.step(combat.tick, keys)
        const events = combat.events.map(e => [e.kind, e.unit, e.x, e.y, e.z, e.damage, e.skill])
        digest.update(JSON.stringify([
          tick, combat.state.clock, state(combat.unit('p1')), state(combat.unit(id)),
          state(battle.hero), state(battle.boss), events,
        ]))
      }
      assert.equal(digest.digest('hex'), reference[id])
    })
  }
}
