import { Volume2, VolumeX } from "lucide-react"

import { cn } from "@/app/_lib/cn"
import { BUTTON_INTERACTION, DEMO_NOTE } from "../constants"

const SlotsSoundToggle = ({
  isEnabled,
  isLoading,
  hasError,
  onToggle,
}: {
  isEnabled: boolean
  isLoading: boolean
  hasError: boolean
  onToggle: () => void
}) => {
  const label = isLoading
    ? "Загружаем звуки…"
    : isEnabled
      ? "Звук включён"
      : "Включить звук"

  return (
    <>
      <button
        type="button"
        className={cn(
          "mt-3 flex min-h-9 w-full items-center justify-center gap-2 rounded-lg border border-white/10 text-xs text-zinc-400",
          BUTTON_INTERACTION,
          isEnabled && "text-amber-300"
        )}
        onClick={onToggle}
        disabled={isLoading}
        aria-pressed={isEnabled}
      >
        {isEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
        {label}
      </button>

      {hasError && (
        <p className={DEMO_NOTE} role="status">
          Не удалось загрузить звук. Можно попробовать ещё раз.
        </p>
      )}
    </>
  )
}

export default SlotsSoundToggle
