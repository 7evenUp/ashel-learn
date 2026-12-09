import { SLOT_ASSET_PATH } from "../constants"

const SOUND_FILES = [
  ["first", "slot-finished_1.mp3"],
  ["second", "slot-finished_2.mp3"],
  ["third", "slot-finished_3.mp3"],
  ["jackpot", "jackpot.wav"],
] as const

export type SlotSound = (typeof SOUND_FILES)[number][0]

export class SlotsAudio {
  private context: AudioContext | null = null
  private buffers = new Map<SlotSound, AudioBuffer>()
  private sources = new Set<AudioBufferSourceNode>()
  private loading: {
    controller: AbortController
    promise: Promise<void>
  } | null = null

  enable() {
    if (this.loading) return this.loading.promise

    // Контекст создаётся только из обработчика клика, включая повтор после cleanup.
    if (!this.context || this.context.state === "closed")
      this.context = new AudioContext()
    const context = this.context
    const controller = new AbortController()

    const loadSounds = async () => {
      await context.resume()
      await Promise.all(
        SOUND_FILES.map(async ([name, file]) => {
          if (this.buffers.has(name)) return
          const response = await fetch(`${SLOT_ASSET_PATH}/sounds/${file}`, {
            signal: controller.signal,
          })
          if (!response.ok) throw new Error("Sound is unavailable")
          const buffer = await context.decodeAudioData(
            await response.arrayBuffer()
          )
          controller.signal.throwIfAborted()
          this.buffers.set(name, buffer)
        })
      )
      controller.signal.throwIfAborted()
    }

    const promise = loadSounds()
      .catch((error: unknown) => {
        controller.abort()
        throw error
      })
      .finally(() => {
        if (this.loading?.controller === controller) this.loading = null
      })
    this.loading = { controller, promise }
    return promise
  }

  play(name: SlotSound) {
    const buffer = this.buffers.get(name)
    if (!this.context || !buffer || this.context.state !== "running") return

    const source = this.context.createBufferSource()
    const gain = this.context.createGain()
    source.buffer = buffer
    gain.gain.value = 0.35
    source.connect(gain).connect(this.context.destination)
    this.sources.add(source)
    source.onended = () => {
      source.disconnect()
      gain.disconnect()
      this.sources.delete(source)
    }
    source.start()
  }

  stop() {
    this.sources.forEach((source) => source.stop())
    this.sources.clear()
  }

  close() {
    this.loading?.controller.abort()
    this.loading = null
    this.stop()
    this.buffers.clear()

    const context = this.context
    this.context = null
    if (context && context.state !== "closed") void context.close()
  }
}
