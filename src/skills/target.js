// 新增技能插到已有输入之前。清理目标时复制输入并清空技能队列，保留其他操作状态。
var emptySkills = Object.freeze([]),
  prependSkills = (input, skills) =>
    skills.length
      ? {
          ...input,
          skills: [...skills, ...(input.skills ?? emptySkills)],
        }
      : input
function clearSkillTarget(input) {
  if (!input) return input
  let cleared = {
    ...input,
    skills: input.skills && emptySkills,
  }
  return (delete cleared.target, cleared)
}
export { prependSkills as a, clearSkillTarget as b }
