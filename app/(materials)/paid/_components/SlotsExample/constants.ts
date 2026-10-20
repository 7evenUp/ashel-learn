import type { SlotOutcome, SlotWinners } from "./types"

export const SLOT_ASSET_PATH = "/posts/implementing-slots/demo"
export const PRIZE_SIZE = 64
export const GAP_BETWEEN_PRIZES = 8
export const HIDDEN_SIZE = PRIZE_SIZE * 3 + GAP_BETWEEN_PRIZES * 2
export const REEL_CELL_COUNT = 9
export const WINNER_ROW = 4

export const SLOT_SYMBOLS = [
  "apple",
  "bomb",
  "chest",
  "coin",
  "gem",
  "heart",
  "key",
  "money",
  "potion",
  "star",
] as const

export const SLOT_WINNERS: Record<SlotOutcome, SlotWinners> = {
  coins: ["coin", "coin", "coin"],
  casual: ["bomb", "apple", "potion"],
  jackpot: ["money", "money", "money"],
}

export const SPIN_DURATIONS = [3, 3.2, 3.4] as const
export const FAST_SPIN_DURATIONS = [0.06, 0.08, 0.07] as const
export const STOP_DURATIONS = [0.3, 0.4, 0.7] as const
export const JACKPOT_STOP_DURATIONS = [0.3, 0.8, 1] as const
export const JACKPOT_STOP_DELAYS = [0, 800, 2000] as const

export const SCENE_HEIGHT =
  "h-[260px] min-[1100px]:h-80 min-[1100px]:[@media(max-height:800px)]:h-[230px]"
export const DEMO_STATUS =
  "mt-3.5 mb-2.5 min-h-8 text-center text-[11px]/normal text-zinc-400 min-[1100px]:[@media(max-height:800px)]:mt-2.5 min-[1100px]:[@media(max-height:800px)]:mb-2 min-[1100px]:[@media(max-height:800px)]:min-h-7"
export const DEMO_DESCRIPTION =
  "mt-4 text-xs/relaxed text-zinc-400 min-[1100px]:[@media(max-height:800px)]:mt-3"
export const DEMO_NOTE = "mt-2.5 text-[11px]/normal text-zinc-400"
export const BUTTON_INTERACTION =
  "cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 disabled:cursor-default disabled:opacity-35"
