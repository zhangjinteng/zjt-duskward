// 按武器收录动作片段、采样参数与配套特效。修改片段标识时核对技能引用和挂点轨迹。
import {
  shieldSkillInfoData,
  fistSkillInfoData,
  greatswordSkillInfoData,
} from './weapon-descriptions.ts'
import { v as aa, x as ia } from './attack-preview.js'
import {
  M as la,
  N as da,
  R as pa,
  a as vt,
  c as T,
  d as k,
  e as M,
  f as vector33,
  g as vector322,
  h as I,
} from '../effects/brush-strokes.js'
import { Ic as Vector3 } from '../vendor/three-webgl.js'
import { clamp, smoothStep01 } from '../combat/unit.js'
import { cueCounts, cueFiles } from './labels.js'
import {
  isHero,
  isPrimaryEcho,
  createActor,
  setClip,
  clamp as clampRef,
  lerp,
  easeOutCubic,
  q as TAU,
} from '../animation/idle.ts'
import { defineGetters } from '../core/exports.ts'

// 子模块按原动作表的初始化顺序排列。末尾保留游戏和图标生成脚本使用的名称。
import { Mr, Gs, kr, Va, Oe } from './weapon-motions/effects.js'
import { Ut, tt, Us, at, kt, Jt, bt, Vt, ue, ao, bs } from './weapon-motions/choreography.js'
import { N0, x0, Du, Hu } from './weapon-motions/showcase.js'
import { Uu, Qa } from './weapon-motions/audio.js'
import { ct, Tt, D, O, St, dt, Qt, Ot, Xt, $t } from './weapon-motions/projectile.js'
import { h6, u6 } from './weapon-motions/gunfire.js'
import { Ca } from './weapon-motions/impact.js'
import { io, ss, Cr, pt, ut, mp, ji } from './weapon-motions/shield.js'
import { Dp, wl } from './weapon-motions/bow.js'
import { km, mh, Nl } from './weapon-motions/dual.js'
import { b_, _h, Ho, as } from './weapon-motions/combo.js'
import {
  P2,
  a2,
  T2,
  i2,
  I2,
  z2,
  C2,
  l2,
  A2,
  Z2,
  R2,
  d2,
  F2,
  p2,
  D2,
  h2,
  H2,
  u2,
  B2,
  f2,
  G2,
  m2,
  U2,
  _2,
  O2,
  g2,
  W2,
  w2,
  E2,
  v2,
  Y2,
  y2,
  K2,
  M2,
  J2,
  k2,
  X2,
  V2,
  c2,
  En,
  zo,
  Wt,
  Ze,
} from './weapon-motions/gunner-effects.js'
import { jh, Ph, Mg, Qh } from './weapon-motions/gunner.js'
import { Oh, jd } from './weapon-motions/gun-sword.js'
import { l1, K, Zt, Ft, Bt, B, Zo, xs, Qo, Yo, qe, Ko, d1, Gt, xd } from './weapon-motions/fists.js'
import { Mw, kw } from './weapon-motions/fists-thunder.js'
import { ov, sv, V3 } from './weapon-motions/scythe.js'
import { Tv, Iv, r0 } from './weapon-motions/staff.js'
import { py, hy, w0 } from './weapon-motions/greatsword.js'
import { sM, eM, I0 } from './weapon-motions/spear.js'

export {
  Ut as a,
  tt as b,
  Us as c,
  at as d,
  kt as e,
  Jt as f,
  bt as g,
  Vt as h,
  ue as i,
  ao as j,
  bs as k,
  N0 as l,
  x0 as m,
  Du as n,
  Hu as o,
  io as p,
  ss as q,
  Cr as r,
  pt as s,
  ut as t,
  mp as u,
  Dp as v,
  km as w,
  mh as x,
  Uu as y,
  Qa as z,
  h6 as A,
  u6 as B,
  b_ as C,
  _h as D,
  Ho as E,
  as as F,
  jh as G,
  Ph as H,
  Mg as I,
  Oh as J,
  l1 as K,
  K as L,
  Zt as M,
  Ft as N,
  Bt as O,
  B as P,
  Zo as Q,
  xs as R,
  Qo as S,
  Yo as T,
  qe as U,
  Ko as V,
  d1 as W,
  Gt as X,
  Ca as Y,
  Mw as Z,
  kw as _,
  ov as $,
  sv as aa,
  Tv as ba,
  Iv as ca,
  py as da,
  hy as ea,
  sM as fa,
  eM as ga,
}
