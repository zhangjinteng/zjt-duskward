import { skillShortcut } from './skill-description.js'
import { a as _, b as D, f as $ } from '../skills/fusion.js'
import { b as W } from '../config/clip-names.js'
import { airVariant } from '../skills/labels.js'
import { clamp } from '../animation/idle.js'
import { isMobilityAction, mobilityCharges } from '../combat/mobility.ts'
import { fusionFinisher, weaponRegistry } from '../config/rules.js'
function e2({ weapon: e, binding: t, id: M, fusion: n, icon: r, labClip: Z, artSlot: i, classic: l }) {
  if (l) return r
  let g = !n && (Z ?? W[e]?.[i ?? t ?? M])
  return g ? 'solo/' + g : r
}
function paintEmblem(e, t) {
  let { weapon: M, fusion: n, emblem: r, accent: Z } = t,
    i = t.artIndex ?? t.index,
    l = e2(t)
  if (
    ((e.dataset.kit = M),
    e.classList.toggle('fusion', n),
    n && r ? (e.dataset.fusion = Z) : delete e.dataset.fusion,
    n)
  ) {
    let o = r ? '/app/motions/' + r + '.svg' : weaponRegistry.get('gunner').sheet
    e.style.setProperty('--fusion-icon', 'url(' + o + ')')
  } else e.style.removeProperty('--fusion-icon')
  let g = l ? '/app/motions/' + l + '.svg' : (t.sheet ?? weaponRegistry.get(M).sheet),
    h = !n && t.iconUrl
  ;((e.style.backgroundImage = h ? 'url("' + h + '")' : 'url(' + g + ')'),
    (e.style.backgroundSize = h || l ? 'cover' : ''),
    (e.style.backgroundPosition = h || l ? 'center' : ((i % 4) * 100) / 3 + '% ' + (i > 3 ? 100 : 0) + '%'))
}
var N = class {
  constructor(t) {
    ;((this.gauge = t),
      (this.caption = this.gauge.querySelector('span')),
      (this.fill = this.gauge.querySelector('i')),
      (this.zone = this.gauge.querySelector('b')))
  }
  timing({ weapon: t, attack: M, clock: n, result: r, loadout: Z }) {
    if (M && !r) {
      let i = Z.slots.get(t).skills.get(M.id),
        l = i?.timing?.(M, n)
      if (l) return this.showTiming(i, l.progress, l.stage, M.aerial)
    }
    return (this.gauge.hidden || (this.gauge.hidden = !0), null)
  }
  showTiming(t, M, n, r) {
    let i = (r && t.airSkill ? t.airSkill.name : t.name) + ' \xB7 ' + n
    return (
      this.caption.textContent !== i &&
        ((this.caption.textContent = i),
        (this.zone.hidden = t.perfectStart == null),
        this.zone.hidden ||
          ((this.zone.style.left = (t.perfectStart * 100) / t.limit + '%'),
          (this.zone.style.width = ((t.perfectEnd - t.perfectStart) * 100) / t.limit + '%')),
        this.gauge.classList.toggle('perfect', n === '完美')),
      this.gauge.hidden && (this.gauge.hidden = !1),
      (this.fill.style.transform = 'scaleX(' + clamp(M) + ')'),
      t.id
    )
  }
}
var emblems = {
  nodachi: {
    bronze: 'M3 41 12 32 8 23 24 39 16 36 7 46 2 46Z M15 27Q32 16 43 1 40 18 20 33Z',
    gold: 'M16 28Q32 16 43 1 37 17 18 31Z M6 22 16 27 26 38 18 36 10 28Z M10 33 15 35 6 45 1 46Z',
    honey: 'M21 35Q35 29 44 15 41 29 21 35Z M27 39Q40 36 46 27 41 38 27 39Z',
    ink: 'M10 32 15 31 17 36 14 37Z M9 37 12 39 11 41 8 38Z',
    light: 'M10 31 16 27 20 34 14 36Z M24 14Q30 10 33 2L27 7 19 9Z',
    ivory:
      'M13 28Q32 16 43 1 37 13 16 30Z M6 22 16 27 10 28Z M10 31 16 27 14 32Z M21 35Q35 29 44 15 38 29 21 35Z',
  },
  'sword-shield': {
    bronze: 'M24 0 29 7 28 13 41 16 39 30 33 39 24 47 15 39 9 30 7 16 20 13 19 7Z',
    gold: 'M1 6 15 12 18 17 6 14Z M47 6 33 12 30 17 42 14Z M3 17 12 20 14 25 7 23Z M45 17 36 20 34 25 41 23Z M8 13Q17 14 24 9 31 14 40 13L38 30 24 45 10 30Z M24 0 28 7 25 12H22L20 7Z',
    ink: 'M12 17 24 13 36 17 34 29 24 40 14 29Z',
    shade: 'M24 13 36 17 34 29 24 40Z',
    honey:
      'M24 12 28 18 26 26 22 26 20 18Z M16 24 24 26 32 24 29 29 26 29 24 37 22 29 19 29Z M24 45 38 28 34 36Z',
    light:
      'M1 6 15 12 8 12Z M47 6 33 12 40 12Z M8 13 12 17 14 29 24 40 24 45 10 30Z M24 12 24 27 22 26 20 18Z M16 24 24 26 24 37 22 29 19 29Z M24 0 20 7 24 10Z',
    ivory: 'M8 13Q17 14 24 9 31 14 40 13L36 17 24 13 12 17Z M24 12 24 19 20 18Z',
  },
  bow: {
    bronze: 'M3 4Q18 9 26 8L34 14 40 22Q39 34 44 45L34 40 33 24 24 15 9 14Z M8 38 35 9 39 13 10 41Z',
    honey: 'M4 5 43 44 39 43 5 9Z M2 40 7 32 13 32 15 38 11 45 9 40Z',
    gold: 'M2 3Q10 8 24 6L32 13 25 17 22 12Q8 14 2 3Z M45 46Q40 38 42 24L35 16 31 23 36 26Q34 40 45 46Z M8 36 37 7 40 11 12 39Z M28 7 46 2 41 20 37 12Z',
    ink: 'M18 24 24 18 30 24 24 30Z M26 14 33 7 31 14Z M33 16 41 17 34 21Z',
    light: 'M1 41 8 31 10 36 5 43Z M8 44 13 37 17 37 11 45Z M18 24 24 21 30 24 24 27Z M41 20 38 9 46 2Z',
    ivory:
      'M2 3Q10 8 24 6L30 11 24 9Q10 11 2 3Z M45 46Q35 39 36 26L32 21 39 25Q37 39 45 46Z M27 8 46 2 38 10Z M8 36 36 8 37 10 11 36Z',
  },
  'dual-swords': {
    bronze: 'M2 2 10 6 37 35 46 40 42 46 32 36Q6 20 2 2Z M46 2 38 6 11 35 2 40 6 46 16 36Q42 20 46 2Z',
    gold: 'M46 2Q41 17 13 35L10 31Q32 19 46 2Z M2 2Q7 17 35 35L38 31Q16 19 2 2Z M1 42 10 33 15 36 6 46Z M47 42 38 33 33 36 42 46Z',
    ink: 'M16 23 20 19 31 27 28 32Z M5 26 15 31 22 40 14 38Z M43 26 33 31 26 40 34 38Z M6 36 13 41 11 43 4 38Z M42 36 35 41 37 43 44 38Z',
    light:
      'M2 26 15 29 21 42 12 35Z M46 26 33 29 27 42 36 35Z M24 4 27 10 24 17 21 10Z M24 30 27 35 24 44 21 35Z M1 41 7 41 8 46 2 47Z M47 41 41 41 40 46 46 47Z',
    ivory:
      'M2 2Q7 16 35 34L33 30Q13 15 2 2Z M46 2Q42 13 30 23L27 20Z M20 27 12 33 11 31 18 25Z M2 26 15 29 12 33Z M46 26 33 29 36 33Z M24 4 24 17 21 10Z',
  },
  gunner: {
    bronze:
      'M7 2 25 20 28 19 34 24 37 33 46 38 41 46 29 39 26 33 22 33 15 26 13 20 1 9Z M41 2 23 20 20 19 14 24 11 33 2 38 7 46 19 39 22 33 26 33 33 26 35 20 47 9Z',
    gold: 'M41 2 47 8 33 23 31 29 23 34 18 34 15 39 7 44 3 38 11 32 13 25 20 19 23 21Z M7 2 1 8 15 23 17 29 25 34 30 34 33 39 41 44 45 38 37 32 35 25 28 19 25 21Z',
    shade: 'M43 5 47 8 33 23 29 19Z M5 5 1 8 15 23 19 19Z M13 27 20 26 18 36 8 41Z M35 27 28 26 30 36 40 41Z',
    ink: 'M0 9 8 1 10 4 3 11Z M48 9 40 1 38 4 45 11Z M23 17 32 25 24 37 16 26Z M8 13 15 6 17 9 11 15Z M40 13 33 6 31 9 37 15Z',
    honey:
      'M9 26 12 22 16 22 16 25Z M39 26 36 22 32 22 32 25Z M3 37 11 32 14 34 7 40Z M45 37 37 32 34 34 41 40Z M24 2 28 9 24 16 20 9Z M15 22 12 14 21 19 24 25 27 19 36 14 33 22 24 31Z',
    light:
      'M7 1 10 4 3 11 0 8Z M41 1 38 4 45 11 48 8Z M14 6 17 9 10 16 7 13Z M34 6 31 9 38 16 41 13Z M24 18 27 24 33 26 27 28 24 36 21 28 15 26 21 24Z',
    ivory:
      'M7 1 24 18 21 21 5 3Z M41 1 24 18 27 21 43 3Z M14 24 11 32 2 38 6 40 14 35 17 26Z M34 24 37 32 46 38 42 40 34 35 31 26Z M24 2 24 16 20 9Z M24 18 24 26 15 26 21 24Z M24 26 33 26 27 28 24 36Z',
  },
  'gun-sword': {
    bronze: 'M1 9 8 2 34 25 37 33 46 38 41 46 31 39 28 34 21 34 14 24Z M2 42 35 10 46 1 41 16 8 46Z',
    gold: 'M1 8 8 1 28 21 36 25 37 32 46 38 42 43 33 38 31 33 23 33 15 25Z M2 41 10 33 15 37 7 46Z M12 31Q34 17 46 1 43 17 17 35Z',
    shade: 'M2 8 6 5 25 24 21 28Z M28 29 34 28 36 35 44 39 41 43 32 37Z',
    ink: 'M10 16 17 9 19 11 12 18Z M14 29 29 17 33 20 18 34Z M4 25 15 30 24 42 14 39Z',
    honey: 'M6 24 16 28 23 42 13 34Z M34 22 42 18 40 26 35 29Z M24 2 28 8 24 15 20 8Z',
    light: 'M0 8 7 1 10 4 3 11Z M7 13 14 6 17 9 10 16Z M5 25 17 29 13 34Z M24 2 24 15 20 8Z',
    ivory:
      'M8 1 24 17 21 20 5 4Z M12 31Q34 17 46 1 38 17 15 33Z M34 25 37 32 46 38 42 40 34 35 31 27Z M1 42 10 33 12 35 4 44Z',
  },
  fists: {
    bronze: 'M3 12 8 7 13 8 18 3 24 5 30 2 35 8 40 7 45 11 43 26 35 36 35 44 24 47 13 44 12 36 4 26Z',
    gold: 'M3 12 9 8 12 10 14 20 8 23 4 21Z M13 8 18 3 23 5 23 18 16 19Z M25 5 30 2 34 6 32 18 25 17Z M36 9 41 7 45 11 42 21 34 19Z M7 26 17 19 37 21 42 24 34 35 15 37Z',
    shade: 'M8 24 19 21 31 26 37 25 30 34 15 35Z',
    ink: 'M11 9 14 9 16 18 18 21 14 21Z M22 5 25 5 25 19 22 18Z M34 7 36 9 34 20 31 19Z M17 11 21 8 20 15Z M27 10 31 7 30 14Z M37 13 41 10 40 16Z M5 20 16 24 19 30 32 25 36 27 29 34 14 33Z',
    honey: 'M4 18 9 15 20 22 34 21 32 26 20 27 16 35 6 26Z M9 33 23 38 39 32 36 41 24 47 12 42Z',
    light:
      'M3 17 8 14 21 20 36 19 33 23 19 25 9 19Z M10 33 24 37 38 33 36 37 24 42 12 37Z M24 35 28 40 24 47 20 40Z',
    ivory:
      'M3 12 9 7 12 9 7 13Z M13 8 18 3 23 5 18 8 17 16Z M25 5 30 2 34 6 29 7 25 13Z M36 9 41 7 45 11 40 11 36 15Z M3 17 8 14 17 19 8 18Z M24 35 24 47 20 40Z',
  },
  scythe: {
    bronze: 'M3 45 14 13 9 7 19 3 24 7 27 11 20 20 9 45Z M19 7Q45 5 47 36 40 19 23 19Z',
    gold: 'M2 46 14 12 19 17 8 44Z M9 4 15 6 21 1 23 7Q46 6 47 36 40 15 20 16L14 22 11 14 4 13 10 10Z',
    shade: 'M21 11Q38 8 46 31 39 17 24 16Z M16 19 17 24 6 45 5 42Z',
    ink: 'M16 6 24 9 18 19 12 14Z M8 27 16 28 14 32 7 30Z',
    honey: 'M15 24 8 20 9 26 16 29 22 22Z M2 46 4 39 11 42Z M22 20Q34 16 40 28 32 21 22 26Z',
    light: 'M16 3 19 9 25 10 19 14 16 21 14 14 8 12 14 9Z M21 7Q43 5 47 36 41 10 21 11Z',
    ivory:
      'M3 42 13 15 15 18 6 41Z M16 3 16 12 8 12 14 9Z M16 12 25 10 19 14 16 21Z M22 8Q39 6 45 25 38 10 22 9Z',
  },
  staff: {
    bronze:
      'M21 25 17 29 20 34 20 42 24 48 28 42 28 34 31 29 27 25Z M24 3Q41 4 40 18 39 32 24 32 8 32 8 17 9 4 24 3Z',
    light:
      'M5 13Q7 25 24 29 42 25 43 13 44 30 24 34 4 30 5 13Z M24 3Q9 4 9 20 13 9 24 7 35 9 39 20 39 4 24 3Z',
    ink: 'M24 7A11 11 0 1 1 24 29 11 11 0 1 1 24 7Z',
    gold: 'M24 0 28 6 24 11 20 6Z M24 9 27 15 34 17 27 20 24 27 21 20 14 17 21 15Z M15 29 24 34 33 29 30 36 24 39 18 36Z M24 36 28 41 24 48 20 41Z',
    honey: 'M2 9Q0 13 21 20 45 26 46 20 48 31 20 23 0 17 2 9Z M19 23Q0 26 5 20 1 29 21 26Z',
    ivory:
      'M24 0 24 11 20 6Z M24 9 24 17 14 17 21 15Z M24 17 34 17 27 20 24 27Z M6 12Q5 5 18 10 1 4 2 12 6 19 27 23 8 17 6 12Z M24 36 24 48 20 41Z M35 8 39 4 43 8 39 12Z',
  },
  greatsword: {
    bronze: 'M1 43 11 32 6 21 17 24 33 5 47 1 43 15 24 31 27 42 16 37 5 47Z',
    gold: 'M13 25 32 5 47 1 43 16 23 34Z M1 43 10 32 16 37 6 47Z M5 20 15 22 26 33 28 43 21 39 9 27Z',
    shade: 'M19 28 47 1 43 16 24 33Z M5 43 11 34 13 36Z',
    honey: 'M23 26 47 1 40 15 25 30Z M5 20 9 28 17 35 28 43 24 36Z',
    ink: 'M12 28 21 27 21 36 13 39 9 35Z M23 22 37 8 40 11 26 25Z',
    light:
      'M1 41 7 40 9 46 4 47Z M6 20 16 21 20 27 13 26Z M21 29 27 33 28 43 22 36Z M15 24 22 32 15 40 8 32Z',
    ivory: 'M13 25 32 5 47 1 35 9 17 29Z M5 20 16 21 13 25Z M15 24 15 32 8 32Z M15 32 22 32 15 40Z',
  },
  spear: {
    bronze: 'M2 43 30 13 35 19 6 47Z M19 17 30 6 47 1 42 18 31 29 29 20Z',
    gold: 'M2 43 26 18 29 22 6 47Z M16 18 29 7 47 1 41 19 30 32 30 19Z',
    shade: 'M47 1 30 19 30 32 35 22 40 19Z M5 45 28 20 29 22 6 47Z',
    ink: 'M24 16 39 9 32 24 28 20Z M14 27 23 34 25 31 17 23Z',
    honey:
      'M24 23Q12 15 1 30 9 25 19 27L14 24Q19 27 24 23Z M23 27Q16 39 27 46 24 38 29 32Z M33 10 38 11 37 16 30 18Z',
    light: 'M15 19 29 7 47 1 32 11 27 18Z M13 22 20 23 26 29 27 37 23 33 15 26Z',
    ivory:
      'M15 19 29 7 47 1 31 9 23 17Z M2 43 18 26 20 28 4 45Z M32 11 39 9 30 18Z M1 30Q9 16 21 22 8 21 1 30Z',
  },
  hammer: {
    bronze: 'M1 42 20 20 26 26 6 47Z M5 16 19 2 26 7 29 3 34 8 31 11 46 26 32 41 24 34 21 35 10 24Z',
    gold: 'M2 41 22 19 28 25 8 46Z M3 15 17 1 25 8 30 3 35 8 31 13 47 27 33 42 26 37 25 33 11 24Z',
    shade: 'M5 19 14 11 35 32 29 38 24 32 14 25Z M8 44 24 25 26 27 9 46Z M40 20 27 35 32 40 45 24Z',
    honey: 'M2 41 9 40 10 47 4 47Z M4 16 16 4 17 12 10 18Z M36 18 43 24 30 38 24 32Z',
    ink: 'M9 22 24 7 26 11 13 25Z M33 14 19 28 25 34 39 20Z M8 34 15 41 13 43 6 36Z',
    light:
      'M2 16 17 1 21 5 6 20Z M28 37 42 22 47 27 33 42Z M14 20 22 19 26 12 27 20 34 24 26 25 22 32 21 24Z',
    ivory:
      'M2 16 17 1 18 4 4 18Z M28 37 42 22 44 24 30 39Z M14 20 22 19 26 12 24 22Z M2 40 16 25 18 27 5 43Z',
  },
}
var n2 = {
  warden: {
    bronze: 'M1 5 15 12 16 27 6 20Z M47 5 33 12 32 27 42 20Z M19 39 24 47 29 39Z',
    honey:
      'M2 4 17 12 13 17 5 13Z M46 4 31 12 35 17 43 13Z M5 17 15 21 14 27 8 23Z M43 17 33 21 34 27 40 23Z',
    ink: 'M5 38Q10 32 10 22 10 11 21 8H27Q38 11 38 22 38 32 43 38Z',
    gold: 'M7 33Q12 29 12 21 12 11 24 9 36 11 36 21 36 29 41 33Z M24 0 29 6 24 13 19 6Z M5 35H43L45 39H3Z M20 39H28L24 46Z',
    shade:
      'M24 10Q36 12 36 21 36 29 41 33H24Z M24 39V35H43L45 39Z M24 11 29 19 33 23 29 27 24 33 19 27 15 23 19 19Z',
    light:
      'M2 4 17 12 12 13Z M46 4 31 12 36 13Z M24 13Q16 15 16 23 16 28 12 33H7Q12 29 12 21 12 11 24 9Z M34 20Q34 28 38 33H34L32 24Z M24 0V11L19 6Z M3 39 5 35H43L42 36H9Z',
    ivory: 'M24 15 26 21 31 23 26 25 24 31 22 25 17 23 22 21Z M24 9Q12 11 12 21L16 17 24 12Z M20 39H24V46Z',
  },
  lion: {
    honey:
      'M24 1 28 10 38 6 37 15 47 21 41 28 44 36 34 36 30 45 24 43 18 45 14 36 4 36 7 28 1 21 11 15 10 6 20 10Z',
    gold: 'M24 1 32 14 42 11 38 21 47 24 39 28 43 37 34 33 31 43 24 40 17 43 14 33 5 37 9 28 1 24 10 21 6 11 16 14Z',
    shade: 'M24 9V40L31 43 34 33 43 37 35 26 39 20Z M9 27 13 22 16 29 5 37Z',
    bronze:
      'M2 2Q8 13 21 14L24 21 27 14Q40 13 46 2 45 17 33 20L29 29 31 35 24 43 17 35 19 29 15 20Q3 17 2 2Z',
    ink: 'M24 19 8 12 12 25 17 28 15 34 24 47 33 34 31 28 36 25 40 12Z',
    light:
      'M24 3 30 12 24 22 18 12Z M12 20 20 22 21 27 15 25Z M36 20 28 22 27 27 33 25Z M18 33 24 22 30 33 28 36 24 35 20 36Z M20 38 24 39 28 38 24 44Z',
    ivory:
      'M2 2Q8 13 21 14L18 18Q5 14 2 2Z M46 2Q40 13 27 14L30 18Q43 14 46 2Z M24 3V22L18 12Z M24 22 17 32 21 35 24 34Z',
  },
  vesper: {
    bronze: 'M3 3 19 12 24 8 29 12 45 3 40 28 24 47 8 28Z',
    gold: 'M2 3 16 8 24 16 32 8 46 3 39 25 24 44 9 25Z M24 0 29 6 24 13 19 6Z',
    shade: 'M24 16 43 7 38 26 24 44Z M9 26 16 29 24 44Z',
    ink: 'M7 10 20 16 24 28 28 16 41 10 36 21 29 24 31 27 24 39 17 27 19 24 12 21Z',
    honey: 'M24 15 29 24 24 43 19 24Z M4 8 9 20 18 24 14 27 7 23Z M44 8 39 20 30 24 34 27 41 23Z',
    light: 'M3 4 16 8 24 16 12 12Z M45 4 32 8 24 16 36 12Z M7 26 14 29 24 44Z M41 26 34 29 24 44Z',
    ivory: 'M24 0V13L19 6Z M24 15V43L19 24Z M13 15 20 18 19 21 15 19Z M35 15 28 18 29 21 33 19Z',
  },
  nhal: {
    bronze: 'M1 10 14 18 24 3 34 18 47 10 41 34 24 31 7 34Z',
    gold: 'M1 7 15 18 24 1 33 18 47 7 40 29 24 26 8 29Z M4 32 24 29 44 32 42 36 24 33 6 36Z',
    shade: 'M24 1 33 18 47 7 37 26 24 23Z M24 29 44 32 42 36 24 33Z',
    ink: 'M6 15 16 23 24 10 32 23 42 15 37 26 24 23 11 26Z',
    honey:
      'M24 10 30 21 24 30 18 21Z M1 38Q7 35 14 39T24 39Q34 33 39 38L47 38Q40 44 34 41T24 42Q16 47 10 41Z',
    light: 'M1 7 15 18 14 23Z M47 7 33 18 34 23Z M24 1 24 10 14 23 15 18Z M4 32 24 29V33L6 36Z',
    ivory: 'M24 10V30L18 21Z M1 38Q7 35 14 39T24 39Q34 33 39 38L47 38Q39 41 34 39T24 41Q16 44 10 39Z',
  },
  mara: {
    bronze: 'M24 0 32 7 41 6 40 16 47 22 38 28 35 36 24 46 13 36 10 28 1 22 8 16 7 6 16 7Z',
    gold: 'M24 1 32 8 25 17 41 6 40 18 29 20 46 21 36 30 26 26 24 36 22 26 12 30 2 21 19 20 8 18 7 6 23 17 16 8Z M2 29 18 34 24 45Q10 41 2 29Z M46 29 30 34 24 45Q38 41 46 29Z',
    shade: 'M24 1 32 8 25 17 41 6 31 20 46 21 35 30 24 24 18 32 13 27 19 21 8 18 16 16 24 10Z',
    ink: 'M24 7 28 15 36 17 32 25 24 31 16 25 12 17 20 15Z',
    honey: 'M24 9 33 18 24 29 15 18Z M24 31 29 36 24 47 19 36Z',
    light: 'M8 7 16 8 24 18 13 14Z M40 7 32 8 24 18 35 14Z M2 29 18 34 24 45Z M46 29 30 34 24 45Z',
    ivory: 'M24 9 24 18 15 18Z M24 18 33 18 24 29Z M24 31 24 47 19 36Z M24 1 16 8 24 7Z',
  },
  khar: {
    bronze: 'M3 7H13V11H17V2H31V11H35V7H45L41 19 45 38 24 47 3 38 7 19Z',
    gold: 'M2 6H8V11H13V6H18V16H30V6H35V11H40V6H46L40 19 44 36 24 43 4 36 8 19Z M15 1H21V6H27V1H33L31 14H17Z',
    shade: 'M24 16H42L40 19 44 36 24 43Z M7 19 13 20 10 38 4 36Z M24 6H27V1H33L31 14H24Z',
    ink: 'M16 41V26L24 18 32 26V41L24 46Z M11 20H14L13 30 10 31Z M37 20H34L35 30 38 31Z',
    honey: 'M24 19 32 26V40L29 42V28L24 23Z M24 25 27 32 24 45 21 32Z',
    light:
      'M2 6H8V11H13V6H18V14H6Z M40 6H46L41 15H30V12H40Z M8 19 11 20 8 34 16 38V41L4 36Z M24 19 16 26V40L19 42V28L24 23Z',
    ivory: 'M15 1H21V6H27V9H17Z M5 15H43L40 18H8Z M24 25V45L21 32Z',
  },
  twins: {
    bronze: 'M13 3 25 18 13 42 1 18Z M35 3 47 18 35 42 23 18Z M24 29 30 35 24 47 18 35Z',
    gold: 'M13 1 24 15 20 22 13 15 5 19 13 39 1 18Z M35 1 47 18 35 39 43 19 35 15 28 22 24 15Z M24 28 29 35 24 46 19 35Z',
    ink: 'M13 9 23 18 13 38 4 18Z M35 9 44 18 35 38 25 18Z',
    honey: 'M13 11 20 18 13 35 7 18Z M35 11 42 18 35 35 29 18Z M12 37 24 14 36 37 24 26Z',
    light: 'M13 1 13 9 4 18 13 39 1 18Z M35 1 35 9 44 18 35 39 47 18Z M24 12 30 21 24 29 18 21Z',
    ivory: 'M13 11V35L7 18Z M35 11V35L42 18Z M24 12V29L18 21Z M24 28V46L19 35Z',
  },
  sileth: {
    bronze:
      'M0 10 10 17 8 1 15 14 18 8 19 25 24 29 29 25 30 8 33 14 40 1 38 17 48 10 43 20 34 24 33 34 24 47 15 34 14 24 5 20Z',
    gold: 'M0 7 7 16 12 17 8 1 17 15 19 7 20 22 24 28 28 22 29 7 31 15 40 1 36 17 41 16 48 7 44 20 33 23 30 33 24 40 18 33 15 23 4 20Z',
    shade: 'M19 19 24 27 29 19 35 22 30 32 24 41 18 32 13 22Z',
    ink: 'M8 25 19 29 24 37 29 29 40 25 34 35 24 45 14 35Z',
    honey: 'M24 13 28 22 24 30 20 22Z M8 24 20 29 24 35 28 29 40 24 33 34 24 47 15 34Z',
    light:
      'M0 7 7 16 15 18 14 21 5 19Z M48 7 41 16 33 18 34 21 43 19Z M8 24 20 29 24 35 15 32Z M40 24 28 29 24 35 33 32Z',
    ivory: 'M8 1 17 15 14 23Z M40 1 31 15 34 23Z M24 13V30L20 22Z M24 35V47L17 34Z',
  },
  morrow: {
    bronze: 'M24 1 43 15 38 33 24 47 10 33 5 15Z',
    gold: 'M24 0 43 14 37 31 24 45 11 31 5 14Z M2 2 15 7 10 11Z M46 2 33 7 38 11Z',
    ink: 'M24 6 38 16 33 30 24 40 15 30 10 16Z',
    shade: 'M24 6 38 16 33 30 24 40Z',
    honey: 'M24 5 32 17 24 41 16 17Z M24 44 36 30 43 14 39 34Z',
    light: 'M24 0 24 6 10 16 15 30 24 45 11 31 5 14Z M5 14 24 20 43 14 37 22 24 24 11 22Z',
    ivory: 'M24 5 24 20 16 17Z M24 20 32 17 24 41Z M2 2 15 7 10 9Z M46 2 33 7 38 9Z',
  },
  eidra: {
    bronze:
      'M24 2 30 18 47 24 30 30 24 46 18 30 1 24 18 18Z M5 5 17 11 11 17Z M43 5 37 17 31 11Z M5 43 11 31 17 37Z M43 43 31 37 37 31Z',
    gold: 'M24 0 30 18 48 24 30 30 24 48 18 30 0 24 18 18Z M3 4 14 10 9 15Z M45 4 39 15 34 10Z M3 44 9 33 14 38Z M45 44 34 38 39 33Z',
    shade: 'M24 0 30 18 48 24H24Z M24 48 18 30 0 24H24Z',
    ink: 'M24 11 28 20 37 24 28 28 24 37 20 28 11 24 20 20Z',
    light: 'M24 0 24 11 19 19 0 24 18 18Z M24 48 24 37 29 29 48 24 30 30Z M24 15 30 24 24 33 18 24Z',
    ivory: 'M24 15V33L18 24Z M3 4 14 10 11 12Z M45 4 39 15 37 12Z M45 44 34 38 37 36Z M3 44 9 33 11 36Z',
  },
}
var h2 = `
  <path fill="#ac6c29" d="M24 2 44 9 41 27Q38 37 24 47 10 37 7 27L4 9Z"/>
  <path fill="#ffde91" d="M24 2 44 9 39 12 24 7 9 12 4 9Z"/>
  <path fill="#fff3bf" d="M4 9 9 12 11 26Q14 35 24 42V47Q10 37 7 27Z"/>
  <path fill="#f9bb58" d="M44 9 41 27Q38 37 24 47V42Q34 35 37 26L39 12Z"/>
  <path fill="#382410" d="M24 7 39 12 37 26Q34 35 24 42 14 35 11 26L9 12Z"/>
  <path fill="#82541e" d="M24 10 12 14 14 25 24 38Z"/>
  <path fill="#ffdc84" d="M24 10 27.5 20 36 22 27.5 25 24 37 20.5 25 12 22 20.5 20Z"/>
  <path fill="#fffbe0" d="M24 10V22H12L20.5 20ZM24 22H36L27.5 25 24 37Z"/>`,
  u2 = `
  <path fill="#ffbc69" d="M5 36 8 18 17 9 24 5 31 9 40 18 43 36 29 46H19Z"/>
  <path fill="#92411c" d="M24 5 31 9 40 18 43 36 29 46H24Z"/>
  <path fill="#351810" d="M24 23 5 15 9 27 18 31 15 44 24 48 33 44 30 31 39 27 43 15Z"/>
  <path fill="#ffe1a3" d="M2 9 20 18 24 25 6 18ZM46 9 28 18 24 25 42 18Z"/>
  <path fill="#e37b36" d="M2 9 6 18 21 24 24 29 8 23Z M46 9 42 18 27 24 24 29 40 23Z"/>
  <path fill="#ffcb75" d="M24 1 30 8 27 28 24 38 21 28 18 8Z"/>
  <path fill="#cf5d22" d="M24 1 30 8 27 28 24 38Z"/>
  <path fill="#fff1c4" d="M24 1 18 8 24 18Z M8 26 16 32 13 40 5 36Z"/>
  <path fill="#ffa24f" d="M40 26 32 32 35 40 43 36Z"/>
  <path fill="#e58237" d="M5 36 13 40 16 32 16 46Z M43 36 35 40 32 32 32 46Z"/>`,
  f2 = `
  <path fill="#ff7656" d="M17 19 8 10 14 12 16 4 21 10 24 0 27 10 32 4 34 12 40 10 31 19Z"/>
  <path fill="#fd482e" d="M13 29Q-1 25 2 2 6 15 18 17H30Q42 15 46 2 49 25 35 29Z"/>
  <path fill="#ffb789" d="M2 2Q6 15 18 17L13 21Q4 15 2 2ZM46 2Q42 15 30 17L35 21Q44 15 46 2Z"/>
  <path fill="#7b1517" d="M3 16 15 23 14 28Q6 25 3 16M45 16 33 23 34 28Q42 25 45 16"/>
  <path fill="#ff7656" d="M24 10 39 20 36 27 40 33 33 36 30 45 24 48 18 45 15 36 8 33 12 27 9 20Z"/>
  <path fill="#c62b27" d="M24 10 39 20 36 27 40 33 33 36 30 45 24 48Z"/>
  <path fill="#ffd7a2" d="M8 18 19 21 24 28 13 24ZM40 18 29 21 24 28 35 24ZM24 10 27 16 24 22 21 16Z"/>
  <path fill="#2a0c0c" d="M11 24 22 29 20 33 14 31ZM37 24 26 29 28 33 34 31ZM24 31 27 37H21ZM18 37 21 40 20 46ZM30 37 27 40 28 46ZM23 40H25L24 48Z"/>`,
  X = {
    easy: h2,
    hard: u2,
    nightmare: f2,
  }
var p2 = {
    tap: 'M7 10a5.5 5.5 0 1 1 9-1M10 14V6a1.5 1.5 0 0 1 3 0v5l5 1.4q2 .5 2 2.6l-1 6H9l-5-6q-1-2 1-2.5L10 16z',
    swap: 'M3 8h17l-5-5m6 13H4l5 5',
    air: 'M2 16l10-9 10 9-10-4zM6 20l6-4 6 4',
    chain: 'M3 12l4-4 4 4-4 4ZM13 12l4-4 4 4-4 4ZM9 12h6',
    rotate: 'M6 7c-3 1-5 2.6-5 4.8C1 15 6 18 12 18s11-3 11-6.2c0-2.2-2-3.8-5-4.8M8 14l4 4-4 4M10 5h4m-2-2v9',
    trophy: 'M7 3h10v6c0 4-3 6-5 6s-5-2-5-6zM7 5H3q0 6 5 6m9-6h4q0 6-5 6m-4 4v4m-5 2h10m-8 0 1-2h4l1 2',
    check: 'M4 12l5 5L21 5',
    info: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM10 11h2v6m-2 0h4M12 6.5v2',
    time: 'M6 2h12M6 22h12M8 2v4q0 3 4 6-4 3-4 6v4m8 0v-4q0-3-4-6 4-3 4-6V2m-8 16h8M9 7h6',
    left: 'M15 5l-7 7 7 7',
    right: 'M9 5l7 7-7 7',
    mute: 'M3 9h4l6-5v16l-6-5H3zM17 9l5 6m0-6-5 6',
    music:
      'M9 17V5l12-3v12M9 9l12-3M9 17a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0Zm12-3a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0Z',
    effects: 'M3 10v4m4-9v14M12 2v20m5-15v10m4-7v4',
    voices: 'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 10v1a7 7 0 1 0 14 0v-1m-7 8v4m-4 0h8',
    stop: 'M5 5h14v14H5z',
    play: 'M6 3l14 9L6 21Z',
    sound: 'M2 9h4l6-5v16l-6-5H2zM16 8q4 4 0 8M19 5q7 7 0 14',
    graphics: 'M2 4h20v13H2zM12 17v4m-5 0h10M5 14l4-5 3 3 3-5 4 7',
    mail: 'M2 5h20v14H2zM2 6l10 7 10-7M2 19l7-8m13 8-7-8',
    external: 'M5 19 19 5M6 5h13v13',
    fullscreen: 'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',
    keys: 'M2 5h20v14H2zM5 9h2m2 0h2m2 0h2m2 0h2M5 12h2m2 0h2m2 0h2m2 0h2M7 15h10',
    close: 'M5 5l14 14M5 19 19 5',
    pause: 'M8 5v14M16 5v14',
    lock: 'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 4v3',
    reset: 'M4 4v6h6M4 10a8.5 8.5 0 1 1 1 7',
    move: 'M12 2v20M2 12h20M8 6l4-4 4 4M6 8l-4 4 4 4m2 2 4 4 4-4m2-10 4 4-4 4',
    look: 'M2 12Q12-3 22 12 12 27 2 12Zm14 0a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
    zoom: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 7 7M6 10h8m-4-4v8',
    controller:
      'M7 6h10q3 0 4 5l1 6q0 4-3 2l-4-4H9l-4 4q-3 2-3-2l1-6q1-5 4-5ZM7.5 8.5v5M5 11h5m4.5 1h2m0-2h2',
  },
  g2 = {
    ink: '#28150d',
    shade: '#683519',
    bronze: '#b26525',
    honey: '#ec9e3d',
    gold: '#ffcb68',
    light: '#ffe39c',
    ivory: '#fff9d9',
  }
function m2(e) {
  return Object.entries(e)
    .map(([t, M]) => '<path fill="' + g2[t] + '" d="' + M + '"/>')
    .join('')
}
var i2 = new Map(
  Object.entries({
    ...emblems,
    ...n2,
  }).map(([e, t]) => [e, m2(t)]),
)
function skillButtonInfo(e) {
  return i2.get(e)
}
function tierIcon(e) {
  return Object.hasOwn(X, e)
    ? '<svg class="tier-emblem" aria-hidden="true" viewBox="0 0 48 48">' + X[e] + '</svg>'
    : i2.has(e)
      ? '<svg class="emblem" aria-hidden="true" viewBox="0 0 48 48">' + skillButtonInfo(e) + '</svg>'
      : '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.6"><path d="' +
        p2[e] +
        '"/></svg>'
}
var j = {
  jump: {
    name: '跳跃 / 二段跳',
    path: 'M7 15 16 5l9 10M16 6v17M6 25q10 5 20 0M9 19v3m14-3v3',
  },
  swap: {
    name: '切换武器',
    path: 'M2 15A14 14 0 0 1 26 6l2.8 4.2m-1-7.3 1 7.3-7-1.5M30 17A14 14 0 0 1 6 26l-2.8-4.2m1 7.3-1-7.3 7 1.5',
  },
}
function c(e, t, M) {
  let n = document.createElement(e)
  return (t && (n.className = t), M.append(n), n)
}
function a2(e, t) {
  e.textContent !== t && (e.textContent = t)
}
function o2(e, t, M) {
  let n = c('div', 'deck-meter ' + t, e)
  c('strong', 'deck-name', n).textContent = M
  let r = c('span', 'deck-number', n),
    Z = c('div', 'deck-channel', n),
    i = c('i', '', Z)
  ;(n.setAttribute('role', 'meter'), n.setAttribute('aria-label', M))
  let l, g
  return (h, o) => {
    let s = clamp(h)
    if (s === l && o === g) return
    ;(o !== g && n.setAttribute('aria-valuemax', String(o)),
      (g = o),
      (l = s),
      (i.style.transform = 'scaleX(' + s + ')'))
    let u = s * o,
      m = t === 'energy' ? Math.floor(u) : Math.ceil(u - 1e-8)
    ;(n.setAttribute('aria-valuenow', String(m)), a2(r, m + ' / ' + o))
  }
}
function k2(e) {
  let t = c('div', 'deck-timing', e)
  ;((t.hidden = !0), c('span', '', t))
  let M = c('div', '', t)
  return (c('i', '', M), c('b', '', M), new N(t))
}
function createSkillIcon(e) {
  if (!j[e]) return null
  let t = 'http://www.w3.org/2000/svg',
    M = document.createElementNS(t, 'svg'),
    n = document.createElementNS(t, 'path')
  return (
    M.setAttribute('viewBox', '0 0 32 32'),
    M.setAttribute('aria-hidden', 'true'),
    n.setAttribute('d', j[e].path),
    M.append(n),
    M
  )
}
function Z2(e, t) {
  let M = c('div', 'deck-kit ' + (t ? 'reserve' : 'drawn'), e)
  M.setAttribute('role', 'group')
  let n = c('div', 'deck-keys', M)
  return {
    group: M,
    keys: n,
    reserve: t,
    slots: [],
  }
}
function c2(e, t) {
  ;((e.skill = t), e.describe(D(t.weapon) + ' \xB7 ' + t.name), paintEmblem(e.art, t))
}
function s2(e, t, M, n, r) {
  let { group: Z, slots: i, reserve: l } = e,
    g = D(t)
  ;(Z.setAttribute('aria-label', (l ? 'Secondary weapon' : 'Active weapon') + ' \xB7 ' + g),
    (Z.dataset.kit = t))
  let h = $(t, M).filter((o) => !l || o.reserve)
  for (let [o, s] of h.entries()) {
    let u = l ? _(s.binding) : s.binding,
      m = u === 'dash' || u === 'roll',
      b = (i[o] ??= n(m ? r : e.keys, u, s.binding))
    ;((b.ground = s), (b.air = s.airSkill?.iconUrl && airVariant(s)), c2(b, s))
  }
}
function l2(e, t, M) {
  let n = Math.ceil(clamp(t) * 100)
  ;(e.tick !== n &&
    ((e.tick = n),
    (e.dial.style.background = n ? 'conic-gradient(#040812da ' + n + '%, transparent 0)' : '')),
    a2(e.dial, M <= 0.01 ? '' : M >= 3 ? String(Math.ceil(M)) : (Math.ceil(M * 10) / 10).toFixed(1)))
}
var v2 = () => !1
function Q2(e, t, M) {
  if (!e.charges) {
    let Z = c('span', 'deck-charges', e.button)
    ;(Z.setAttribute('aria-hidden', 'true'), (e.meter = Z), (e.charges = [c('i', '', Z), c('i', '', Z)]))
  }
  let n = mobilityCharges(t, M)
  n !== e.count && ((e.count = n), e.button.setAttribute('aria-description', n + ' / 2'))
  let r = 2 - (t.fullAt - M) / t.recharge
  for (let Z = 0; Z < 2; Z++) {
    let i = e.charges[Z],
      l = Z < n ? 100 : Math.floor(clamp(r - Z) * 100)
    i.fill !== l && ((i.fill = l), i.style.setProperty('--refill', l + '%'))
  }
  return n
}
function L2(e, t, M, n) {
  let r = new Set()
  e.addEventListener('pointerdown', (i) => {
    i.button !== 0 ||
      e.disabled ||
      (i.preventDefault(),
      e.setPointerCapture(i.pointerId),
      e.classList.add('pressed'),
      r.add(i.pointerId),
      M(i.pointerId, t))
  })
  function Z(i) {
    r.delete(i.pointerId) && (r.size || e.classList.remove('pressed'), n(i.pointerId))
  }
  for (let i of ['pointerup', 'pointercancel', 'lostpointercapture']) e.addEventListener(i, Z)
  e.addEventListener('click', (i) => {
    i.detail || e.disabled || (M(t, t), n(t))
  })
}
function r2(e, t, M, n) {
  let { slots: r, reserve: Z } = e,
    i = Z ? t.secondary : t.weapon,
    l = t.cooldownsFor(i),
    g = t.lastUseFor(i),
    h = !1
  for (let o of r) {
    let { id: s } = o.ground
    if (o.air) {
      let V = (
        s === 'ult'
          ? (t.trinity?.aerial ?? t.unit.y > 0.15)
          : t.attack?.id === s
            ? t.attack.aerial
            : t.unit.air > t.clock
      )
        ? o.air
        : o.ground
      o.skill !== V && c2(o, V)
    }
    let { button: u, skill: m } = o,
      b = n(s, Z)
    u.disabled !== b && (u.disabled = b)
    let x = !Z && M === s,
      H = g[s] ?? -1 / 0,
      A = l[s] ?? 0,
      v = x ? 0 : Math.max(0, A - t.clock),
      S = s === 'ult',
      O = S ? t.energy === 1 || t.charging : !Z && (t.attack?.id === s || t.clock - H < 0.24),
      k = b ? 0 : t.linkFor(s, i)
    if (
      ((h ||= k > 1),
      o.link !== k &&
        ((o.link = k),
        k > 1
          ? (u.dataset.link = o.dial.dataset.link = k)
          : (delete u.dataset.link, delete o.dial.dataset.link)),
      u.classList.toggle('active', O),
      u.classList.toggle('follow', x),
      isMobilityAction(s) && t.unit?.mobility)
    ) {
      let f = t.unit.mobility,
        V = Q2(o, f, t.clock)
      l2(o, v / (V && f.duration ? f.duration : f.recharge), V ? 0 : v)
      continue
    }
    o.meter &&
      (o.meter.remove(), u.removeAttribute('aria-description'), (o.meter = o.charges = o.count = null))
    let P = S && !t.charging ? 1 - t.energy : v / Math.max(0.01, A - H)
    l2(o, P, v)
  }
  return h
}
function renderSkillButtons(e, t, { press: M, release: n, inspect: r } = {}) {
  e.replaceChildren()
  let Z = k2(e),
    i = c('div', 'deck-vitals', e),
    l = o2(i, 'health', '生命'),
    g = o2(i, 'energy', '能量'),
    h = c('div', 'deck-marks', i)
  ;(h.setAttribute('role', 'meter'),
    h.setAttribute('aria-label', 'Cinder Marks'),
    h.setAttribute('aria-valuemax', String(fusionFinisher.maxMarks)))
  let o = Array.from(
      {
        length: fusionFinisher.maxMarks,
      },
      () => c('i', '', h),
    ),
    s = Z2(e, !1),
    u = c('div', 'deck-keys mobility', e),
    m = Z2(e, !0),
    b,
    x,
    H,
    A = [],
    v
  function S() {
    for (let a of A) a()
  }
  function O(a, p) {
    ;((v = a
      ? {
          family: a,
          layout: p,
        }
      : null),
      S())
  }
  function k(a, p, w = p) {
    let d = c('button', 'deck-slot', a)
    ;((d.type = 'button'), (d.dataset.skill = p), (d.dataset.slot = w))
    let F = c('span', 'deck-art', d),
      q = createSkillIcon(p)
    q && d.append(q)
    let T = c('span', 'deck-dial', d),
      Q = c('kbd', '', d),
      L
    function C() {
      let y = v ? [v.layout.labelFor(p, v.family)].filter(Boolean) : skillShortcut(t, p)
      ;((Q.textContent = (y[0] ?? '').replace('Mouse ', 'M').replace(' ', '')),
        (Q.hidden = !Q.textContent),
        Q.classList.toggle('compact', Q.textContent.length > 3),
        d.setAttribute('aria-label', y.length ? L + ' (' + y.join(' / ') + ')' : L))
    }
    A.push(C)
    function I(y) {
      ;((L = y), C())
    }
    ;(j[p] && I(j[p].name), M && L2(d, p, M, n))
    let E = {
      button: d,
      art: F,
      dial: T,
      describe: I,
    }
    return (r?.(d, p, () => E.skill ?? null), E)
  }
  let P = k(i, 'swap'),
    f = P.button,
    V = c('span', 'deck-art deck-partner', f),
    B = k(u, 'jump').button
  function d2(a, p = v2) {
    let { weapon: w, secondary: d } = a
    ;((b !== w || x !== d) &&
      ((b = w),
      (x = d),
      e.classList.toggle('paired', !!d),
      (m.group.hidden = h.hidden = f.hidden = !d),
      s2(s, w, d, k, u),
      delete e.dataset.reserve,
      d &&
        (s2(m, d, w, k, u),
        P.describe(j.swap.name + ' \xB7 ' + D(d)),
        paintEmblem(V, m.slots.find((Q) => Q.skill.binding === 'attack').skill))),
      l(a.hero.hp, a.heroHealth),
      g(a.energy, a.energyLimit))
    let F = Z.timing(a)
    r2(s, a, F, p)
    let q = a.canAirJump ? 'ready' : a.airSpent || a.hero.y > 0.06 ? 'spent' : 'ground'
    B.dataset.air !== q && (B.dataset.air = q)
    let T = p('jump', !1)
    if ((B.disabled !== T && (B.disabled = T), d)) {
      let Q = r2(m, a, F, p),
        L = p('swap', !0)
      f.disabled !== L && (f.disabled = L)
      let C = !L && a.canSwap,
        I = !L && !!a.attack && a.attack.id !== 'hurt' && !a.charging
      I !== 'chaining' in f.dataset && (I ? (f.dataset.chaining = '') : delete f.dataset.chaining)
      let E = C ? 'ready' : Q ? 'link' : 'locked'
      if (
        (f.dataset.state !== E && ((f.dataset.state = E), f.setAttribute('aria-disabled', String(!C))),
        a.marks !== H)
      ) {
        ;((H = a.marks), h.setAttribute('aria-valuenow', String(H)))
        for (let y = 0; y < o.length; y++) o[y].classList.toggle('lit', y < H)
      }
    }
  }
  return {
    update: d2,
    controllerChanged: O,
    relabel: S,
  }
}
export {
  emblems,
  paintEmblem,
  createSkillIcon,
  renderSkillButtons,
  skillButtonInfo,
  tierIcon,
}
