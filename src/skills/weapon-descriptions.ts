// 技能展示数据按动作资源名索引，命中结算仍使用技能实现中的时间轴。
export const shieldSkillInfoData = {
  sword_shield_coolswordshield_attack_b_throw: {
    role: 'Group taunt',
    cooldown: 10,
    range: 5,
    description: 'Raise your shield to draw the attention of up to three enemies attacking your allies.',
  },
  sword_shield_guard_all: {
    role: 'Ally protection',
    cooldown: 9,
    range: 4,
    description:
      'Link your shield to one nearby ally. Redirect the next hit to your guard before it reaches them.',
  },
  sword_shield_handsomeswordshield_impact: {
    role: 'Knockback',
    cooldown: 5,
    range: 3,
    description: 'Drive one enemy away from an ally with a shield hit. Immovable bosses stay put.',
  },
  sword_shield_skill_k: {
    role: '突进',
    cooldown: 4.2,
    range: 6,
    description: 'Rush behind your shield, then thrust as you catch a retreating enemy.',
  },
  sword_shield_skill_b: {
    role: 'Area sweep',
    cooldown: 3.8,
    range: 2.5,
    description: 'Spin in place and send twin arcs around you when enemies close in from both sides.',
  },
  sword_shield_skill_i_all: {
    role: '防御',
    cooldown: 3.2,
    range: 0,
    description: 'Hold to raise a curved barrier. Face the incoming volley to cover allies behind you.',
  },
  sword_shield_skill_a: {
    role: 'Leaping strike',
    cooldown: 4.8,
    range: 4.5,
    description: 'Leap forward and split the ground on landing. Catch an enemy just outside sword range.',
  },
  sword_shield_skill_e_all: {
    role: 'Charged area attack',
    cooldown: 6.5,
    range: 3,
    description: 'Plant your sword and hold to gather lightning. Release when enemies crowd the blade.',
  },
  sword_shield_skill_g_all: {
    role: '终结技',
    cooldown: 0,
    range: 8,
    description:
      'Cut through the group and call down a ring of blades. Save it to interrupt a dangerous cast.',
  },
  sword_shield_skill_c: {
    role: 'Launcher',
    cooldown: 3,
    range: 2,
    description: 'Sweep upward from the ground to lift a nearby enemy into an aerial combo.',
  },
  sword_shield_skill_d_all: {
    role: 'Aerial strike',
    cooldown: 5.2,
    range: 3.5,
    description: 'Dive sword first and send ice spikes out in a fan. Land just in front of a group.',
  },
  sword_shield_skill_f_all: {
    role: '空中砸击',
    cooldown: 6.4,
    range: 3,
    description:
      'Crash down behind your shield. A second shockwave catches enemies that stay near the impact.',
  },
  sword_shield_skill_h_all: {
    role: 'Shield charge',
    cooldown: 4.6,
    range: 6,
    description: 'Burst forward and smash through the front line to open a path for your team.',
  },
  sword_shield_skill_j_all: {
    role: 'Sustained damage',
    cooldown: 5.6,
    range: 2,
    description: 'Tap to chain four bursts of thrusts. Stay close while a staggered enemy recovers.',
  },
  sword_shield_skill_j_to_k_all: {
    role: 'Pursuit combo',
    cooldown: 7.4,
    range: 6,
    description: 'Build up a flurry, then charge after a retreating target with a piercing thrust.',
  },
  sword_shield_skill_l_all: {
    role: 'Diving charge',
    cooldown: 6.8,
    range: 8,
    description: 'Leap across the gap and land shield first. Catch a distant group before it can spread out.',
  },
  sword_shield_skill_m: {
    role: 'Quick strike',
    cooldown: 2.2,
    range: 2,
    description: 'Make one fast cut during a brief opening and recover in time to guard.',
  },
  sword_shield_skill_m_charge_hit: {
    role: 'Guard break',
    cooldown: 4.5,
    range: 3,
    description: 'Hold to strengthen a single slash. Release against a braced enemy to break its stance.',
  },
  sword_shield_skill_n: {
    role: '近战爆发',
    cooldown: 4.4,
    range: 4,
    description: 'Alternate sword cuts and shield hits to keep pressure on an enemy backing away.',
  },
  sword_shield_dsas_v3_buff: {
    role: 'Recovery',
    cooldown: 14,
    range: 0,
    description:
      'Raise your shield to restore health. Use a lull in the fight to recover before pushing forward.',
  },
  sword_shield_coolswordshield_attack_d_throw: {
    role: 'Returning throw',
    cooldown: 5.4,
    range: 3.5,
    description: 'Throw your shield in a returning arc to tag enemies just beyond your sword.',
  },
  sword_shield_coolswordshield_attack_c_throw: {
    role: 'Group pull',
    cooldown: 12,
    range: 6,
    description:
      'Drag up to three enemies in front of you into melee range to protect allies or group targets. Immovable bosses stay put.',
  },
  sword_shield_atk_aircombo_all: {
    role: '空中连招',
    cooldown: 7.2,
    range: 3.5,
    description: 'Each aerial hit summons a star. Land near a group to bring them all down together.',
  },
  sword_shield_atk_3combo_a_all: {
    role: 'Close combo',
    cooldown: 3.2,
    range: 2.5,
    description: 'Chain three cuts in place. Keep the target close for the crossing finish.',
  },
  sword_shield_atk_3combo_b_all: {
    role: 'Shield combo',
    cooldown: 3.6,
    range: 3,
    description: 'Follow a shield hit with a long thrust to catch a target stepping out of reach.',
  },
  sword_shield_atk_3combo_c_all: {
    role: 'Heavy combo',
    cooldown: 5.8,
    range: 6.5,
    description: 'Advance with three slower blows. Finish on a cluster to split the ground beneath it.',
  },
  sword_shield_atk_4combo_all: {
    role: 'Storm combo',
    cooldown: 6.4,
    range: 8,
    description:
      'Chase with three hits, then call down lightning on the fourth. Commit when the target is cornered.',
  },
  sword_shield_atk_shield_2combo_all: {
    role: 'Close burst',
    cooldown: 3.4,
    range: 2.5,
    description: 'Strike twice with the shield. The second hit bursts outward to clear space around you.',
  },
  sword_shield_dsas_v1_combo1: {
    role: '推进横扫',
    cooldown: 4.8,
    range: 6,
    description: 'Step through four cuts and finish wide to catch enemies crossing your path.',
  },
  sword_shield_dsas_v1_combo2: {
    role: 'Stance break',
    cooldown: 4.2,
    range: 4,
    description: 'Rush a guarding enemy with three quick hits. The last spin catches nearby targets too.',
  },
  sword_shield_dsas_v1_combo3: {
    role: 'Pursuit',
    cooldown: 5.8,
    range: 6,
    description: 'Open with one cut, then follow a dodging target with four more as it retreats.',
  },
  sword_shield_dsas_v1_combo4: {
    role: 'Defensive sweep',
    cooldown: 5.2,
    range: 5.5,
    description: 'Lead with your shield and cut across the front line after the enemy swings.',
  },
  sword_shield_dsas_v1_combo5: {
    role: 'Delayed thrust',
    cooldown: 6.2,
    range: 9,
    description: 'Open with two quick strikes. Let the enemy move back into reach before the final thrust.',
  },
  sword_shield_dsas_v1_combo6: {
    role: 'Closing slam',
    cooldown: 4.8,
    range: 5,
    description: 'Follow two measured blows with a rushing slam to catch enemies gathering ahead.',
  },
  sword_shield_dsas_v2_combo1: {
    role: 'Fast pursuit',
    cooldown: 4.1,
    range: 6.5,
    description: 'Close in with three quick cuts. Lightning lands on the last hit as the target retreats.',
  },
  sword_shield_dsas_v2_combo2: {
    role: 'Advancing burst',
    cooldown: 4.7,
    range: 4.5,
    description: 'Step into the pack with four hits. The last one bursts outward to reach the back row.',
  },
  sword_shield_dsas_v2_combo3: {
    role: 'Counterattack',
    cooldown: 5.2,
    range: 7,
    description: 'Answer a missed swing with two quick hits, then chase with three sweeping cuts.',
  },
  sword_shield_dsas_v3_combo_a: {
    role: 'Spinning combo',
    cooldown: 3.9,
    range: 4,
    description: 'Chain three slashes into a whirlwind when enemies gather around your target.',
  },
  sword_shield_dsas_v3_combo_b: {
    role: 'Delayed counter',
    cooldown: 5.6,
    range: 9,
    description: 'Wait out a long swing, then rush back in with three closely spaced cuts.',
  },
  sword_shield_dsas_v3_combo_c: {
    role: 'Wide combo',
    cooldown: 4.3,
    range: 5.5,
    description: 'Sweep across a moving group and finish with a crossing slash before it can scatter.',
  },
}

export const fistSkillInfoData = {
  fists_charge_attack_sequence: {
    role: '蓄力爆发',
    cooldown: 4.7,
    range: 2.5,
    description: 'Hold to gather power in one fist. Release a burst when the enemy closes to melee range.',
  },
  fists_charge_air_attack_sequence: {
    role: 'Charged aerial',
    cooldown: 5.3,
    range: 3,
    description: 'Charge a punch in midair and release to call lightning down on enemies below.',
  },
  fists_coolhandtohand_skill01: {
    role: 'Ground combo',
    cooldown: 4.8,
    range: 5,
    description: 'Step in with three palm strikes. Split the ground on the last hit to catch nearby enemies.',
  },
  fists_grz_rage_mode: {
    role: 'Damage boost',
    cooldown: 8.5,
    range: 0,
    description:
      'Settle into a stance that strengthens heavy blows. Prepare it while the enemy is still out of reach.',
  },
  fists_grz_skill_a: {
    role: 'Ground burst',
    cooldown: 3.6,
    range: 3,
    description: 'Step forward and crack the ground with one heavy blow as enemies bunch up.',
  },
  fists_grz_skill_b: {
    role: 'Close strike',
    cooldown: 2.2,
    range: 1.5,
    description: 'Swing a short hook across your front to catch an enemy moving past you.',
  },
  fists_grz_skill_c: {
    role: 'Rising strike',
    cooldown: 3,
    range: 2.5,
    description: 'Drive an upward strike through a nearby target. Catch an enemy as it leaves the ground.',
  },
  fists_grz_skill_d: {
    role: '突进',
    cooldown: 3.3,
    range: 5,
    description: 'Surge straight ahead with a body blow. Close the distance before your target can retreat.',
  },
  fists_grz_skill_e: {
    role: 'Spinning burst',
    cooldown: 3.7,
    range: 3.5,
    description:
      'Land three blows in quick succession and raise a whirlwind. Use the turn against enemies closing in.',
  },
  fists_grz_skill_f: {
    role: 'Counterattack',
    cooldown: 3.1,
    range: 4,
    description:
      'Answer a missed swing with a fast punch. Tap again for a crossing blow before the enemy recovers.',
  },
  fists_grz_skill_g: {
    role: 'Ground burst',
    cooldown: 2.9,
    range: 3.5,
    description:
      'Rush in low and split the ground. Use the quick impact against enemies stepping toward you.',
  },
  fists_grz_skill_h: {
    role: 'Charged combo',
    cooldown: 4.9,
    range: 2.5,
    description:
      'Hold to land a quick opening blow and charge the follow-up. Release as the enemy comes back into range for lightning.',
  },
  fists_grz_skill_i: {
    role: 'Rising burst',
    cooldown: 4,
    range: 3.5,
    description: 'Wind up for a rising punch, then tap again for a fast burst against nearby enemies.',
  },
  fists_grz_skill_j: {
    role: 'Wide strike',
    cooldown: 2.8,
    range: 2,
    description: 'Throw a broad hook in place to catch two enemies standing shoulder to shoulder.',
  },
  fists_grz_skill_k: {
    role: 'Opener',
    cooldown: 1.8,
    range: 2.5,
    description: 'Step in with a fast jab to take a brief opening before the next swing.',
  },
  fists_grz_skill_l: {
    role: 'Piercing strike',
    cooldown: 2.2,
    range: 3,
    description: 'Send a sharp pulse straight ahead. Catch an enemy just beyond the reach of a jab.',
  },
  fists_grz_skill_m: {
    role: 'Close strike',
    cooldown: 2.4,
    range: 2,
    description: 'Snap upward with a crossing burst. Use it when a target lands beside you.',
  },
  fists_grz_skill_n: {
    role: 'Two-hit burst',
    cooldown: 3,
    range: 2.5,
    description:
      'Follow a short punch with a crossing blow that bursts outward. Catch enemies beside your target.',
  },
  fists_grz_skill_o: {
    role: 'Quick combo',
    cooldown: 2.8,
    range: 2,
    description: 'Lead with a jab and sweep across on the next tap. Use the second hit against a sidestep.',
  },
  fists_grz_skill_p: {
    role: 'Spinning combo',
    cooldown: 3.8,
    range: 4,
    description:
      'Advance with two palm blows. The second raises a whirlwind when several enemies close around you.',
  },
  fists_grz_skill_q: {
    role: 'Lightning combo',
    cooldown: 4.4,
    range: 4.5,
    description:
      'Strike in two quick pairs. Time the second pair to bring lightning down as the enemy recovers.',
  },
  fists_grz_skill_r: {
    role: 'Ground finisher',
    cooldown: 3.4,
    range: 2.5,
    description: 'Crack the ground with a single close punch. Use it at the end of a stagger.',
  },
  fists_buff: {
    role: 'Damage boost',
    cooldown: 7.2,
    range: 0,
    description: 'Boost your next combination of punches before committing to a close exchange.',
  },
  fists_buff_air: {
    role: 'Aerial boost',
    cooldown: 6.6,
    range: 0,
    description: 'Empower your next airborne strike as you rise toward a target.',
  },
  fists_air_combo: {
    role: 'Air ultimate',
    cooldown: 0,
    range: 7.5,
    description:
      'Chase an airborne enemy with four blows. The final punch sends a coiling dragon through targets behind it.',
  },
  fists_combo_01: {
    role: 'Advancing combo',
    cooldown: 4.7,
    range: 6.5,
    description:
      'Advance in a straight line with five punches. The last erupts when you reach the middle of a group.',
  },
  fists_combo_02: {
    role: 'Pursuit combo',
    cooldown: 6.4,
    range: 12,
    description:
      'Pursue a distant target with rising hooks. Keep tapping to call lightning down at the end of the chase.',
  },
  fists_combo_03: {
    role: 'Ground combo',
    cooldown: 5.6,
    range: 7,
    description:
      'Press forward with six low strikes. Finish by splitting the ground along the enemy\u2019s retreat.',
  },
  fists_combo_04: {
    role: 'Delayed combo',
    cooldown: 5.9,
    range: 7.5,
    description:
      'Open with three crossing punches and wind up for a delayed fourth. Use a long recovery to land the finish.',
  },
  fists_combo_05_all: {
    role: 'Closing burst',
    cooldown: 5,
    range: 8,
    description: 'Rush a distant group with a flurry of punches. Tap again to end the rush in a whirlwind.',
  },
  fists_coolhandtohand_comboa: {
    role: 'Close combo',
    cooldown: 2.9,
    range: 1.5,
    description: 'Stay in place and chain three short jabs. Fit them between two slow enemy swings.',
  },
  fists_coolhandtohand_combob: {
    role: 'Wide combo',
    cooldown: 3.2,
    range: 2,
    description:
      'Land two fast punches and swing wide on the third. Cover a nearby target as it moves sideways.',
  },
  fists_coolhandtohand_comboc: {
    role: 'Delayed pair',
    cooldown: 3.5,
    range: 2.5,
    description:
      'Lead with a palm strike and pause before a forward burst. Time it for the enemy\u2019s next approach.',
  },
  fists_coolhandtohand_combod: {
    role: 'Burst combo',
    cooldown: 3.4,
    range: 3.5,
    description: 'Step through three hooks and burst outward. Use the short chain to break into a group.',
  },
  fists_coolhandtohand_comboe: {
    role: 'Lightning burst',
    cooldown: 3.8,
    range: 2.5,
    description:
      'Strike upward with both palms. Chain the final blow into lightning while the enemy stays close.',
  },
  fists_dynamichandv1_combo_a: {
    role: 'Ground combo',
    cooldown: 4.7,
    range: 5.5,
    description:
      'Drive forward through four punches. Break the ground on the last to catch enemies beyond the first.',
  },
  fists_dynamichandv1_combo_b: {
    role: 'Two-hit combo',
    cooldown: 2.6,
    range: 2,
    description: 'Jab once and cross back on the next tap. Punish a nearby enemy after it misses.',
  },
  fists_dynamichandv1_combo_c: {
    role: 'Spinning strike',
    cooldown: 3.2,
    range: 2.5,
    description: 'Start a whirlwind with one quick rising jab. Use it as enemies surround you.',
  },
  fists_dynamichandv1_combo_d: {
    role: 'Rising strike',
    cooldown: 2.4,
    range: 1.5,
    description: 'Deliver a short upward punch in place while an enemy is within arm\u2019s reach.',
  },
  fists_dynamichandv1_combo_e: {
    role: 'Wide finisher',
    cooldown: 4,
    range: 2.5,
    description:
      'Open with a jab and work toward a wide crossing punch. Catch a second enemy stepping into the final arc.',
  },
  fists_dynamichandv2_combo_a: {
    role: 'Piercing combo',
    cooldown: 4.6,
    range: 3.5,
    description:
      'Keep one target in front through five punches. Send the last blow straight through the line behind it.',
  },
  fists_dynamichandv2_combo_b: {
    role: 'Burst combo',
    cooldown: 4.3,
    range: 4,
    description: 'Follow a slow opening punch with two heavier blows. The third bursts across a tight group.',
  },
  fists_dynamichandv2_combo_c: {
    role: 'Lightning combo',
    cooldown: 5.6,
    range: 5.5,
    description:
      'Turn through a chain of blows and call down lightning on the last. Use it against enemies circling you.',
  },
  fists_grz_attack_3combo_all: {
    role: 'Ground combo',
    cooldown: 3.5,
    range: 3,
    description:
      'Tap through a short sequence of body blows. Crack the floor before the group can pull away.',
  },
  fists_grz_attack_4combo_all: {
    role: '收势连招',
    cooldown: 4.3,
    range: 5.5,
    description: 'Close the gap with four quick punches. Cross the last blow over a target trying to escape.',
  },
  fists_grz_attack_5combo_a_all: {
    role: 'Spinning combo',
    cooldown: 4.5,
    range: 4.5,
    description:
      'Rush into a group with a flurry of punches. Turn the final blow into a whirlwind around you.',
  },
  fists_grz_attack_5combo_b_all: {
    role: 'Sustained combo',
    cooldown: 5.8,
    range: 5.5,
    description:
      'Stay on a moving target with a string of quick blows. Keep tapping during a long opening to reach the last punch.',
  },
  fists_grz_attack_5combo_c_all: {
    role: 'Wide finisher',
    cooldown: 4.2,
    range: 3.5,
    description: 'Build up to a wide finishing hook. Start the windup while the enemy is staggered.',
  },
  fists_grz_attack_gauntlet_3combo_a_all: {
    role: 'Piercing combo',
    cooldown: 3.9,
    range: 3,
    description:
      'Press forward with three gauntlet blows. Aim the final straight punch at enemies standing in line.',
  },
  fists_grz_attack_gauntlet_3combo_b_all: {
    role: 'Close burst',
    cooldown: 3.7,
    range: 3,
    description:
      'Open quickly with a gauntlet strike and follow with two more. Catch nearby enemies in the final burst.',
  },
  fists_grz_attack_rapid_combo_all: {
    role: '终结技',
    cooldown: 0,
    range: 3.5,
    description:
      'Build lightning around your hands with each blow. The final punch unleashes a giant fist that drives the enemy into the ground.',
  },
}

export const greatswordSkillInfoData = {
  greatsword_dynamicgreatsword_skill_a: {
    role: 'Charged cleave',
    cooldown: 4.8,
    range: 3.5,
    description: 'Hold to gather power, then split the ground. Release as a group closes around you.',
  },
  greatsword_dynamicgreatsword_skill_b: {
    role: 'Wide sweep',
    cooldown: 3.2,
    range: 3,
    description: 'Send a wide arc across your front to catch enemies moving side by side.',
  },
  greatsword_dynamicgreatsword_skill_c: {
    role: 'Charged slam',
    cooldown: 5.8,
    range: 5,
    description:
      'Hold the blade overhead and release to call down lightning. Start the charge while your target recovers.',
  },
  greatsword_dynamicgreatsword_skill_d: {
    role: 'Burst combo',
    cooldown: 6.2,
    range: 5,
    description:
      'Drive an enemy back with three cuts. Tap again to erupt beneath the last cut and launch nearby enemies.',
  },
  greatsword_dynamicgreatsword_skill_e: {
    role: 'Spinning combo',
    cooldown: 5.1,
    range: 3.5,
    description:
      'Sweep twice, then tap again to raise a whirlwind. Save the spin for enemies on your flanks.',
  },
  greatsword_dynamicgreatsword_skill_f: {
    role: '终结技',
    cooldown: 0,
    range: 3.5,
    description:
      'Each slam opens three fissures. The fourth erupts into a crown of molten stone that breaks a group holding its ground.',
  },
  greatsword_tornado_attack_sequence: {
    role: 'Charged spin',
    cooldown: 5.4,
    range: 3.5,
    description: 'Hold to spin up, then release for a wide whirlwind when enemies surround you.',
  },
  greatsword_tornado_attack_air_sequence: {
    role: 'Air ultimate',
    cooldown: 0,
    range: 3,
    description:
      'Hold the spin to draw eight molten stones into orbit. Release over a group to rain them down in staggered waves.',
  },
  greatsword_dynamicgreatsword_buff: {
    role: '防御',
    cooldown: 3.2,
    range: 0,
    description: 'Plant your feet and raise a ward in front of you just before a heavy hit.',
  },
  greatsword_buff: {
    role: 'Damage boost',
    cooldown: 8,
    range: 0,
    description: 'Power up your next heavy swing. Prepare it before a long opening.',
  },
  greatsword_buff_air: {
    role: 'Aerial boost',
    cooldown: 7,
    range: 0,
    description: 'Gather strength in midair to boost your next aerial cut before you land.',
  },
  greatsword_combo_attack_01_all: {
    role: 'Advancing combo',
    cooldown: 6.6,
    range: 9,
    description: 'Pursue a retreating target with six cuts. Keep tapping to reach the wide final swing.',
  },
  greatsword_combo_attack_02_all: {
    role: 'Rising combo',
    cooldown: 5.8,
    range: 7,
    description:
      'Lift the blade through a line of enemies. The fifth hit bursts outward at the end of your advance.',
  },
  greatsword_combo_attack_03_all: {
    role: '收势连招',
    cooldown: 5.7,
    range: 6,
    description:
      'Drive forward with repeated cuts and crack the ground on the sixth hit. Aim for the back of a group.',
  },
  greatsword_combo_attack_04_all: {
    role: 'Area combo',
    cooldown: 7.8,
    range: 10,
    description:
      'Advance through a crowd with broad swings. Tap through the full chain to leave a whirlwind behind.',
  },
  greatsword_combo_attack_air_all: {
    role: '空中连招',
    cooldown: 7.2,
    range: 9.5,
    description: 'Chase a target through the air. Keep tapping to call lightning down on the final cut.',
  },
  greatsword_dynamicgreatsword_comboa: {
    role: 'Close combo',
    cooldown: 5.9,
    range: 3,
    description:
      'Deliver four heavy blows with little forward movement. Use the crossing finish against a staggered target.',
  },
  greatsword_dynamicgreatsword_combob: {
    role: 'Sustained combo',
    cooldown: 8.4,
    range: 10,
    description:
      'Carry six slow blows across a long stretch of ground. Commit to the final swing during a long recovery.',
  },
  greatsword_dynamicgreatsword_comboc: {
    role: 'Forward finisher',
    cooldown: 4.6,
    range: 5,
    description:
      'Follow two advancing cuts with a falling strike that sends force straight ahead. Line up enemies for the finish.',
  },
}
