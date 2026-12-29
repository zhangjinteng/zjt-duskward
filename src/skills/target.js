var t = Object.freeze([]),
  r = (e, s) =>
    s.length
      ? {
          ...e,
          skills: [...s, ...(e.skills ?? t)],
        }
      : e
function l(e) {
  if (!e) return e
  let s = {
    ...e,
    skills: e.skills && t,
  }
  return (delete s.target, s)
}
export { r as a, l as b }
