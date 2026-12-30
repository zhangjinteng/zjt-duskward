// 阶段、招式预警和破防提示，显示计时使用秒。
/** @import * as DuelTypes from './duel.ts' */
import { c as yl } from '../../skills/fusion.js'
import { bosses } from '../../config/roster.js'
import { Fc as K } from '../../vendor/three-webgl.js'
import { distanceXZ } from '../../combat/unit.js'
import { airVariant } from '../../skills/labels.js'
import { Gi } from './arrival-effects.js'

var jg = bosses.find((bosse) => bosse.id === 'morrow')?.name ?? 'Morrow, the Mirror Knight',
  marks = [0.35, 0.7],
  /** @type {readonly never[]} */ dangers = Object.freeze([]),
  silentSteps = {
    step() {},
  },
  f6 = {
    parry: '格挡反击',
    shatter: '击碎',
    caught: '抓住了！',
    evade: '闪避',
    adapt: '已适应',
    adaptFailed: '被戏弄',
    bluffBreak: 'Bluff Broken',
    signatureOpen: 'Opening',
    conditionTrap: 'Trap',
    arenaTrap: 'Cornered',
    respect: 'Respect',
  },
  textContent = `
#hud.trial-approach #frame, #hud.trial-cinematic > :not(.morrow-caption) { display: none; }
#hud.trial-approach .morrow-caption { bottom: 25dvh; }
#hud .morrow-lanes:not([hidden]) {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  margin-top: 9px;
  color: #c6e2f4;
  font-family: var(--body);
  text-transform: uppercase;
  text-shadow: 0 1px 5px var(--ink), 0 2px 12px var(--ink);
}
#hud .morrow-lanes kbd {
  position: relative;
  min-width: 4.5em;
  padding: 4px 8px;
  font: 600 clamp(12px, 1.7dvh, 17px)/1 var(--body);
  letter-spacing: .08em;
  white-space: nowrap;
  background: linear-gradient(90deg, transparent, #091623ca 25% 75%, transparent);
}
#hud .morrow-lanes kbd::before {
  content: "";
  position: absolute;
  top: 50%;
  left: -2px;
  width: 4px;
  height: 4px;
  transform: translate(-50%, -50%) rotate(45deg);
  background: currentColor;
  box-shadow: 0 0 7px currentColor;
}
#hud .morrow-lanes kbd:first-child::before { display: none; }
#hud .morrow-lanes.closing { color: #ffa28b; }
#hud .morrow-lanes.striking { color: #ffdbbe; text-shadow: 0 0 8px #ff5a27, 0 1px 4px var(--ink); }
#hud .morrow-lanes kbd.chosen {
  background: linear-gradient(90deg, transparent, var(--gold) 19% 81%, transparent);
  color: var(--ink);
  text-shadow: none;
}
#hud .morrow-lanes kbd.chosen::before { color: var(--gold); }
#hud .morrow-caption {
  position: fixed;
  bottom: clamp(121px, 21dvh, 248px);
  inset-inline: 6vw;
  pointer-events: none;
  text-align: center;
  text-wrap: balance;
  color: var(--ivory);
  font: 500 clamp(15px, 2.25dvh, 24px)/1.25 var(--body);
  letter-spacing: .018em;
  text-shadow: 0 1px 3px var(--ink), 0 0 5px var(--ink), 0 0 12px var(--ink);
}
#hud .morrow-caption:empty[data-skip=""] { display: none; }
#hud .morrow-caption::after {
  content: attr(data-skip);
  position: fixed;
  top: 3dvh;
  right: 4vw;
  color: var(--gold);
  font-size: 16px;
}
@media (max-height: 490px) {
  #hud.trial-approach #frame, #hud.trial-cinematic > :not(.morrow-caption) { display: none; }
#hud.trial-approach .morrow-caption { bottom: 25dvh; }
#hud .morrow-lanes:not([hidden]) { margin-top: 2px; }
  #hud .morrow-caption { bottom: 25dvh; font-size: 14px; }
}
`
/** @param {{shadow: number, bloom?: boolean} | null} [t] */
function effectQuality(t) {
  return t ? (t.shadow <= 512 || !t.bloom ? 'low' : t.shadow <= 1024 ? 'medium' : 'high') : 'high'
}
/** @param {DuelTypes.Pattern | null | undefined} e */
function tl(/** @type {DuelTypes.BattleView} */ t, e) {
  if (!e) return
  let weapon = e.weapon ?? t.weapon,
    skill = /** @type {(import('../../combat/runtime.ts').Move & import('../../../types/boundaries.ts').BookSkill)|undefined} */ (t.loadout?.slots?.get(weapon)?.skills?.get(/** @type {string} */ (e.id)))
  return skill
    ? e.id === 'ult' && e.secondary
      ? yl(weapon, e.secondary).name
      : e.air
        ? (airVariant({
            ...skill,
            weapon,
          })?.name ?? skill.name)
        : skill.name
    : e.name
}
/** @param {InstanceType<typeof import('./battle.js').rs>} t
 * @param {number} [e] 本帧耗时（秒）
 * @param {import('./contracts.ts').CueState | null} [n]
 * @returns {import('./contracts.ts').Readout} */
function createMorrowReadout(t, e = 0, n = null) {
  let a = n ?? {
      message: '',
      expires: 0,
      attackCue: '斩击',
    },
    { foe, combat } = t,
    mind = foe.mind,
    s = foe.clock - mind.since
  a.expires = Math.max(0, (a.expires ?? 0) - e)
  for (let A of t.events ?? []) {
    let message = A.kind === 'parry' && A.perfect ? 'Perfect Parry' : f6[/** @type {keyof typeof f6} */ (A.cue ?? A.kind)]
    message && ((a.message = message), (a.expires = 0.55))
  }
  let kind = mind.warning?.kind,
    l = tl(t, mind.cast?.move),
    u = l ? ' \xB7 ' + l : '',
    f =
      kind === 'execution'
        ? '镜影处决'
        : kind === 'predict'
          ? '预判' + u
          : kind === 'copy'
            ? 'Echo' + u
            : kind === 'counter'
              ? 'Riposte'
              : kind === 'strike'
                ? '斩击'
                : '',
    future = mind.future,
    p = future && `${future.index + 1}/${future.steps.length}`,
    h = future
      ? future.stage === 'lift'
        ? '碎裂未来'
        : future.stage === 'preview'
          ? 'Vision \xB7 ' + p
          : future.stage === 'rewind'
            ? 'Rewind'
            : future.stage === 'fall'
              ? '击碎'
              : future.stage === 'restore'
                ? 'Inversion'
                : future.stage === 'break'
                  ? '长按'
                  : 'Cross \xB7 ' + p
      : '',
    m,
    v
  if ((mind.split?.stage === 'strike' && (v = mind.split.progress), mind.blades)) {
    // 进入渲染阶段前，玻璃刃的每条攻击轨迹均已写入预计命中时刻。
    let { time, lanes, theft, echo } = /** @type {Pick<DuelTypes.Blades,'time'|'theft'|'echo'> & {lanes: {at:number; broken:boolean}[]}} */ (mind.blades),
      I = lanes.find((lane) => !lane.broken && time < lane.at),
      G = theft && !theft.broken && time < theft.until
    if (I && (!G || time >= /** @type {NonNullable<typeof theft>} */ (theft).lock)) {
      m = '交锋之刃'
      let H = I === lanes[0] ? 0 : lanes[0].at
      v = (time - H) / Math.max(1e-6, I.at - H)
    } else if (G) {
      let H = tl(t, /** @type {NonNullable<typeof theft>} */ (theft).move)
      ;((m = 'Stolen Ultimate' + (H ? ' \xB7 ' + H : '')), (v = Math.min(1, time / Math.max(1e-6, /** @type {NonNullable<typeof theft>} */ (theft).at))))
    } else echo && !echo.broken && time < echo.at && ((m = 'Echo \xB7 ' + tl(t, echo.move)), (v = time / Math.max(1e-6, echo.at)))
  }
  let x
  if (mind.stage === 'record') {
    let A = combat?.state?.frame ?? 0
    ;((x = A >= Gi ? 'Record \xB7 Strike' : 'Record'), (v = Math.min(1, A / Gi)))
  } else if (mind.perfect) {
    let { frame: frame2, beats } = mind.perfect,
      F = beats.find((beat) => frame2 <= beat.until),
      D = !F || frame2 < F.show ? '' : F.broken ? '击碎' : F.trap ? '莫罗' : tl(t, F.move)
    ;((x = '完美反射' + (D ? ' \xB7 ' + D : '')),
      F && (v = K.clamp((frame2 - F.show) / Math.max(1e-6, F.at - F.show), 0, 1)))
  } else
    foe.clock < mind.openUntil &&
      mind.stage === 'hunt' &&
      ((x = 'Opening'), (v = K.clamp((mind.openUntil - foe.clock) / Math.max(1e-6, mind.openUntil - mind.since), 0, 1)))
  let aerial = mind.aerial,
    y
  if (aerial) {
    let { frame: frame3, draw: draw2, lock: lock2, strike: strike2, land } = aerial
    if (aerial.gravity)
      ((y = aerial.escapedAt ? '闪避' : frame3 < lock2 ? 'Inversion' : frame3 < strike2 ? 'Escape' : aerial.missed ? '击碎' : 'Slam'),
        (v = K.clamp((frame3 - lock2) / (strike2 - lock2), 0, 1)))
    else if (frame3 < draw2) y = 'Inversion'
    else if (frame3 < strike2) {
      let G = distanceXZ(t.unit, aerial.mark) > aerial.mark.radius
      ;((y = frame3 < lock2 ? 'Aerial duel' : G ? '闪避' : aerial.contact ? '反击' : a.attackCue || '斩击'),
        (v = (frame3 - draw2) / Math.max(1e-6, strike2 - draw2)))
    } else if (frame3 < land) {
      let G =
        (!aerial.nightmare || frame3 >= aerial.burnAt) &&
        aerial.pads.some((pad, /** @type {number} */ index) => index !== aerial.burned && distanceXZ(t.unit, pad) <= pad.radius)
      ;((y = aerial.reversed && frame3 < aerial.burnAt ? '逆转' : G ? '长按' : 'Landing'),
        (v = (frame3 - strike2) / Math.max(1e-6, land - strike2)))
    } else frame3 < land + 30 ? (y = aerial.missed ? '击碎' : 'Landing') : (y = 'Inversion')
  }
  let execution = mind.execution,
    M = combat?.permits ? (/** @type {string} */ A) => combat.permits(t.unit, A) : () => !0,
    k = execution?.stage === 'recover' && !execution.reversed && !execution.rise && (execution.dodge || M('roll') || M('dash')),
    z = mind.stage === 'turn' && s < 2.4,
    P = z ? (mind.targetPhase === 2 ? 'Inversion' : 'Memory') : '',
    b = ''
  if (mind.decision) {
    let stage = mind.decision.stage
    stage === 'opening'
      ? ((b = 'Final Trial \xB7 Strike'), (v = K.clamp((mind.openUntil - foe.clock) / 2.65, 0, 1)))
      : stage === 'challenge'
        ? (b = f ? 'Survive \xB7 ' + f : 'Final Trial \xB7 Survive')
        : (b = 'Final Trial')
  }
  let stagger = foe.poiseLimit > 0 ? (foe.stun > 0 ? 1 : foe.poise) : foe.poise > 0 ? foe.poise : null,
    C = foe.stun > 0 ? 'Staggered' : '',
    phase = mind.targetPhase + 1,
    cast = mind.split
      ? '虚影反射'
      : b || x || y || m || h || (k ? 'Recovery Roll' : P) || f || (a.expires > 0 ? a.message : C),
    cue =
      b ||
      x ||
      y ||
      m ||
      future ||
      mind.execution?.perfect ||
      mind.split ||
      kind === 'predict' ||
      kind === 'execution' ||
      z ||
      (!f && a.expires > 0)
        ? '#ffda8e'
        : '#c6f3ff'
  return {
    name: jg,
    marks,
    phase,
    health: t.boss.hp,
    stagger,
    tag: mind.decision ? 'Final Trial' : '阶段 ' + phase,
    cast,
    cue,
    progress: v ?? future?.progress ?? mind.warning?.progress ?? null,
    disabled: combat?.permits ? (A) => !combat.permits(t.unit, A) : void 0,
  }
}

export { jg, dangers, silentSteps, textContent, effectQuality, createMorrowReadout }
