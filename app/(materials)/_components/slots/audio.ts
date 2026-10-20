const soundFiles = {
  first: "slot-finished_1.mp3",
  second: "slot-finished_2.mp3",
  third: "slot-finished_3.mp3",
  jackpot: "jackpot.wav",
} as const

export type SlotSound = keyof typeof soundFiles

// Browser audio is created and resumed only from the sound toggle's click.
export class SlotsAudio {
  private context: AudioContext | null = null
  private buffers = new Map<SlotSound, AudioBuffer>()
  private sources = new Set<AudioBufferSourceNode>()

  async enable() {
    this.context ??= new AudioContext()
    await this.context.resume()
    const context = this.context

    await Promise.all(
      Object.entries(soundFiles).map(async ([name, file]) => {
        if (this.buffers.has(name as SlotSound)) return
        const response = await fetch(
          `/posts/implementing-slots/demo/sounds/${file}`
        )
        if (!response.ok) throw new Error("Sound is unavailable")
        const buffer = await context.decodeAudioData(
          await response.arrayBuffer()
        )
        this.buffers.set(name as SlotSound, buffer)
      })
    )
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
    this.stop()
    void this.context?.close()
  }
}
