import { slotsSteps, type SlotsStepId } from "./steps"

// Explicit checkpoints also cover changes halfway through a long section.
export function SlotsStep({ stage }: { stage: SlotsStepId }) {
  const step = slotsSteps.find((item) => item.id === stage)!

  if (stage === "intro")
    return (
      <div id="slots-step-intro" data-slots-step="intro" aria-hidden="true" />
    )

  return (
    <div
      id={`slots-step-${stage}`}
      data-slots-step={stage}
      className="slots-checkpoint not-prose"
    >
      <span aria-hidden="true">↗</span>
      <p>
        <span>Теперь в живом примере</span>
        {step.title}
      </p>
    </div>
  )
}
