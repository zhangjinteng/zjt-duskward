// 同一技能槽在不同武器下可指向不同片段。查找动作时同时保留武器和技能标识。
var airUltimateClip = 'nodachi_ultimate_attack_air_all',
  weaponClips = {
    nodachi: {
      attack: 'nodachi_combo_attack_01_all',
      arc: 'nodachi_skill_04',
      undertow: 'nodachi_skill_06_sequence',
      ult: 'nodachi_ultimate_attack_all',
    },
    gunner: {
      arc: 'gun_skill_g_rapid_explosion_all',
      sky: 'gun_skill_l_jumptwistshot_a_all',
      undertow: 'gun_skill_b_all',
      ult: 'gun_skill_c_d_merge',
    },
    'gun-sword': {
      attack: 'gun_sword_combo_attack_01_all',
      lastLight: 'gun_sword_skill_01_sequence',
      undertow: 'gun_sword_skill_05_sequence',
      ult: 'gun_sword_combo_attack_03_all',
    },
  }
export { airUltimateClip as a, weaponClips as b }
