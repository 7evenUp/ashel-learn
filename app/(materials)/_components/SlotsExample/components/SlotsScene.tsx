import Image from "next/image"
import { motion } from "motion/react"

import type {
  SlotReelMotion,
  SlotsFeatures,
  SlotSymbol,
  SlotWinners,
} from "../types"

import { cn } from "@/app/_lib/cn"
import {
  PRIZE_SIZE,
  REEL_CELL_COUNT,
  SCENE_HEIGHT,
  SLOT_ASSET_PATH,
  SLOT_SYMBOLS,
  WINNER_ROW,
} from "../constants"

const SlotsReel = ({
  reel,
  column,
  winner,
  hasCabinet,
}: {
  reel: SlotReelMotion
  column: number
  winner: SlotSymbol
  hasCabinet: boolean
}) => {
  return (
    <motion.div
      data-slot-reel
      className={cn(
        "relative grid h-160 w-20 grid-rows-[repeat(9,64px)] place-items-center gap-2 bg-zinc-600 will-change-transform",
        hasCabinet && "-top-[210px] bg-[#33313c]"
      )}
      style={{ y: reel.y, filter: reel.filter }}
    >
      {Array.from({ length: REEL_CELL_COUNT }, (_, row) => {
        const isWinner = row === WINNER_ROW
        const symbol = isWinner
          ? winner
          : SLOT_SYMBOLS[(row * 3 + column * 2) % SLOT_SYMBOLS.length]

        return (
          <div
            key={row}
            data-slot-winner={isWinner || undefined}
            className={cn(
              "grid size-16 place-items-center",
              isWinner && "rounded-xl p-2",
              isWinner && !hasCabinet && "bg-red-400/50"
            )}
          >
            <Image
              src={`${SLOT_ASSET_PATH}/${symbol}.png`}
              alt=""
              width={PRIZE_SIZE}
              height={PRIZE_SIZE}
              className={cn("size-16 object-contain", isWinner && "size-12")}
              unoptimized
              draggable={false}
            />
          </div>
        )
      })}
    </motion.div>
  )
}

const SlotsScene = ({
  reels,
  winners,
  features,
  isJackpot,
}: {
  reels: SlotReelMotion[]
  winners: SlotWinners
  features: SlotsFeatures
  isJackpot: boolean
}) => {
  const { hasCabinet, hasViewport } = features

  return (
    <div
      role="img"
      aria-label="Три столбика слота"
      className={cn(
        "relative flex items-center justify-center overflow-hidden",
        SCENE_HEIGHT,
        isJackpot &&
          "bg-[radial-gradient(ellipse_at_center,#fbbf2415,transparent_70%)]"
      )}
    >
      <div
        className={cn(
          "relative shrink-0",
          hasCabinet
            ? "h-[382px] w-108 scale-60 min-[1100px]:scale-70 min-[1100px]:[@media(max-height:800px)]:scale-56"
            : "h-160 w-68 scale-35 min-[1100px]:scale-44 min-[1100px]:[@media(max-height:800px)]:scale-30"
        )}
      >
        <div
          className={cn(
            "relative grid h-160 w-68 grid-cols-[repeat(3,80px)] gap-4",
            hasCabinet && "absolute top-24.5 left-20 h-55 overflow-hidden"
          )}
        >
          {reels.map((reel, column) => (
            <SlotsReel
              key={column}
              reel={reel}
              column={column}
              winner={winners[column]}
              hasCabinet={hasCabinet}
            />
          ))}
        </div>

        {!hasCabinet && hasViewport && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[210px] h-55 w-full border-6 border-cyan-500"
          >
            <span className="absolute top-1/2 -right-21 -translate-y-1/2 font-mono text-[22px] whitespace-nowrap text-cyan-300">
              220 px
            </span>
          </div>
        )}

        {hasCabinet && (
          <Image
            className="pointer-events-none absolute inset-0 h-[382px] w-108 max-w-none"
            src={`${SLOT_ASSET_PATH}/slot-machine.png`}
            alt=""
            width={432}
            height={382}
            unoptimized
            priority
            draggable={false}
          />
        )}
      </div>

      {!hasCabinet && (
        <span className="absolute bottom-0 text-center text-[10px] text-zinc-500">
          {hasViewport
            ? "Голубая рамка — видимая область"
            : "3 × 9 ячеек · красные — итоговая награда"}
        </span>
      )}
    </div>
  )
}

export default SlotsScene
