import type { SlotsPlayback } from "../types"

import { cn } from "@/app/_lib/cn"
import { BUTTON_INTERACTION, DEMO_NOTE, DEMO_STATUS } from "../constants"

const getPlaybackMessage = (playback: SlotsPlayback, hasAllReels: boolean) => {
  switch (playback.status) {
    case "ready":
      return "Готов к запуску"
    case "reset":
      return "Анимация сброшена. Можно запустить снова"
    case "cancelled":
      return "Отмена вернула столбики в начальное положение"
    case "spinning":
      return hasAllReels
        ? "Три столбика вращаются"
        : "Вращается только первый столбик"
    case "settling":
      return playback.outcome === "jackpot"
        ? "Джекпот? Дожидаемся третьего столбика…"
        : "Докручиваем до центральных ячеек…"
    case "finished":
      if (playback.outcome === "jackpot")
        return "Джекпот! Три одинаковые награды"
      return playback.outcome === "casual"
        ? "Обычный исход: бомба, яблоко, зелье"
        : "Три монетки точно по центру"
  }
}

const CONTROL_BUTTON =
  "min-h-10 rounded-lg border border-white/10 px-1 py-2 text-xs font-medium text-zinc-300 transition-colors enabled:hover:bg-white/5"

const SlotsControls = ({
  playback,
  hasOutcomes,
  hasAllReels,
  isReducedMotion,
  onStart,
  onCasualOutcome,
  onJackpotOutcome,
}: {
  playback: SlotsPlayback
  hasOutcomes: boolean
  hasAllReels: boolean
  isReducedMotion: boolean
  onStart: () => void
  onCasualOutcome: () => void
  onJackpotOutcome: () => void
}) => {
  const isSpinning = playback.status === "spinning"
  const isBusy = isSpinning || playback.status === "settling"

  return (
    <>
      <p data-slot-status className={DEMO_STATUS} role="status">
        {getPlaybackMessage(playback, hasAllReels)}
      </p>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          className={cn(
            CONTROL_BUTTON,
            BUTTON_INTERACTION,
            "border-amber-300 bg-amber-300 font-semibold text-amber-950 enabled:hover:bg-amber-200",
            hasOutcomes && "col-span-full"
          )}
          onClick={onStart}
          disabled={isBusy}
        >
          Запустить
        </button>

        <button
          type="button"
          className={cn(CONTROL_BUTTON, BUTTON_INTERACTION)}
          onClick={onCasualOutcome}
          disabled={!isSpinning}
        >
          {hasOutcomes ? "Обычный исход" : "Остановить"}
        </button>

        {hasOutcomes && (
          <button
            type="button"
            className={cn(
              CONTROL_BUTTON,
              BUTTON_INTERACTION,
              "border-amber-300/25 text-amber-300"
            )}
            onClick={onJackpotOutcome}
            disabled={!isSpinning}
          >
            Джекпот
          </button>
        )}
      </div>

      {isReducedMotion && (
        <p className={DEMO_NOTE}>
          С учётом настройки уменьшения движения: результат показывается без
          прокрутки.
        </p>
      )}
    </>
  )
}

export default SlotsControls
