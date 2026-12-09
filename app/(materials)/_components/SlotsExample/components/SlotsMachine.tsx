import SlotsControls from "./SlotsControls"
import SlotsScene from "./SlotsScene"

import { useSlotsPlayback } from "../hooks/useSlotsPlayback"

import type { SlotsAudio } from "../lib/SlotsAudio"
import type { SlotsFeatures } from "../types"

import { DEMO_STATUS, SLOT_WINNERS } from "../constants"

const SlotsMachine = ({
  features,
  audio,
  isSoundEnabled,
}: {
  features: SlotsFeatures
  audio: SlotsAudio
  isSoundEnabled: boolean
}) => {
  const {
    playback,
    reels,
    isReducedMotion,
    handleStart,
    handleCasualOutcome,
    handleJackpotOutcome,
  } = useSlotsPlayback({ features, audio, isSoundEnabled })

  return (
    <>
      <SlotsScene
        reels={reels}
        winners={SLOT_WINNERS[playback.outcome]}
        features={features}
        isJackpot={
          playback.status === "finished" && playback.outcome === "jackpot"
        }
      />

      {features.hasAnimation ? (
        <SlotsControls
          playback={playback}
          hasOutcomes={features.hasOutcomes}
          hasAllReels={features.hasAllReels}
          isReducedMotion={isReducedMotion}
          onStart={handleStart}
          onCasualOutcome={handleCasualOutcome}
          onJackpotOutcome={handleJackpotOutcome}
        />
      ) : (
        <p className={DEMO_STATUS}>Кнопки появятся, когда дойдём до анимации</p>
      )}
    </>
  )
}

export default SlotsMachine
