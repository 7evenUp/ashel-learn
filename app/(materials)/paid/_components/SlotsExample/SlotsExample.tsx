"use client"

import { useEffect, useId, useRef, useState } from "react"
import { ChevronDown, ChevronUp, RotateCcw } from "lucide-react"

import { SlotsDemo } from "./SlotsDemo"
import SlotsSoundToggle from "./components/SlotsSoundToggle"

import { useDesktopExample } from "./hooks/useDesktopExample"
import { useSlotsSound } from "./hooks/useSlotsSound"
import { useSlotsStep } from "./hooks/useSlotsStep"

import { cn } from "@/app/_lib/cn"
import { BUTTON_INTERACTION, DEMO_DESCRIPTION, SCENE_HEIGHT } from "./constants"
import { getSlotsStep, getSlotsStepIndex, slotsSteps } from "./steps"

const LiveDot = () => (
  <span
    aria-hidden="true"
    className="inline-block size-1.5 shrink-0 rounded-full bg-amber-300 shadow-[0_0_9px_#fcd34d33]"
  />
)

export const SlotsExample = () => {
  const activeStep = useSlotsStep()
  const step = getSlotsStep(activeStep)
  const stepIndex = getSlotsStepIndex(activeStep)
  const [resetVersion, setResetVersion] = useState(0)

  const isDesktop = useDesktopExample()
  const [isExpanded, setIsExpanded] = useState(false)
  const isExampleVisible = isDesktop || isExpanded
  const panelRef = useRef<HTMLElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const bodyId = useId()

  const {
    audio,
    isSoundEnabled,
    isSoundLoading,
    hasSoundError,
    handleToggleSound,
  } = useSlotsSound()

  useEffect(() => {
    panelRef.current?.scrollTo({ top: 0 })
    bodyRef.current?.scrollTo({ top: 0 })
  }, [activeStep, isExpanded])

  const handleResetExample = () => setResetVersion((previous) => previous + 1)
  const handleToggleExample = () => setIsExpanded((previous) => !previous)

  return (
    <section
      ref={panelRef}
      data-slots-example
      aria-label="Интерактивный пример по статье"
      className="[scrollbar-width:thin] [scrollbar-color:#52525b_transparent] overflow-hidden rounded-[18px] border border-white/7 bg-[#19191c] text-zinc-200 shadow-[0_4px_40px_#00000066] min-[1100px]:max-h-[calc(100svh-48px)] min-[1100px]:overflow-y-auto min-[1100px]:shadow-[0_12px_40px_#00000018]"
    >
      <button
        type="button"
        className={cn(
          "flex w-full items-center gap-3 px-4 py-3.5 text-left min-[1100px]:hidden",
          BUTTON_INTERACTION
        )}
        onClick={handleToggleExample}
        aria-expanded={isExpanded}
        aria-controls={bodyId}
      >
        <LiveDot />
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <strong className="text-xs font-medium">Живой пример</strong>
          <span className="truncate text-[10px] text-zinc-400">
            {step.section} · {step.title}
          </span>
        </span>
        {isExpanded ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
      </button>

      <div
        ref={bodyRef}
        id={bodyId}
        className={cn(
          "hidden p-[18px] min-[1100px]:block min-[1100px]:[@media(max-height:800px)]:p-4",
          isExpanded &&
            "max-[1099px]:block max-[1099px]:max-h-[min(68svh,650px)] max-[1099px]:overflow-y-auto max-[1099px]:border-t max-[1099px]:border-white/5"
        )}
      >
        <header className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.12em] text-zinc-400">
            <LiveDot />
            ЖИВОЙ ПРИМЕР
          </span>
          <button
            type="button"
            className={cn(
              "grid size-7 place-items-center rounded-[7px] border border-white/7 text-zinc-400 hover:bg-white/3 hover:text-white",
              BUTTON_INTERACTION
            )}
            onClick={handleResetExample}
            aria-label="Сбросить текущий пример"
            title="Сбросить текущий пример"
          >
            <RotateCcw size={15} />
          </button>
        </header>

        <div
          aria-live="polite"
          className="mt-3 min-[1100px]:mt-5 min-[1100px]:[@media(max-height:800px)]:mt-3"
        >
          <span className="flex justify-between font-mono text-[10px] tracking-[0.04em] text-zinc-500">
            ШАГ {stepIndex + 1} / {slotsSteps.length}
            <span className="text-amber-300">{step.section}</span>
          </span>
          <h2 className="mt-2 text-lg/tight font-semibold tracking-tight min-[1100px]:min-h-12 min-[1100px]:text-[19px] min-[1100px]:[@media(max-height:800px)]:min-h-11 min-[1100px]:[@media(max-height:800px)]:text-lg">
            {step.title}
          </h2>
        </div>

        <div
          className="mt-4 flex gap-1 min-[1100px]:[@media(max-height:800px)]:mt-3"
          role="progressbar"
          aria-label="Этап сборки слота"
          aria-valuemin={1}
          aria-valuemax={slotsSteps.length}
          aria-valuenow={stepIndex + 1}
        >
          {slotsSteps.map((item, index) => (
            <span
              key={item.id}
              aria-hidden="true"
              className={cn(
                "h-0.5 flex-1 rounded-sm bg-white/5",
                index <= stepIndex && "bg-amber-300"
              )}
            />
          ))}
        </div>

        {isExampleVisible ? (
          <SlotsDemo
            key={`${activeStep}-${resetVersion}`}
            stage={activeStep}
            audio={audio}
            isSoundEnabled={activeStep === "sound" && isSoundEnabled}
          />
        ) : (
          <div aria-hidden="true" className={SCENE_HEIGHT} />
        )}

        <p className={DEMO_DESCRIPTION}>{step.description}</p>

        {activeStep === "sound" && (
          <SlotsSoundToggle
            isEnabled={isSoundEnabled}
            isLoading={isSoundLoading}
            hasError={hasSoundError}
            onToggle={handleToggleSound}
          />
        )}

        <footer className="-mx-[18px] mt-[18px] -mb-[18px] flex items-center justify-center gap-1.5 border-t border-white/5 px-2 py-3 text-[10px] text-zinc-500 min-[1100px]:[@media(max-height:800px)]:-mx-4 min-[1100px]:[@media(max-height:800px)]:mt-3 min-[1100px]:[@media(max-height:800px)]:-mb-4 min-[1100px]:[@media(max-height:800px)]:py-2">
          <span aria-hidden="true" className="text-[13px] text-zinc-400">
            ↕
          </span>{" "}
          Меняется по мере чтения статьи
        </footer>
      </div>
    </section>
  )
}
