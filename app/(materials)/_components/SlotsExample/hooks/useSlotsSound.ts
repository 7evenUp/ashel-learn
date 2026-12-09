"use client"

import { useEffect, useRef, useState } from "react"

import { SlotsAudio } from "../lib/SlotsAudio"

export const useSlotsSound = () => {
  const [audio] = useState(() => new SlotsAudio())
  const [soundStatus, setSoundStatus] = useState<
    "muted" | "loading" | "enabled" | "error"
  >("muted")
  const isLoadingRef = useRef(false)
  const isMountedRef = useRef(false)

  useEffect(() => {
    isMountedRef.current = true
    return () => {
      isMountedRef.current = false
      audio.close()
    }
  }, [audio])

  const handleToggleSound = async () => {
    if (isLoadingRef.current) return
    if (soundStatus === "enabled") {
      audio.stop()
      setSoundStatus("muted")
      return
    }

    isLoadingRef.current = true
    setSoundStatus("loading")
    try {
      await audio.enable()
      if (isMountedRef.current) setSoundStatus("enabled")
    } catch {
      if (isMountedRef.current) setSoundStatus("error")
    } finally {
      isLoadingRef.current = false
    }
  }

  return {
    audio,
    isSoundEnabled: soundStatus === "enabled",
    isSoundLoading: soundStatus === "loading",
    hasSoundError: soundStatus === "error",
    handleToggleSound,
  }
}
