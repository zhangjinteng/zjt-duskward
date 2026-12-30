// 职业预览根据首领和难度选择待展示的武器，提前准备技能图标。确认或取消时把选择权交还上级菜单。
/** @import * as App from '../../types/index.ts' */
import { createController, createInputBuffer } from '../input/controller.js'
import { loadoutRules, loadoutName } from '../config/pairs.js'
import { tierIcon } from './armory.js'
import { canPredictImages, warmSkillArt, warmSkillSheets } from './skill-art.js'
import { e as wt } from '../skills/fusion.js'
import { createLoadout, orderedWeapons } from '../core/loadout.ts'
import { weapons } from '../config/roster.js'
import { matchLabel, applyEvasion, createSkillButtons } from './skill-tips.js'
import { createClassGrid } from './class-grid.js'
import { createSkillPreview, createSkillList } from './skill-preview.js'

var R = /** @template {import('../../types/platform.ts').ShellId} K @param {K} e */
  (e) => document.getElementById(e)

/**
 * @param {import('../../types/index.ts').Settings} e
 * @param {import('../../types/index.ts').Platform} t
 * @param {ReturnType<typeof import("../core/combo-store.ts").createComboStore>} i
 * @returns {import('../../types/index.ts').Armory}
 */
function createArmory(e, t, i) {
  let root = R('armory'),
    r = R('gameBar'),
    classGrid = createClassGrid(R('classes'), weapons, q, previewClass),
    l = R('equip'),
    a = R('equipFight'),
    skillButtons = createSkillButtons(R('pairOptions'), R('reversePair'), K, classGrid.choose),
    skillPreview = createSkillPreview(e, () => G, S, J, fe),
    skillList = createSkillList(e, skillPreview),
    inputBuffer = createInputBuffer(),
    map = /** @type {Map<App.Weapon, App.BuildOrder>} */ (new Map()),
    b = R('editCombo'),
    /** @type {ReturnType<typeof import('./combo-editor.js').createComboEditor>} */ m,
    /** @type {typeof import('../skills/build.js')} */ p,
    /** @type {App.BossCard['id']} */ d,
    /** @type {App.Tier} */ g,
    /** @type {typeof import('../skills/pair-preview.js').pairedSteps} */ v,
    /** @type {typeof import('./skill-details.js').soloSkillInfo} */ E,
    /** @type {ReturnType<typeof createController>} */ P,
    /** @type {number} */ F,
    /** @type {number} */ x,
    /** @type {boolean} */ T,
    /** @type {boolean} */ M,
    /** @type {HTMLElement | null} */ W,
    /** @type {HTMLElement | null} */ k,
    /** @type {Parameters<App.Armory['open']>[2] | null} */ C,
    /** @type {App.Equipment | null | undefined} */ I,
    /** @type {App.ClassStage | null} */ G,
    j = () => !root.hidden
  // Selection and callbacks are installed on open and cleared together by U().
  // Event handlers and animation frames below run only during an open picker.
  function X(opener = /** @type {App.Equipment} */ (I).opener) {
    return map.get(opener) ?? i.read(opener)
  }
  function S() {
    return p.skillPlan(/** @type {App.Equipment} */ (I).opener, m.active ? m.draft : X())
  }
  function L() {
    return orderedWeapons(/** @type {App.Equipment} */ (I))[1]
  }
  function z() {
    let w = L()
    return w && p.skillPlan(w, X(w))
  }
  /** @param {App.PreviewSkill} w */
  function J(w) {
    let A = L()
    if (m.active && !w.aerial) {
      let description = wt(w, S().skills, A, z()?.skills)
      w = {
        ...w,
        description,
      }
    }
    return E(w, d, g, !!A)
  }
  /**
   * @param {boolean} w
   * @param {App.Binding | null} A
   * @param {App.BookPlan} selected
   */
  function fe(w, A, selected) {
    let $ = L()
    if (!$)
      return {
        selected,
      }
    if (A === 'ult')
      return {
        selected,
        partner: z(),
      }
    if (!w)
      return {
        selected,
      }
    let selected2 = p.skillPlan(/** @type {App.Equipment} */ (I).opener),
      partner = p.skillPlan($)
    return {
      selected: selected2,
      partner,
      steps: v(selected2, partner),
    }
  }
  function y() {
    !j() ||
      !M ||
      (skillPreview.full && skillPreview.refresh(), m.active ? m.refresh() : skillList(/** @type {App.Equipment} */ (I).opener, applyEvasion(S().skills, g), z()))
  }
  b.onclick = () => {
    ;(skillPreview.stop(), m.open(/** @type {App.Equipment} */ (I).opener, X(), !!L()))
  }
  for (let index = 0; index < 30; index++) {
    let element = document.createElement('i')
    ;((element.style.left = 16 + ((index * 29) % 64) + '%'),
      (element.style.animationDelay = -index * 0.65 + 's'),
      (element.style.animationDuration = 3.7 + ((index * 11) % 6) + 's'),
      R('hall').append(element))
  }
  /** @param {App.Equipment} w */
  function K(w) {
    ;(skillPreview.stop(), (I = w))
    ;/** @type {NonNullable<typeof C>} */ (C).predict?.(w)
    let opener = /** @type {App.Equipment} */ (I).opener,
      _ = L()
    ;(skillButtons(opener, _), (/** @type {HTMLElement} */ (R('watchCombo').querySelector('b')).textContent = _ ? loadoutName(I) + ' demo' : '预览连招'))
    for (let childrenItem of R('classes').children) childrenItem.toggleAttribute('data-reserve', /** @type {HTMLButtonElement} */ (childrenItem).value === _)
    ;((R('openerIcon').innerHTML = tierIcon(opener)),
      (R('weaponName').textContent = weapons[opener]),
      (R('stagePortrait').className = 'portrait ' + opener),
      y())
  }
  /** @param {App.Weapon} weapon */
  function previewClass(weapon) {
    if (!M || !j() || !canPredictImages()) return
    const loadout = /** @type {App.Equipment} */ (createLoadout([weapon], weapon))
    warmSkillArt(loadout, () => p.skillPlan(weapon, X(weapon)), 'low')
  }
  /** @param {App.Weapon} w */
  function q(w) {
    let A = I?.sets.length === 2 && I.sets.includes(w)
    ;(K(/** @type {App.Equipment} */ (A ? createLoadout(/** @type {App.Equipment} */ (I).sets, w, loadoutRules) : createLoadout([w], w))), G?.select(w))
  }
  /** @param {PageTransitionEvent} w */
  function D(w) {
    w.persisted || (window.removeEventListener('pagehide', D), j() && U(), P?.dispose(), (W = k = null))
  }
  function U() {
    ;(skillPreview.stop(),
      e.skillAudio.dispose(),
      map.clear(),
      (C = I = null),
      cancelAnimationFrame(F),
      e.stopPreview(),
      G?.dispose(),
      (G = null),
      (root.hidden = !0))
  }
  /** @param {App.ArmoryAction | null} [w] */
  function V(w) {
    if (!j()) return
    let A = /** @type {App.Equipment} */ (I),
      _ = w === /** @type {NonNullable<typeof C>} */ (C).fight ? G?.outfitAssets : void 0,
      $ = !1
    for (let set of A.sets) {
      if (!w || w === /** @type {NonNullable<typeof C>} */ (C).cancel || !map.has(set)) continue
      let build = p.resolveBuild(set, i.read(set)),
        Ae = /** @type {App.BuildOrder} */ (map.get(set))
      ;(Ae.classic !== build.classic || Ae.order.some((Ve, index2) => Ve !== build.order[index2])) &&
        (i.save(set, Ae), ($ = !0))
    }
    ;(U(),
      /** @type {HTMLElement} */ (W).prepend(r),
      (R('classNavigation').hidden = !0),
      (/** @type {HTMLElement} */ (r.querySelector('.identity')).hidden = !1),
      (/** @type {HTMLElement} */ (W).hidden = !1),
      k?.focus({
        preventScroll: !0,
      }),
      (W = k = null),
      w?.(A, $, _))
  }
  function ee() {
    if (skillPreview.active) return skillPreview.stop()
    if (m?.active) return m.cancel()
    V(/** @type {NonNullable<typeof C>} */ (C).cancel)
  }
  /** @param {number} w */
  function te(w) {
    G?.turn(w)
  }
  /** @param {number} w */
  function Ee(w) {
    if (j()) {
      if (!T && !e.active) {
        let A = P.poll(Math.min((w - x) / 1e3, 0.08))
        A &&
          (A.look && te(A.look * A.dt * 4),
          !m?.active &&
            !skillPreview.full &&
            (A.pressed.includes(4) ? classGrid.browse(-1) : A.pressed.includes(5) && classGrid.browse(1)),
          inputBuffer.update(A, {
            root,
            initial: m?.active ? m.initial : classGrid.current,
            back: ee,
          }))
      }
      ;((x = w), j() && (F = requestAnimationFrame(Ee)))
    }
  }
  ;((l.onclick = () => V(/** @type {NonNullable<typeof C>} */ (C).equip)),
    (a.onclick = () => V(/** @type {NonNullable<typeof C>} */ (C).fight)),
    (R('classBack').onclick = ee),
    (R('turnLeft').onclick = () => te(-1)),
    (R('turnRight').onclick = () => te(1)),
    (R('recenter').onclick = () => te(0)),
    window.addEventListener('pagehide', D),
    e.onOpen(() => P?.reset()),
    e.onChange(y),
    t.listen((w) => {
      ;((T = w), w && P?.reset(), G?.pause(w))
    }),
    root.addEventListener('keydown', (event) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return
      let { code } = event
      if (code === 'Escape' && (skillPreview.active || event.repeat)) {
        ;(event.preventDefault(), event.repeat || skillPreview.stop())
        return
      }
      if (skillPreview.full) {
        ;(e.bindings.actionFor(code) === 'audio' && !event.repeat && t.toggle(),
          ((code !== 'Enter' && code !== 'Space') || event.repeat) && event.preventDefault())
        return
      }
      if (m?.active) {
        m.keydown(event)
          ? event.preventDefault()
          : code === 'KeyQ' || code === 'KeyE'
            ? te(code === 'KeyQ' ? -1 : 1)
            : e.bindings.actionFor(code) === 'audio' && !event.repeat && t.toggle()
        return
      }
      if (classGrid.keydown(code)) return event.preventDefault()
      if (code === 'KeyQ' || code === 'KeyE') te(code === 'KeyQ' ? -1 : 1)
      else if (code === 'Escape') ee()
      else if (code === 'KeyF' && !event.repeat) V(/** @type {NonNullable<typeof C>} */ (C).fight ?? /** @type {NonNullable<typeof C>} */ (C).equip)
      else if (e.bindings.actionFor(code) === 'audio' && !event.repeat) t.toggle()
      else return
      event.preventDefault()
    }))
  /**
   * @param {Parameters<App.Armory['open']>[2]} w
   * @param {App.ClassChoice} A
   */
  async function Bn(w, A) {
    try {
      // Fetch the 3D stage alongside the editor. Bind it only after the skills
      // are registered, and only if the same picker is still open.
      const stage = import('../characters/class-stage.js')
      stage.catch(() => {})
      let [{ registerSoloClasses }, $, { createComboEditor }, re, { soloSkillInfo }] =
        await Promise.all([
          import('../characters/solo.js'),
          import('../skills/build.js'),
          import('../ui/combo-editor.js'),
          import('../skills/pair-preview.js'),
          import('../ui/skill-details.js'),
        ])
      if (C !== w) return
      ;(M || registerSoloClasses(),
        (p = $),
        (E = soloSkillInfo),
        (v = re.pairedSteps),
        (m ??= createComboEditor(
          e,
          (Oe) => {
            ;(Oe && map.set(/** @type {App.Equipment} */ (I).opener, Oe), y())
          },
          skillPreview,
        )),
        (b.disabled = !1),
        (M = !0),
        y())
      let { createClassStage } = await stage
      if (C !== w) return
      ;((G = createClassStage(R('classStage'), A)), G.pause(T), G.select(/** @type {App.Equipment} */ (I).opener), (R('watchCombo').disabled = !1))
      classGrid.previewPage(1)
    } catch (_) {
      console.warn('职业预览暂不可用', _)
    }
  }
  return {
    get active() {
      return j()
    },
    get weapon() {
      return j() && M ? /** @type {App.Equipment} */ (I).opener : void 0
    },
    get skills() {
      return j() && M ? S().skills : void 0
    },
    get loadout() {
      return j() ? /** @type {App.Equipment} */ (I) : void 0
    },
    get reserveSkills() {
      return j() && M ? z()?.skills : void 0
    },
    get voiceWeapon() {
      return j() ? /** @type {App.Equipment} */ (I).opener : void 0
    },
    open(w, A, _) {
      if (j()) return
      let { boss, tier, weapon: weapon2 } = w
      ;((d = boss.id),
        (g = tier),
        (C = _),
        (R('watchCombo').disabled = !0),
        (k = /** @type {HTMLElement | null} */ (document.activeElement)),
        (W = /** @type {HTMLElement} */ (r.parentElement)),
        (W.hidden = !0),
        root.prepend(r),
        (/** @type {HTMLElement} */ (r.querySelector('.identity')).hidden = !0),
        (R('classNavigation').hidden = !1),
        (l.hidden = !C.equip),
        (a.hidden = !C.fight),
        (l.className = C.fight ? 'secondary' : 'primary'),
        (R('target').hidden = !boss.load),
        (R('target').innerHTML = boss.load
          ? matchLabel({
              boss,
              tier,
            })
          : ''),
        (root.dataset.boss = boss.id),
        (root.hidden = !1),
        (I = A),
        classGrid.open(weapon2, A?.opener),
        warmSkillSheets(I, 'high'),
        Bn(_, w),
        /** @type {Navigator['getGamepads'] | undefined} */ (navigator.getGamepads) &&
          ((P ??= createController({
            layout: e.layout,
            onChange: y,
            onCancel: inputBuffer.reset,
          })),
          P.reset(),
          inputBuffer.reset(),
          (x = performance.now()),
          (F = requestAnimationFrame(Ee))))
    },
  }
}

export { createArmory }
