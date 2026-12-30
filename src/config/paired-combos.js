// 双武器顺序决定演示脚本。每条提示依次给出触发秒数、技能、武器和可选的蓄力参数。
var pairedCombos = {
  'gunner+nodachi': {
    gap: 4.75,
    cues: [
      [0.25, 'tempest', 'gunner'],
      [0.84, 'sky', 'nodachi'],
      [1.34, 'arc', 'gunner'],
      [1.86, 'drawcut', 'nodachi'],
      [2.28, 'sky', 'gunner'],
      [2.98, 'ult', 'nodachi'],
    ],
  },
  'nodachi+gunner': {
    gap: 4.75,
    cues: [
      [0.25, 'drawcut', 'nodachi'],
      [
        0.62,
        'starfall',
        'gunner',
        {
          hold: 0.9,
        },
      ],
      [1.71, 'sky', 'nodachi'],
      [2.18, 'sky', 'gunner'],
      [2.72, 'arc', 'nodachi'],
      [3.24, 'ult', 'gunner'],
    ],
  },
  'gun-sword+nodachi': {
    gap: 4.75,
    cues: [
      [0.25, 'sky', 'gun-sword'],
      [0.78, 'arc', 'nodachi'],
      [1.56, 'arc', 'gun-sword'],
      [1.84, 'arc', 'gun-sword'],
      [2.29, 'sky', 'nodachi'],
      [2.93, 'ult', 'gun-sword'],
    ],
  },
  'nodachi+gun-sword': {
    gap: 3.45,
    cues: [
      [0.25, 'attack', 'nodachi'],
      [0.55, 'arc', 'gun-sword'],
      [0.83, 'arc', 'gun-sword'],
      [1.28, 'sky', 'nodachi'],
      [1.86, 'sky', 'gun-sword'],
      [2.42, 'ult', 'nodachi'],
    ],
  },
  'gun-sword+gunner': {
    gap: 4.75,
    cues: [
      [0.25, 'arc', 'gun-sword'],
      [0.53, 'arc', 'gun-sword'],
      [1.02, 'sky', 'gunner'],
      [1.68, 'sky', 'gun-sword'],
      [2.09, 'arc', 'gunner'],
      [2.74, 'ult', 'gun-sword'],
    ],
  },
  'gunner+gun-sword': {
    gap: 4.75,
    cues: [
      [0.25, 'roll', 'gunner'],
      [0.56, 'attack', 'gunner'],
      [0.81, 'sky', 'gun-sword'],
      [1.36, 'arc', 'gunner'],
      [2.08, 'arc', 'gun-sword'],
      [2.46, 'ult', 'gunner'],
    ],
  },
}
export { pairedCombos }
