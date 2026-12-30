// Authoring tools receive untyped values from JS and JSON. Prove only the fields
// actually read here, leaving boss-specific state and mod data intact.
export type Check<T> = (value: unknown) => value is T
export type Checked<C> = C extends Check<infer T> ? T : never
export const record = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v)
export const text = (v: unknown): v is string => typeof v === 'string'
export const id = (v: unknown): v is string => text(v) && v.length > 0
export const flag = (v: unknown): v is boolean => typeof v === 'boolean'
export const finite = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v)
export const natural = (v: unknown): v is number => finite(v) && Number.isSafeInteger(v) && v >= 0
export const count = (v: unknown): v is number => natural(v) && v > 0
export const positive = (v: unknown): v is number => finite(v) && v > 0
export const nullable =
  <T>(test: Check<T>) =>
  (v: unknown): v is T | null =>
    v === null || test(v)
export const list =
  <T>(test: Check<T>) =>
  (v: unknown): v is readonly T[] =>
    Array.isArray(v) && Array.from<unknown>(v).every(test)
export const dict =
  <T>(test: Check<T>) =>
  (v: unknown): v is Readonly<Record<string, T>> =>
    record(v) && Object.values(v).every(test)
export const oneOf =
  <const T extends readonly string[]>(...keys: T) =>
  (v: unknown): v is T[number] =>
    text(v) && keys.includes(v)

type Fields = Record<string, Check<unknown>>
type View<F extends Fields> = { readonly [K in keyof F]: Checked<F[K]> }

export function shape<const F extends Fields>(fields: F): Check<View<F>> {
  const entries = Object.entries(fields)
  return (v): v is View<F> => record(v) && entries.every(([k, test]) => test(v[k]))
}

export function read<T>(test: Check<T>, value: unknown, path: string): T {
  if (!test(value)) throw new TypeError('Invalid ' + path)
  return value
}
