/** 攻击阶段之间的返回值。发招、转阶段、追击由不同分支产生，不能假定每次都给出动作。 */
import type * as Duel from './duel.ts'

export type Next = (Duel.Response & { leadAim?: number }) | null | undefined

export type Mirror =
  | Extract<Duel.Response, { move: Duel.Pattern }>
  | { pursuing: boolean; move?: never; kind?: never; options?: never }

export type Chain =
  | { move: Duel.Pattern; kind: string; leadAim?: number; transit?: never }
  | { transit: { entry: number; exit: number }; move?: never; kind?: never; leadAim?: never }

export type Interruption =
  | { kind: 'airPursuit' | 'footwork' }
  | { kind: 'cast'; move: Duel.Pattern; warnKind: string; options?: Duel.CastOptions; leadAim?: number }

// 短路判断未通过时返回 false，后面的可选链查询阶段和招式都得到 undefined。
export type Skipped = false & { stage?: never; move?: never; kind?: never }

export interface Footwork {
  combo?: string
  mindgame?: string
  arena?: string
  adapt?: string
  blocked?: boolean
  ward?: boolean
  met?: boolean
  rest?: number
  pursue?: boolean
  keepRead?: boolean
  carrySpeed?: number
  attack?: string
  counter?: Duel.Pattern | null
}
