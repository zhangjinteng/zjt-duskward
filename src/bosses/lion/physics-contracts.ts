import type * as C from 'cannon-es'

/** Internal Cannon classes have the same API, but private TS fields have nominal identity. */
type PhysicsEvent = { type: string; target?: object }
type Listener = (event: PhysicsEvent) => void
interface LocalEvents {
  addEventListener(type: string, listener: Listener): LocalEvents
  hasEventListener(type: string, listener: Listener): boolean
  hasAnyEventListener(type: string): boolean
  removeEventListener(type: string, listener: Listener): LocalEvents
  dispatchEvent(event: PhysicsEvent): LocalEvents
}
export type PublicRay = Pick<C.Ray, keyof C.Ray>
type PhysicsClass = typeof C.Ray | typeof C.EventTarget | typeof C.Equation | typeof C.Box

/** A bare equation has no shapes until contact dispatch. Box builds its hull in its constructor. */
type LocalInstance<T extends PhysicsClass> = T extends typeof C.Ray
  ? PublicRay & { updateDirection(): void }
  : T extends typeof C.Equation
    ? Omit<C.Equation, 'si' | 'sj'> & Partial<Pick<C.Equation, 'si' | 'sj'>>
    : T extends typeof C.Box
      ? Omit<C.Box, 'convexPolyhedronRepresentation'> & { convexPolyhedronRepresentation: C.ConvexPolyhedron | null }
      : LocalEvents

export type LocalConstructor<T extends PhysicsClass> = Omit<T, 'prototype'> & {
  new (...args: ConstructorParameters<T>): LocalInstance<T>
}
