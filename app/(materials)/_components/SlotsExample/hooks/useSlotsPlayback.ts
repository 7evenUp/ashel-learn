"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { animate, useMotionValue, useReducedMotion } from "motion/react"

import type { AnimationPlaybackControlsWithThen } from "motion/react"
import type { SlotsAudio } from "../lib/SlotsAudio"
import type { SlotOutcome, SlotsFeatures, SlotsPlayback } from "../types"

import {
  FAST_SPIN_DURATIONS,
  HIDDEN_SIZE,
  JACKPOT_STOP_DELAYS,
  JACKPOT_STOP_DURATIONS,
  SPIN_DURATIONS,
  STOP_DURATIONS,
} from "../constants"

const INITIAL_PLAYBACK: SlotsPlayback = { status: "ready", outcome: "coins" }
const REEL_SOUNDS = ["first", "second", "third"] as const

export const useSlotsPlayback = ({
  features,
  audio,
  isSoundEnabled,
}: {
  features: SlotsFeatures
  audio: SlotsAudio
  isSoundEnabled: boolean
}) => {
  const [playback, setPlayback] = useState(INITIAL_PLAYBACK)
  const playbackRef = useRef(INITIAL_PLAYBACK)
  const isReducedMotion = useReducedMotion() ?? false

  const firstInitialY = features.hasViewport ? -HIDDEN_SIZE : 0
  const otherInitialY = features.hasAllReels ? -HIDDEN_SIZE : 0
  const firstY = useMotionValue(firstInitialY)
  const secondY = useMotionValue(otherInitialY)
  const thirdY = useMotionValue(otherInitialY)
  const firstFilter = useMotionValue("blur(0px)")
  const secondFilter = useMotionValue("blur(0px)")
  const thirdFilter = useMotionValue("blur(0px)")

  // Стабильная группа нужна для общего cleanup трёх независимых анимаций.
  const reels = useMemo(
    () => [
      { y: firstY, filter: firstFilter },
      { y: secondY, filter: secondFilter },
      { y: thirdY, filter: thirdFilter },
    ],
    [firstY, secondY, thirdY, firstFilter, secondFilter, thirdFilter]
  )
  const animations = useRef(new Set<AnimationPlaybackControlsWithThen>())
  const loops = useRef<AnimationPlaybackControlsWithThen[]>([])
  const delays = useRef(new Map<ReturnType<typeof setTimeout>, () => void>())
  const runId = useRef(0)

  const soundEnabledRef = useRef(isSoundEnabled)

  useEffect(() => {
    soundEnabledRef.current = isSoundEnabled
  }, [isSoundEnabled])

  const updatePlayback = useCallback((nextPlayback: SlotsPlayback) => {
    playbackRef.current = nextPlayback
    setPlayback(nextPlayback)
  }, [])

  const cancelPlayback = useCallback(() => {
    runId.current += 1

    delays.current.forEach((resolve, timeout) => {
      clearTimeout(timeout)
      resolve()
    })
    delays.current.clear()

    animations.current.forEach((animation) => animation.cancel())
    animations.current.clear()
    loops.current = []

    audio.stop()
  }, [audio])

  const resetPlayback = useCallback(() => {
    cancelPlayback()
    reels.forEach((reel, index) => {
      reel.y.set(index === 0 ? firstInitialY : otherInitialY)
      reel.filter.set("blur(0px)")
    })
    updatePlayback({ status: "reset", outcome: "coins" })
  }, [cancelPlayback, firstInitialY, otherInitialY, reels, updatePlayback])

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) resetPlayback()
    }

    document.addEventListener("visibilitychange", handleVisibilityChange)
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange)
  }, [resetPlayback])

  useEffect(() => cancelPlayback, [cancelPlayback])

  const handleStart = () => {
    if (["spinning", "settling"].includes(playbackRef.current.status)) return
    cancelPlayback()
    updatePlayback({ status: "spinning", outcome: playbackRef.current.outcome })

    const durations = features.hasFastSpin
      ? FAST_SPIN_DURATIONS
      : SPIN_DURATIONS
    reels.forEach((reel, index) => {
      if (!features.hasAllReels && index > 0) return
      reel.y.set(-HIDDEN_SIZE)
      reel.filter.set(features.hasBlur ? "blur(12px)" : "blur(0px)")
      if (isReducedMotion) return

      const animation = animate(reel.y, HIDDEN_SIZE, {
        duration: durations[index],
        repeat: Infinity,
      })
      loops.current[index] = animation
      animations.current.add(animation)
    })
  }

  const waitForReel = (milliseconds: number) =>
    new Promise<void>((resolve) => {
      const timeout = setTimeout(() => {
        delays.current.delete(timeout)
        resolve()
      }, milliseconds)
      delays.current.set(timeout, resolve)
    })

  const playOutcome = async (requestedOutcome: SlotOutcome) => {
    if (playbackRef.current.status !== "spinning") return

    if (!features.hasSmoothStop) {
      cancelPlayback()
      reels.forEach((reel, index) =>
        reel.y.set(index === 0 ? firstInitialY : otherInitialY)
      )
      updatePlayback({ status: "cancelled", outcome: "coins" })
      return
    }

    const outcome = features.hasOutcomes ? requestedOutcome : "coins"
    const isJackpot = outcome === "jackpot"
    const currentRun = runId.current
    updatePlayback({ status: "settling", outcome })

    const clearBlur = (reel: (typeof reels)[number]) => {
      if (isReducedMotion) reel.filter.set("blur(0px)")
      else
        animations.current.add(
          animate(reel.filter, "blur(0px)", { duration: 0.2 })
        )
    }

    // Первый вариант исходов сохраняет описанную в статье ошибку общего блюра.
    if (!features.hasIndividualBlur) reels.forEach(clearBlur)

    await Promise.all(
      reels.map(async (reel, index) => {
        if (isJackpot && !isReducedMotion && JACKPOT_STOP_DELAYS[index] > 0) {
          await waitForReel(JACKPOT_STOP_DELAYS[index])
        }
        if (currentRun !== runId.current) return

        loops.current[index]?.cancel()
        if (features.hasIndividualBlur) clearBlur(reel)

        if (isReducedMotion) reel.y.set(0)
        else {
          const easings: [number, number, number, number][] = [
            [0, 1.01, 0.73, 1],
            [0.2, isJackpot ? 1.7 : 1.3, 0.7, 1],
            [0.34, isJackpot ? 2.5 : 2, 0.64, 1],
          ]
          const durations = isJackpot ? JACKPOT_STOP_DURATIONS : STOP_DURATIONS
          const animation = animate(reel.y, 0, {
            duration: durations[index],
            ease: easings[index],
          })
          animations.current.add(animation)
          await animation
        }

        if (currentRun === runId.current && soundEnabledRef.current)
          audio.play(REEL_SOUNDS[index])
      })
    )

    if (currentRun !== runId.current) return
    if (isJackpot && soundEnabledRef.current) audio.play("jackpot")
    updatePlayback({ status: "finished", outcome })
  }

  const handleCasualOutcome = () => {
    void playOutcome("casual")
  }
  const handleJackpotOutcome = () => {
    void playOutcome("jackpot")
  }

  return {
    playback,
    reels,
    isReducedMotion,
    handleStart,
    handleCasualOutcome,
    handleJackpotOutcome,
  }
}
