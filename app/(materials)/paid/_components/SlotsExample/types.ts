import type { MotionValue } from "motion/react"

import type { SLOT_SYMBOLS } from "./constants"

export type SlotSymbol = (typeof SLOT_SYMBOLS)[number]
export type SlotOutcome = "coins" | "casual" | "jackpot"
export type SlotWinners = readonly [SlotSymbol, SlotSymbol, SlotSymbol]

export type SlotsPlayback = {
  status: "ready" | "spinning" | "settling" | "finished" | "cancelled" | "reset"
  outcome: SlotOutcome
}

export type SlotsFeatures = {
  hasViewport: boolean
  hasAnimation: boolean
  hasAllReels: boolean
  hasSmoothStop: boolean
  hasCabinet: boolean
  hasBlur: boolean
  hasFastSpin: boolean
  hasOutcomes: boolean
  hasIndividualBlur: boolean
}

export type SlotReelMotion = {
  y: MotionValue<number>
  filter: MotionValue<string>
}
