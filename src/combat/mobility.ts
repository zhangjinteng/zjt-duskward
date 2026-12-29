// All deadlines are measured in seconds on the unit's simulation clock.
export type MobilityAction = 'dash' | 'roll'

export interface Mobility {
  recharge: number
  fullAt: number
  recovery: number
  duration: number
}

interface MobilityUnit {
  clock: number
  mobility: Mobility
  decks: Record<
    string,
    {
      cooldown: Partial<Record<MobilityAction, number>>
      lastUse: Partial<Record<MobilityAction, number>>
    }
  >
}

// The same tolerance is used by action admission, boss reactions and the HUD.
const cooldownReady = (deadline: number, clock: number) => deadline - clock <= 1e-9

function isMobilityAction(action: unknown): action is MobilityAction {
  return action === 'dash' || action === 'roll'
}

function resetMobility(
  unit: { mobility?: Mobility | null },
  rules: { solo?: { recharge: number } | null },
): void {
  if (rules.solo) {
    unit.mobility = { recharge: rules.solo.recharge, fullAt: 0, recovery: 0, duration: 0 }
  }
}

// The two charges refill in sequence. fullAt tracks when both are available.
function mobilityCharges(
  { fullAt, recharge }: Pick<Mobility, 'fullAt' | 'recharge'>,
  clock: number,
): 0 | 1 | 2 {
  if (cooldownReady(fullAt, clock)) return 2
  return cooldownReady(fullAt - recharge, clock) ? 1 : 0
}

function syncCooldowns(unit: MobilityUnit): void {
  const { fullAt, recharge, recovery } = unit.mobility
  // Switching weapons or earning a refund must still respect animation recovery.
  const deadline = Math.max(recovery, fullAt - recharge)
  for (const deck of Object.values(unit.decks)) {
    deck.cooldown.dash = deadline
    deck.cooldown.roll = deadline
  }
}

function spendMobility(unit: MobilityUnit, action: MobilityAction): void {
  const { clock, mobility } = unit
  mobility.fullAt = Math.max(clock, mobility.fullAt) + mobility.recharge
  mobility.duration = action === 'roll' ? 0.4 : 0.32
  mobility.recovery = clock + mobility.duration
  for (const deck of Object.values(unit.decks)) deck.lastUse[action] = clock
  syncCooldowns(unit)
}

function reduceMobilityCooldown(unit: MobilityUnit, refund: number): void {
  const { mobility, clock } = unit
  mobility.fullAt = Math.max(clock, mobility.fullAt - refund)
  syncCooldowns(unit)
}

export {
  cooldownReady,
  cooldownReady as a,
  isMobilityAction,
  isMobilityAction as b,
  resetMobility,
  resetMobility as c,
  mobilityCharges,
  mobilityCharges as d,
  spendMobility,
  spendMobility as e,
  reduceMobilityCooldown,
  reduceMobilityCooldown as f,
}
