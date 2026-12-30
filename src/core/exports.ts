/** 延迟读取技能和演出模块。保留可枚举的 getter，避免循环依赖在初始化时取值。 */
const defineProperty = Object.defineProperty
export function defineGetters<T extends Record<string, () => unknown>>(
  target: object,
  getters: T,
): asserts target is { readonly [Key in keyof T]: ReturnType<T[Key]> } {
  for (const key in getters) {
    defineProperty(target, key, { get: getters[key]!, enumerable: true })
  }
}
