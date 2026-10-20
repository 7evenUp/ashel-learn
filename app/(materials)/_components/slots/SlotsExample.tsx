"use client"

import {
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react"
import { useEffect, useRef, useState, useSyncExternalStore } from "react"

import { SlotsDemo } from "./SlotsDemo"
import { SlotsAudio } from "./audio"
import { getSlotsStepIndex, slotsSteps } from "./steps"
import { useSlotsStep } from "./useSlotsStep"
import "./slots.css"

const desktopQuery = "(min-width: 1100px)"
const subscribe = (callback: () => void) => {
  const media = window.matchMedia(desktopQuery)
  media.addEventListener("change", callback)
  return () => media.removeEventListener("change", callback)
}
const getDesktopSnapshot = () => window.matchMedia(desktopQuery).matches
const getServerSnapshot = () => false

export function SlotsExample() {
  const stage = useSlotsStep()
  const index = getSlotsStepIndex(stage)
  const step = slotsSteps[index]
  const [expanded, setExpanded] = useState(false)
  const [revision, setRevision] = useState(0)
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [soundLoading, setSoundLoading] = useState(false)
  const [soundError, setSoundError] = useState(false)
  const [audio] = useState(() => new SlotsAudio())
  const isDesktop = useSyncExternalStore(
    subscribe,
    getDesktopSnapshot,
    getServerSnapshot
  )
  const active = isDesktop || expanded
  const panel = useRef<HTMLElement>(null)

  useEffect(() => () => audio.close(), [audio])
  useEffect(() => {
    panel.current?.parentElement?.scrollTo({ top: 0 })
  }, [stage])

  async function toggleSound() {
    if (soundEnabled) {
      audio.stop()
      setSoundEnabled(false)
      return
    }
    setSoundLoading(true)
    setSoundError(false)
    try {
      await audio.enable()
      setSoundEnabled(true)
    } catch {
      setSoundError(true)
    } finally {
      setSoundLoading(false)
    }
  }

  return (
    <section
      ref={panel}
      className={`slots-example ${expanded ? "is-expanded" : ""}`}
      aria-label="Интерактивный пример по статье"
    >
      <button
        className="slots-mobile-toggle"
        type="button"
        onClick={() => setExpanded((previous) => !previous)}
        aria-expanded={expanded}
        aria-controls="slots-example-body"
      >
        <span className="slots-live-dot" aria-hidden="true" />
        <span>
          <strong>Живой пример</strong>
          <span>
            {step.section} · {step.title}
          </span>
        </span>
        {expanded ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
      </button>
      <div className="slots-example-body" id="slots-example-body">
        <header className="slots-example-header">
          <span>
            <span className="slots-live-dot" aria-hidden="true" />
            ЖИВОЙ ПРИМЕР
          </span>
          <button
            type="button"
            className="slots-reset"
            onClick={() => setRevision((previous) => previous + 1)}
            aria-label="Сбросить текущий пример"
            title="Сбросить текущий пример"
          >
            <RotateCcw size={15} />
          </button>
        </header>
        <div className="slots-example-heading" aria-live="polite">
          <span className="slots-step-counter">
            ШАГ {index + 1} / {slotsSteps.length}
            <span>{step.section}</span>
          </span>
          <h2>{step.title}</h2>
        </div>
        <div
          className="slots-progress"
          aria-label={`Шаг ${index + 1} из ${slotsSteps.length}`}
        >
          {slotsSteps.map((item, itemIndex) => (
            <span
              key={item.id}
              className={itemIndex <= index ? "is-complete" : ""}
            />
          ))}
        </div>
        <SlotsDemo
          key={`${stage}-${revision}-${active}`}
          stage={stage}
          audio={audio}
          soundEnabled={stage === "sound" && soundEnabled}
        />
        <p className="slots-description">{step.description}</p>
        {stage === "sound" && (
          <>
            <button
              type="button"
              className="slots-sound-toggle"
              onClick={toggleSound}
              disabled={soundLoading}
              aria-pressed={soundEnabled}
            >
              {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
              {soundLoading
                ? "Загружаем звуки…"
                : soundEnabled
                  ? "Звук включён"
                  : "Включить звук"}
            </button>
            {soundError && (
              <p className="slots-motion-note" role="status">
                Не удалось загрузить звук. Можно попробовать ещё раз.
              </p>
            )}
          </>
        )}
        <footer className="slots-example-footer">
          <span aria-hidden="true">↕</span> Меняется по мере чтения статьи
        </footer>
      </div>
    </section>
  )
}
