"use client"

import Image from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  type AnimationPlaybackControlsWithThen,
} from "motion/react"

import { getSlotsStepIndex, type SlotsStepId } from "./steps"
import { SlotsAudio, type SlotSound } from "./audio"

const PRIZE_SIZE = 64
const GAP = 8
const HIDDEN_SIZE = PRIZE_SIZE * 3 + GAP * 2
const symbols = [
  "apple",
  "bomb",
  "chest",
  "coin",
  "gem",
  "heart",
  "key",
  "money",
  "potion",
  "star",
] as const
type SymbolName = (typeof symbols)[number]
type Phase = "idle" | "spinning" | "settling"
const soundNames: SlotSound[] = ["first", "second", "third"]
const assetPath = "/posts/implementing-slots/demo"

export function SlotsDemo({
  stage,
  audio,
  soundEnabled,
}: {
  stage: SlotsStepId
  audio: SlotsAudio | null
  soundEnabled: boolean
}) {
  const step = getSlotsStepIndex(stage)
  const [phase, setPhase] = useState<Phase>("idle")
  const [status, setStatus] = useState("Готов к запуску")
  const [buttonOn, setButtonOn] = useState(false)
  const [winners, setWinners] = useState<SymbolName[]>(["coin", "coin", "coin"])
  const [jackpot, setJackpot] = useState(false)
  const reducedMotion = useReducedMotion()
  const isCabinet = step >= getSlotsStepIndex("cabinet")
  const hasBlur = step >= getSlotsStepIndex("blur")
  const hasSpeed = step >= getSlotsStepIndex("speed")
  const hasOutcomes = step >= getSlotsStepIndex("outcomes")
  const individualBlur = step >= getSlotsStepIndex("individual-blur")
  const allReels = step >= getSlotsStepIndex("reels")
  const y1 = useMotionValue(step >= 3 ? -HIDDEN_SIZE : 0)
  const y2 = useMotionValue(allReels ? -HIDDEN_SIZE : 0)
  const y3 = useMotionValue(allReels ? -HIDDEN_SIZE : 0)
  const blur1 = useMotionValue("blur(0px)")
  const blur2 = useMotionValue("blur(0px)")
  const blur3 = useMotionValue("blur(0px)")
  const positions = [y1, y2, y3]
  const filters = [blur1, blur2, blur3]
  const animations = useRef<AnimationPlaybackControlsWithThen[]>([])
  const loops = useRef<AnimationPlaybackControlsWithThen[]>([])
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const soundOn = useRef(soundEnabled)

  useEffect(() => {
    soundOn.current = soundEnabled
    if (!soundEnabled) audio?.stop()
  }, [audio, soundEnabled])

  const cancel = useCallback(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    animations.current.forEach((animation) => animation.cancel())
    animations.current = []
    loops.current = []
    audio?.stop()
  }, [audio])

  useEffect(() => {
    const onVisibility = () => {
      if (!document.hidden) return
      cancel()
      y1.set(step >= 3 ? -HIDDEN_SIZE : 0)
      y2.set(allReels ? -HIDDEN_SIZE : 0)
      y3.set(allReels ? -HIDDEN_SIZE : 0)
      blur1.set("blur(0px)")
      blur2.set("blur(0px)")
      blur3.set("blur(0px)")
      setPhase("idle")
      setJackpot(false)
      setStatus("Анимация сброшена. Можно запустить снова")
    }
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      cancel()
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [allReels, blur1, blur2, blur3, cancel, step, y1, y2, y3])

  function start() {
    if (phase !== "idle") return
    cancel()
    setJackpot(false)
    setPhase("spinning")
    setStatus(
      allReels ? "Три столбика вращаются" : "Вращается только первый столбик"
    )

    positions.forEach((y, index) => {
      if (!allReels && index > 0) return
      y.set(-HIDDEN_SIZE)
      filters[index].set(hasBlur ? "blur(12px)" : "blur(0px)")
      if (reducedMotion) return
      const duration = hasSpeed
        ? [0.06, 0.08, 0.07][index]
        : [3, 3.2, 3.4][index]
      const animation = animate(y, HIDDEN_SIZE, { duration, repeat: Infinity })
      loops.current[index] = animation
      animations.current.push(animation)
    })
  }

  function stop(outcome: "casual" | "jackpot" = "casual") {
    if (phase !== "spinning") return
    if (step < getSlotsStepIndex("settle")) {
      cancel()
      positions.forEach((y, index) =>
        y.set(index === 0 || allReels ? -HIDDEN_SIZE : 0)
      )
      setPhase("idle")
      setStatus("Отмена вернула столбики в начальное положение")
      return
    }

    const isJackpot = hasOutcomes && outcome === "jackpot"
    setPhase("settling")
    setStatus(
      isJackpot
        ? "Джекпот? Дожидаемся третьего столбика…"
        : "Докручиваем до центральных ячеек…"
    )
    if (hasOutcomes)
      setWinners(
        isJackpot ? ["money", "money", "money"] : ["bomb", "apple", "potion"]
      )

    // The first outcomes checkpoint intentionally reproduces the article's blur bug.
    if (!individualBlur) {
      filters.forEach((filter) => {
        animations.current.push(
          animate(filter, "blur(0px)", { duration: reducedMotion ? 0 : 0.2 })
        )
      })
    }

    const delays = isJackpot ? [0, 800, 2000] : [0, 0, 0]
    const durations = isJackpot ? [0.3, 0.8, 1] : [0.3, 0.4, 0.7]
    const easings: [number, number, number, number][] = [
      [0, 1.01, 0.73, 1],
      [0.2, isJackpot ? 1.7 : 1.3, 0.7, 1],
      [0.34, isJackpot ? 2.5 : 2, 0.64, 1],
    ]

    positions.forEach((y, index) => {
      const stopReel = () => {
        loops.current[index]?.cancel()
        if (individualBlur) {
          animations.current.push(
            animate(filters[index], "blur(0px)", {
              duration: reducedMotion ? 0 : 0.2,
            })
          )
        }
        animations.current.push(
          animate(y, 0, {
            duration: reducedMotion ? 0 : durations[index],
            ease: easings[index],
          })
        )
        timers.current.push(
          setTimeout(
            () => {
              if (soundOn.current) audio?.play(soundNames[index])
              if (index !== 2) return
              if (isJackpot && soundOn.current) audio?.play("jackpot")
              setJackpot(isJackpot)
              setPhase("idle")
              setStatus(
                isJackpot
                  ? "Джекпот! Три одинаковые награды"
                  : hasOutcomes
                    ? "Обычный исход: бомба, яблоко, зелье"
                    : "Три монетки точно по центру"
              )
            },
            reducedMotion ? 0 : durations[index] * 1000
          )
        )
      }
      if (reducedMotion || delays[index] === 0) stopReel()
      else timers.current.push(setTimeout(stopReel, delays[index]))
    })
  }

  if (stage === "intro") {
    return (
      <div className="slots-intro">
        <span className="slots-intro-label">REACT SLOTS</span>
        <div className="slots-empty-reels" aria-hidden="true">
          <span>01</span>
          <span>02</span>
          <span>03</span>
        </div>
        <p>
          От первой кнопки
          <br />
          до готового автомата
        </p>
        <span className="slots-intro-hint">↓ Всё начинается с подготовки</span>
      </div>
    )
  }

  if (stage === "setup") {
    return (
      <div className="slots-setup">
        <span>React Slots</span>
        <motion.button
          type="button"
          className={buttonOn ? "slots-test-button is-on" : "slots-test-button"}
          whileTap={reducedMotion ? undefined : { scale: 0.9 }}
          onClick={() => setButtonOn((previous) => !previous)}
          aria-pressed={buttonOn}
        >
          CLICK ME
        </motion.button>
        <p role="status">
          {buttonOn
            ? "Кнопка работает. Можно двигаться дальше"
            : "Проверим, что всё подключено"}
        </p>
      </div>
    )
  }

  return (
    <>
      <div
        className={`slots-scene ${isCabinet ? "slots-scene--cabinet" : "slots-scene--structure"} ${jackpot ? "is-jackpot" : ""}`}
        aria-label="Три столбика слота"
      >
        <div className="slots-scene-content">
          <div className="slots-reel-window">
            {positions.map((y, column) => (
              <motion.div
                key={column}
                className="slots-reel"
                style={{ y, filter: filters[column] }}
              >
                {Array.from({ length: 9 }, (_, row) => {
                  const symbol =
                    row === 4
                      ? winners[column]
                      : symbols[(row * 3 + column * 2) % symbols.length]
                  return (
                    <div
                      key={row}
                      className={`slots-cell ${row === 4 ? "slots-cell--winner" : ""}`}
                    >
                      <Image
                        src={`${assetPath}/${symbol}.png`}
                        alt=""
                        width={64}
                        height={64}
                        unoptimized
                        draggable={false}
                      />
                    </div>
                  )
                })}
              </motion.div>
            ))}
          </div>
          {!isCabinet && step >= 3 && (
            <div className="slots-viewport-outline" aria-hidden="true">
              <span>220 px</span>
            </div>
          )}
          {isCabinet && (
            <Image
              className="slots-cabinet-image"
              src={`${assetPath}/slot-machine.png`}
              alt="Корпус игрового автомата"
              width={432}
              height={382}
              unoptimized
              priority
              draggable={false}
            />
          )}
        </div>
        {!isCabinet && (
          <span className="slots-scene-caption">
            {step < 3
              ? "3 × 9 ячеек · красные — итоговая награда"
              : "Голубая рамка — видимая область"}
          </span>
        )}
      </div>
      {step >= getSlotsStepIndex("single") ? (
        <>
          <p className="slots-status" role="status">
            {status}
          </p>
          <div
            className={`slots-controls ${hasOutcomes ? "slots-controls--outcomes" : ""}`}
          >
            <button
              type="button"
              className="slots-primary"
              onClick={start}
              disabled={phase !== "idle"}
            >
              Запустить
            </button>
            {hasOutcomes ? (
              <>
                <button
                  type="button"
                  onClick={() => stop("casual")}
                  disabled={phase !== "spinning"}
                >
                  Обычный исход
                </button>
                <button
                  type="button"
                  className="slots-jackpot-button"
                  onClick={() => stop("jackpot")}
                  disabled={phase !== "spinning"}
                >
                  Джекпот
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => stop()}
                disabled={phase !== "spinning"}
              >
                Остановить
              </button>
            )}
          </div>
          {reducedMotion && (
            <p className="slots-motion-note">
              С учётом настройки уменьшения движения: результат показывается без
              прокрутки.
            </p>
          )}
        </>
      ) : (
        <p className="slots-status">
          Кнопки появятся, когда дойдём до анимации
        </p>
      )}
    </>
  )
}
