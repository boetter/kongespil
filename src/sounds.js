// Short, locally synthesized plucked notes. Sound starts only after a gesture.
let ctx,
  enabled = true
export function soundOn(value) {
  enabled = value
}
export function play(type = 'tap') {
  if (!enabled) return
  try {
    ctx ??= new AudioContext()
    if (ctx.state === 'suspended') ctx.resume().catch(() => {})
    const song = {
      win: [293.66, 440, 587.33, 739.99],
      royal: [220, 329.63, 440, 554.37, 659.25, 880],
      bad: [164.81, 146.83],
      pick: [440, 587.33],
      tap: [329.63],
      stamp: [130.81, 261.63],
    }[type]
    song.forEach((f, i) => {
      const start = ctx.currentTime + i * (type === 'royal' ? 0.117 : 0.082)
      const osc = ctx.createOscillator(),
        gain = ctx.createGain()
      osc.type = type === 'stamp' ? 'triangle' : 'sine'
      osc.frequency.value = f
      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.exponentialRampToValueAtTime(0.075, start + 0.009)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + (type === 'tap' ? 0.18 : 0.65))
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(start)
      osc.stop(start + 0.7)
    })
  } catch {
    /* Gameplay works without Web Audio. */
  }
}
