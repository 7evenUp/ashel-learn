"use client"

import { useEffect, useState } from "react"

import type { SlotsStepId } from "../steps"
import { isSlotsStepId } from "../steps"

export const useSlotsStep = () => {
  const [activeStep, setActiveStep] = useState<SlotsStepId>("intro")

  useEffect(() => {
    const article = document.querySelector(
      "[data-reading-layout='interactive']"
    )
    if (!article) return
    let frame = 0

    const updateStep = () => {
      frame = 0
      const readingLine = Math.min(window.innerHeight * 0.28, 220)
      const checkpoints =
        article.querySelectorAll<HTMLElement>("[data-slots-step]")
      const isAtBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2
      let nextStep: SlotsStepId = "intro"

      // Метки читаем заново: MDX может появиться после первого эффекта.
      checkpoints.forEach((checkpoint) => {
        const id = checkpoint.dataset.slotsStep
        if (!id || !isSlotsStepId(id)) return
        if (isAtBottom || checkpoint.getBoundingClientRect().top <= readingLine)
          nextStep = id
      })
      setActiveStep(nextStep)
    }

    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(updateStep)
    }

    const resizeObserver = new ResizeObserver(scheduleUpdate)
    resizeObserver.observe(article)
    const mutationObserver = new MutationObserver(scheduleUpdate)
    mutationObserver.observe(article, { childList: true, subtree: true })

    scheduleUpdate()
    window.addEventListener("scroll", scheduleUpdate, { passive: true })
    window.addEventListener("resize", scheduleUpdate)
    window.addEventListener("hashchange", scheduleUpdate)

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      mutationObserver.disconnect()
      window.removeEventListener("scroll", scheduleUpdate)
      window.removeEventListener("resize", scheduleUpdate)
      window.removeEventListener("hashchange", scheduleUpdate)
    }
  }, [])

  return activeStep
}
