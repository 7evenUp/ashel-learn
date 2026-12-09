import type { SlotsStepId } from "./steps"
import { getSlotsStep } from "./steps"

export const SlotsStep = ({ stage }: { stage: SlotsStepId }) => {
  if (stage === "intro")
    return (
      <div id="slots-step-intro" data-slots-step="intro" aria-hidden="true" />
    )

  return (
    <div
      id={`slots-step-${stage}`}
      data-slots-step={stage}
      className="not-prose my-7 flex scroll-mt-30 items-center gap-3 rounded-[10px] border border-amber-300/12 bg-amber-300/2 px-4 py-3.5"
    >
      <span
        aria-hidden="true"
        className="grid size-[26px] shrink-0 place-items-center rounded-[7px] border border-amber-300/20 text-amber-300"
      >
        ↗
      </span>

      <p className="m-0 flex flex-col gap-0.5 text-[13px]/normal text-zinc-300">
        <span className="text-[11px] text-zinc-400">
          Теперь в живом примере
        </span>
        {getSlotsStep(stage).title}
      </p>
    </div>
  )
}
