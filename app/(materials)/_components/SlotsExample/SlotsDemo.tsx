"use client"

import { useState } from "react"
import { motion, useReducedMotion } from "motion/react"

import SlotsMachine from "./components/SlotsMachine"

import type { SlotsAudio } from "./lib/SlotsAudio"
import type { SlotsStepId } from "./steps"

import { cn } from "@/app/_lib/cn"
import { BUTTON_INTERACTION, SCENE_HEIGHT } from "./constants"
import { getSlotsFeatures } from "./steps"

const SlotsSetup = () => {
  const [isButtonOn, setIsButtonOn] = useState(false)
  const isReducedMotion = useReducedMotion()

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center",
        SCENE_HEIGHT
      )}
    >
      <span className="text-[25px] font-bold">React Slots</span>

      <motion.button
        type="button"
        className={cn(
          "mt-6 rounded-xl border border-white/10 bg-zinc-950 px-5 py-3 text-xl font-bold text-white",
          BUTTON_INTERACTION,
          isButtonOn && "bg-zinc-50 text-zinc-950"
        )}
        whileTap={isReducedMotion ? undefined : { scale: 0.9 }}
        onClick={() => setIsButtonOn((previous) => !previous)}
        aria-pressed={isButtonOn}
      >
        CLICK ME
      </motion.button>

      <p role="status" className="mt-6 text-xs text-zinc-500">
        {isButtonOn
          ? "Кнопка работает. Можно двигаться дальше"
          : "Проверим, что всё подключено"}
      </p>
    </div>
  )
}

export const SlotsDemo = ({
  stage,
  audio,
  isSoundEnabled,
}: {
  stage: SlotsStepId
  audio: SlotsAudio
  isSoundEnabled: boolean
}) => {
  if (stage === "intro") {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center text-center",
          SCENE_HEIGHT
        )}
      >
        <span className="font-mono text-[10px] tracking-[0.18em] text-zinc-500">
          REACT SLOTS
        </span>

        <div className="my-5 flex gap-[9px]" aria-hidden="true">
          {["01", "02", "03"].map((number) => (
            <span
              key={number}
              className="grid h-21 w-[65px] place-items-center rounded-[10px] border border-dashed border-white/15 bg-white/1 font-mono text-lg text-zinc-600"
            >
              {number}
            </span>
          ))}
        </div>

        <p className="text-lg/normal text-zinc-300">
          От первой кнопки
          <br />
          до готового автомата
        </p>
        <span className="mt-[22px] text-[11px] text-zinc-500">
          ↓ Всё начинается с подготовки
        </span>
      </div>
    )
  }

  if (stage === "setup") return <SlotsSetup />

  return (
    <SlotsMachine
      features={getSlotsFeatures(stage)}
      audio={audio}
      isSoundEnabled={isSoundEnabled}
    />
  )
}
