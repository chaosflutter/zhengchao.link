import clsx from 'clsx'
import Link from 'next/link'
import { useRouter } from 'next/router'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { BATTLE_CITY_CHANNELS } from '~/data/battleCityNav'
import { ChannelSprite, TankSprite } from './PixelSprites'
import { useRetroSfx } from './useRetroSfx'

interface RowMetric {
  y: number
  rightX: number
}

interface StageGeometry {
  width: number
  height: number
  tankX: number
  rows: RowMetric[]
}

const TANK_SIZE = 72

export function BattleCityStage() {
  const router = useRouter()
  const {
    enabled: sfxEnabled,
    toggle: toggleSfx,
    playMove,
    playFire,
    playHit,
  } = useRetroSfx()

  const stageRef = useRef<HTMLDivElement | null>(null)
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([])

  const [activeIndex, setActiveIndex] = useState(0)
  const [hitIndex, setHitIndex] = useState<number | null>(null)
  const [treadFrame, setTreadFrame] = useState<0 | 1>(0)
  const [geometry, setGeometry] = useState<StageGeometry | null>(null)
  const [tankY, setTankY] = useState<number>(0)
  const [recoilX, setRecoilX] = useState<number>(0)
  const [shellPos, setShellPos] = useState<{ x: number; y: number } | null>(
    null
  )
  const [burstPos, setBurstPos] = useState<{ x: number; y: number } | null>(
    null
  )

  const activeRef = useRef(0)
  const tankYRef = useRef(0)
  const recoilRef = useRef(0)
  const treadTickRef = useRef(0)
  const firingRef = useRef(false)
  const wheelLockRef = useRef(0)
  const reducedMotionRef = useRef(false)

  // Prefetch primary channels for instant page flip after cannon impact
  useEffect(() => {
    BATTLE_CITY_CHANNELS.forEach((ch) => {
      router.prefetch(ch.href).catch(() => {})
    })
  }, [router])

  // Track user's reduced-motion preference
  useEffect(() => {
    if (typeof window === 'undefined') return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    reducedMotionRef.current = mq.matches
    const onChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Measure real DOM row positions so the tank barrel aligns pixel-perfectly with every menu row
  const measureGeometry = useCallback(() => {
    const stageEl = stageRef.current
    if (!stageEl) return
    const stageRect = stageEl.getBoundingClientRect()
    if (stageRect.width === 0 || stageRect.height === 0) return

    const rows: RowMetric[] = BATTLE_CITY_CHANNELS.map((_, idx) => {
      const el = itemRefs.current[idx]
      if (!el) {
        return {
          y: stageRect.height * 0.45 + idx * 54,
          rightX: Math.min(340, stageRect.width * 0.45),
        }
      }
      const r = el.getBoundingClientRect()
      return {
        y: r.top - stageRect.top + r.height / 2,
        rightX: r.right - stageRect.left + 12,
      }
    })

    // Position the tank gracefully on the right side with generous open lane
    const tankX = Math.max(
      Math.min(stageRect.width - 170, stageRect.width * 0.76),
      Math.max(...rows.map((r) => r.rightX)) + 120
    )

    setGeometry({
      width: stageRect.width,
      height: stageRect.height,
      tankX,
      rows,
    })

    const initialY = rows[activeRef.current]?.y ?? stageRect.height / 2
    if (tankYRef.current === 0 || reducedMotionRef.current) {
      tankYRef.current = initialY
      setTankY(initialY)
    }
  }, [])

  useEffect(() => {
    measureGeometry()
    const stageEl = stageRef.current
    if (!stageEl) return

    const ro = new ResizeObserver(() => measureGeometry())
    ro.observe(stageEl)
    window.addEventListener('resize', measureGeometry)
    // Re-measure once web fonts finish loading so Silkscreen metrics are exact
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measureGeometry).catch(() => {})
    }
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measureGeometry)
    }
  }, [measureGeometry])

  const selectIndex = useCallback(
    (nextIndex: number) => {
      const total = BATTLE_CITY_CHANNELS.length
      const normalized = ((nextIndex % total) + total) % total
      if (normalized !== activeRef.current) {
        activeRef.current = normalized
        setActiveIndex(normalized)
        playMove(normalized)
      }
    },
    [playMove]
  )

  const fireAndNavigate = useCallback(
    (idx: number) => {
      if (firingRef.current) return
      selectIndex(idx)
      const channel = BATTLE_CITY_CHANNELS[idx]
      if (!channel) return

      const isDesktop =
        typeof window !== 'undefined' && window.innerWidth >= 768

      // Respect reduced motion & small screens: navigate immediately
      if (reducedMotionRef.current || !isDesktop || !geometry) {
        router.push(channel.href)
        return
      }

      const targetRow = geometry.rows[idx]
      if (!targetRow) {
        router.push(channel.href)
        return
      }

      firingRef.current = true
      recoilRef.current = 8
      setRecoilX(8)
      playFire()

      // Snap tank cleanly to row before shell leaves barrel
      tankYRef.current = targetRow.y
      setTankY(targetRow.y)

      const startX = geometry.tankX - 6
      const endX = targetRow.rightX
      const y = targetRow.y
      const startTime = performance.now()
      const duration = 200

      const stepShot = (now: number) => {
        const progress = Math.min(1, (now - startTime) / duration)
        const sx = startX + (endX - startX) * progress
        setShellPos({ x: sx, y })

        if (progress < 1) {
          requestAnimationFrame(stepShot)
        } else {
          setShellPos(null)
          setBurstPos({ x: endX, y })
          setHitIndex(idx)
          playHit()
          window.setTimeout(() => {
            setBurstPos(null)
            setHitIndex(null)
            firingRef.current = false
            router.push(channel.href)
          }, 120)
        }
      }

      requestAnimationFrame(stepShot)
    },
    [geometry, playFire, playHit, router, selectIndex]
  )

  // Smooth vertical glide + tread alternation loop on desktop
  useEffect(() => {
    if (!geometry) return
    let rafId = 0

    const tick = () => {
      const targetRow = geometry.rows[activeRef.current]
      if (targetRow) {
        const dy = targetRow.y - tankYRef.current
        if (reducedMotionRef.current || Math.abs(dy) <= 0.45) {
          if (tankYRef.current !== targetRow.y) {
            tankYRef.current = targetRow.y
            setTankY(targetRow.y)
          }
        } else {
          tankYRef.current += dy * 0.2
          setTankY(tankYRef.current)
          treadTickRef.current += 1
          if (treadTickRef.current % 3 === 0) {
            setTreadFrame((prev) => (prev === 0 ? 1 : 0))
          }
        }
      }

      if (recoilRef.current > 0.15) {
        recoilRef.current *= 0.76
        setRecoilX(recoilRef.current)
      } else if (recoilRef.current !== 0) {
        recoilRef.current = 0
        setRecoilX(0)
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [geometry])

  // Keyboard navigation: ArrowUp/Down, W/S, Vim j/k, Enter/Space
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return

      if (e.key === 'ArrowDown' || e.key === 'j' || e.key === 's') {
        e.preventDefault()
        selectIndex(activeRef.current + 1)
      } else if (e.key === 'ArrowUp' || e.key === 'k' || e.key === 'w') {
        e.preventDefault()
        selectIndex(activeRef.current - 1)
      } else if (e.key === 'Enter' || e.key === ' ') {
        // Don't hijack Space/Enter on the SFX toggle button
        if ((e.target as HTMLElement | null)?.dataset?.role === 'sfx-toggle') {
          return
        }
        e.preventDefault()
        fireAndNavigate(activeRef.current)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [fireAndNavigate, selectIndex])

  // Throttled wheel tuning
  const handleWheel = useCallback(
    (e: React.WheelEvent<HTMLDivElement>) => {
      if (Math.abs(e.deltaY) < 8) return
      const now = Date.now()
      if (now - wheelLockRef.current < 180) return
      wheelLockRef.current = now
      selectIndex(activeRef.current + (e.deltaY > 0 ? 1 : -1))
    },
    [selectIndex]
  )

  const activeRow = geometry?.rows[activeIndex]
  const tankTop = tankY - TANK_SIZE / 2
  const tankDrawX = (geometry?.tankX ?? 0) + recoilX

  return (
    <div
      ref={stageRef}
      onWheel={handleWheel}
      className="bc-stage relative flex min-h-[100dvh] w-full flex-col justify-center overflow-hidden bg-bc-night text-bc-ink-light select-none"
    >
      {/* Whisper-subtle CRT scanlines */}
      <div
        className="bc-crt-scanlines pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      {/* Desktop interactive Battle City SVG lane (tank + sightline + shell + burst) */}
      {geometry && (
        <svg
          className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
          width={geometry.width}
          height={geometry.height}
          viewBox={`0 0 ${geometry.width} ${geometry.height}`}
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          {/* Faint vertical lane guide behind the 1P tank */}
          <line
            x1={geometry.tankX + TANK_SIZE / 2}
            y1={Math.max(48, (geometry.rows[0]?.y ?? 140) - 64)}
            x2={geometry.tankX + TANK_SIZE / 2}
            y2={Math.min(
              geometry.height - 48,
              (geometry.rows[geometry.rows.length - 1]?.y ?? 420) + 64
            )}
            stroke="rgba(244, 241, 232, 0.08)"
            strokeWidth="2"
            strokeDasharray="6 8"
          />

          {/* Quiet minimal Battle City brick accents flanking the right edge */}
          <g opacity="0.2" fill="#C44D32">
            <rect
              x={geometry.tankX + TANK_SIZE + 26}
              y={Math.max(60, (geometry.rows[0]?.y ?? 160) - 36)}
              width="14"
              height="6"
            />
            <rect
              x={geometry.tankX + TANK_SIZE + 42}
              y={Math.max(60, (geometry.rows[0]?.y ?? 160) - 36)}
              width="14"
              height="6"
            />
            <rect
              x={geometry.tankX + TANK_SIZE + 34}
              y={Math.max(60, (geometry.rows[0]?.y ?? 160) - 28)}
              width="14"
              height="6"
            />
            <rect
              x={geometry.tankX + TANK_SIZE + 26}
              y={Math.min(
                geometry.height - 84,
                (geometry.rows[geometry.rows.length - 1]?.y ?? 380) + 18
              )}
              width="14"
              height="6"
            />
            <rect
              x={geometry.tankX + TANK_SIZE + 42}
              y={Math.min(
                geometry.height - 84,
                (geometry.rows[geometry.rows.length - 1]?.y ?? 380) + 18
              )}
              width="14"
              height="6"
            />
            <rect
              x={geometry.tankX + TANK_SIZE + 34}
              y={Math.min(
                geometry.height - 76,
                (geometry.rows[geometry.rows.length - 1]?.y ?? 380) + 26
              )}
              width="14"
              height="6"
            />
          </g>

          {/* Crisp golden dotted aiming line locking directly from barrel tip to active menu item */}
          {activeRow && (
            <>
              <line
                x1={tankDrawX - 8}
                y1={tankY}
                x2={activeRow.rightX + 4}
                y2={tankY}
                stroke="rgba(242, 190, 66, 0.36)"
                strokeWidth="2"
                strokeDasharray="4 6"
              />
              <rect
                x={activeRow.rightX}
                y={tankY - 3}
                width="6"
                height="6"
                fill="#F2BE42"
              />
            </>
          )}

          {/* Fired pixel shell */}
          {shellPos && (
            <g transform={`translate(${shellPos.x}, ${shellPos.y})`}>
              <rect x="0" y="-3" width="10" height="6" fill="#F4F1E8" />
              <rect x="8" y="-2" width="6" height="4" fill="#F2BE42" />
            </g>
          )}

          {/* 4-pixel impact burst */}
          {burstPos && (
            <g transform={`translate(${burstPos.x}, ${burstPos.y})`}>
              <rect x="-12" y="-12" width="6" height="6" fill="#F2BE42" />
              <rect x="6" y="-12" width="6" height="6" fill="#F2BE42" />
              <rect x="-12" y="6" width="6" height="6" fill="#F2BE42" />
              <rect x="6" y="6" width="6" height="6" fill="#F2BE42" />
              <rect x="-4" y="-4" width="8" height="8" fill="#F4F1E8" />
            </g>
          )}
        </svg>
      )}

      {/* Positioned 1P Golden Tank sprite on desktop (compositor transform) */}
      {geometry && (
        <div
          className="pointer-events-none absolute top-0 left-0 hidden md:block"
          style={{
            transform: `translate3d(${tankDrawX.toFixed(
              1
            )}px, ${tankTop.toFixed(1)}px, 0)`,
            willChange: 'transform',
          }}
          aria-hidden="true"
        >
          <TankSprite treadFrame={treadFrame} size={TANK_SIZE} />
        </div>
      )}

      {/* Left-aligned content-first menu (ONLY identity + 4 real channels) */}
      <main className="relative z-10 mx-auto w-full max-w-5xl px-7 py-14 sm:px-12 md:px-16">
        <div className="max-w-sm">
          <div className="mb-10 md:mb-12">
            <div className="mb-2 flex items-center justify-between">
              <p className="font-editorial text-lg italic text-bc-ink-light/65">
                hello, i&apos;m
              </p>
              {/* Compact tank emblem on mobile where the right lane hides */}
              <div className="md:hidden" aria-hidden="true">
                <TankSprite size={34} />
              </div>
            </div>
            <h1 className="font-pixel text-3xl font-bold tracking-tight text-bc-ink-light sm:text-4xl">
              Chad Cheng
            </h1>
          </div>

          <nav aria-label="Main">
            <ul className="flex flex-col items-start gap-3">
              {BATTLE_CITY_CHANNELS.map((channel, idx) => {
                const isActive = idx === activeIndex
                const isHit = idx === hitIndex
                return (
                  <li key={channel.id}>
                    <Link
                      href={channel.href}
                      ref={(el) => {
                        itemRefs.current[idx] = el
                      }}
                      onMouseEnter={() => selectIndex(idx)}
                      onFocus={() => selectIndex(idx)}
                      onClick={(e) => {
                        // Allow native Ctrl/Cmd/Shift/Middle click
                        if (
                          e.metaKey ||
                          e.ctrlKey ||
                          e.shiftKey ||
                          e.altKey ||
                          e.button !== 0
                        ) {
                          return
                        }
                        e.preventDefault()
                        fireAndNavigate(idx)
                      }}
                      className="group relative inline-flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bc-gold"
                    >
                      <span
                        className={clsx(
                          'bc-pixel-chamfer inline-flex items-center gap-3.5 px-3.5 py-2 pr-5 transition-colors duration-150',
                          isHit
                            ? 'bg-bc-gold text-bc-night'
                            : isActive
                            ? 'bg-bc-ink-light text-bc-night'
                            : 'bg-transparent text-bc-ink-light/65 hover:text-bc-ink-light'
                        )}
                      >
                        <ChannelSprite
                          sprite={channel.sprite}
                          className={clsx(
                            'h-[18px] w-[18px] shrink-0 transition-opacity duration-150',
                            isActive ? 'opacity-100' : 'opacity-60'
                          )}
                        />
                        <span
                          className={clsx(
                            'font-pixel text-xl tracking-wide sm:text-[22px]',
                            isActive ? 'font-bold' : 'font-normal'
                          )}
                        >
                          {channel.label}
                        </span>
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>
      </main>

      {/* Quiet bottom-right 8-bit SFX toggle (default OFF, zero visual intrusion) */}
      <button
        type="button"
        data-role="sfx-toggle"
        onClick={toggleSfx}
        aria-pressed={sfxEnabled}
        aria-label={sfxEnabled ? '关闭 8-bit 音效' : '开启 8-bit 音效'}
        className={clsx(
          'fixed right-6 bottom-5 z-20 border px-2.5 py-1 font-pixel text-[10px] tracking-wider transition-colors duration-150',
          sfxEnabled
            ? 'border-bc-gold text-bc-gold'
            : 'border-bc-ink-light/20 text-bc-ink-light/45 hover:border-bc-ink-light/50 hover:text-bc-ink-light/80'
        )}
      >
        SFX: {sfxEnabled ? 'ON' : 'OFF'}
      </button>
    </div>
  )
}
