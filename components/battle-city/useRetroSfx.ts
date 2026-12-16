import { useCallback, useEffect, useRef, useState } from 'react'

const STORAGE_KEY = 'bc_sfx_enabled'

export function useRetroSfx() {
  const [enabled, setEnabled] = useState(false)
  const ctxRef = useRef<AudioContext | null>(null)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved === '1') setEnabled(true)
    } catch {
      // ignore storage errors
    }
  }, [])

  const playTone = useCallback(
    (
      freq: number,
      duration: number,
      type: 'sine' | 'square' | 'sawtooth' | 'triangle' = 'square',
      volume = 0.035,
      endFreq?: number
    ) => {
      if (!enabled || typeof window === 'undefined') return
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext
        if (!AudioCtx) return
        if (!ctxRef.current) ctxRef.current = new AudioCtx()
        const ctx = ctxRef.current
        if (ctx.state === 'suspended') {
          ctx.resume().catch(() => {})
        }
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = type
        osc.frequency.setValueAtTime(freq, ctx.currentTime)
        if (endFreq) {
          osc.frequency.exponentialRampToValueAtTime(
            endFreq,
            ctx.currentTime + duration
          )
        }
        gain.gain.setValueAtTime(volume, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(
          0.0001,
          ctx.currentTime + duration
        )
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start()
        osc.stop(ctx.currentTime + duration)
      } catch {
        // ignore audio context errors
      }
    },
    [enabled]
  )

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev
      try {
        window.localStorage.setItem(STORAGE_KEY, next ? '1' : '0')
      } catch {
        // ignore storage errors
      }
      if (next && typeof window !== 'undefined') {
        try {
          const AudioCtx =
            window.AudioContext ||
            (window as unknown as { webkitAudioContext: typeof AudioContext })
              .webkitAudioContext
          if (AudioCtx) {
            if (!ctxRef.current) ctxRef.current = new AudioCtx()
            const ctx = ctxRef.current
            if (ctx.state === 'suspended') ctx.resume().catch(() => {})
            const osc = ctx.createOscillator()
            const gain = ctx.createGain()
            osc.type = 'square'
            osc.frequency.setValueAtTime(520, ctx.currentTime)
            gain.gain.setValueAtTime(0.03, ctx.currentTime)
            gain.gain.exponentialRampToValueAtTime(
              0.0001,
              ctx.currentTime + 0.06
            )
            osc.connect(gain)
            gain.connect(ctx.destination)
            osc.start()
            osc.stop(ctx.currentTime + 0.06)
          }
        } catch {
          // ignore
        }
      }
      return next
    })
  }, [])

  const playMove = useCallback(
    (index: number) => {
      playTone(300 + index * 48, 0.045, 'square', 0.025)
    },
    [playTone]
  )

  const playFire = useCallback(() => {
    playTone(220, 0.11, 'sawtooth', 0.04, 110)
  }, [playTone])

  const playHit = useCallback(() => {
    playTone(130, 0.09, 'triangle', 0.05, 70)
  }, [playTone])

  return { enabled, toggle, playMove, playFire, playHit }
}
