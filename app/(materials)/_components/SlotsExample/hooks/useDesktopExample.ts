"use client"

import { useSyncExternalStore } from "react"

const DESKTOP_QUERY = "(min-width: 1100px)"

const subscribeToViewport = (callback: () => void) => {
  const media = window.matchMedia(DESKTOP_QUERY)
  media.addEventListener("change", callback)
  return () => media.removeEventListener("change", callback)
}

const getDesktopSnapshot = () => window.matchMedia(DESKTOP_QUERY).matches
const getServerSnapshot = () => false

export const useDesktopExample = () => {
  return useSyncExternalStore(
    subscribeToViewport,
    getDesktopSnapshot,
    getServerSnapshot
  )
}
