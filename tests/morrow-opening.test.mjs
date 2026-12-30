import assert from 'node:assert/strict'
import test from 'node:test'
import { gameModule } from './game-module.mjs'

// These helpers are private to the production chunks and have no standalone entry.
if (!process.env.DUSKWARD_BASELINE && !process.env.DUSKWARD_DIST) {
  const { rh: createDirector } = await gameModule('bosses/morrow/journey.js')
  const { easeTraversalRange } = await gameModule('bosses/morrow/traversal-math.js')

  test('莫罗开场镜头交还控制权前后，阴影与遮幅保留原数值', () => {
    for (const released of [false, true]) {
      const director = createDirector({speech: false, levels: {music: 0, voices: 0}, voices: new Set()}, false)
      director.reset(true)
      const route = {
        tier: 'nightmare', beat: 'arrival', active: true, clock: 0, t: 0, deaths: 0,
        player: {x: 0, z: 11.6, dashing: false},
        step() {},
      }
      director.step(route, 0, {}, 0, true, false)
      // Sample during the shadow fade. Both quantities must be nonzero before release.
      route.clock = 13.3
      route.player.dashing = released
      const frame = director.step(route, 0, {}, 13300, true, false)
      const before = easeTraversalRange(frame.progress, 0.763, 0.823) *
        (1 - easeTraversalRange(frame.progress, 0.881, 0.936))
      assert.ok(before > 0 && frame.fade > 0)
      assert.equal(frame.release, released)
      assert.equal(frame.cut, released)
      assert.equal(frame.shadow, before * (1 - released))
      assert.equal(frame.matte, 0.77 * (1 - released) * frame.fade)
    }
  })
}
