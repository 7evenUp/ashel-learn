"use client"

import { useEffect, useState } from "react"

import { slotsSteps, type SlotsStepId } from "./steps"

export function useSlotsStep() {
  const [stage, setStage] = useState<SlotsStepId>("intro")

  useEffect(() => {
    const checkpoints = slotsSteps
      .map((step) => ({
        id: step.id,
        element: document.getElementById(`slots-step-${step.id}`),
      }))
      .filter((step) => step.element)
    let frame = 0

    const update = () => {
      frame = 0
      const readingLine = Math.min(window.innerHeight * 0.28, 220)
      let current: SlotsStepId = "intro"

      for (const checkpoint of checkpoints) {
        if (checkpoint.element!.getBoundingClientRect().top > readingLine) break
        current = checkpoint.id
      }

      // A short final section may never reach the reading line.
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2
      ) {
        current = checkpoints.at(-1)?.id ?? current
      }

      setStage(current)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    window.addEventListener("hashchange", schedule)
    // Images, fonts and MDX streaming can move checkpoints without scrolling.
    const observer = new ResizeObserver(schedule)
    observer.observe(document.body)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      window.removeEventListener("hashchange", schedule)
    }
  }, [])

  return stage
}
