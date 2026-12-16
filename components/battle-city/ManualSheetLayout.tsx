import clsx from 'clsx'
import Link from 'next/link'
import { useRouter } from 'next/router'
import React, { useEffect } from 'react'
import { BATTLE_CITY_CHANNELS } from '~/data/battleCityNav'
import { siteMetadata } from '~/data/siteMetadata'
import { TankSprite } from './PixelSprites'

function isChannelActive(pathname: string, channelId: string): boolean {
  if (channelId === 'writings') {
    return pathname === '/posts' || pathname.startsWith('/post/')
  }
  if (channelId === 'topics') {
    return pathname === '/topics' || pathname.startsWith('/topics/')
  }
  if (channelId === 'projects') {
    return pathname === '/projects'
  }
  if (channelId === 'about') {
    return pathname === '/about'
  }
  return false
}

export function ManualSheetLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()

  // Press Esc on any content sheet to return cleanly to the Battle City home stage
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      const target = e.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return
      }
      // Do not exit page while image lightbox is open
      if (document.documentElement.classList.contains('prevent-scroll')) {
        return
      }
      router.push('/')
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [router])

  return (
    <div className="min-h-screen bg-bc-paper text-bc-ink-dark">
      {/* Top Strategy Manual Header */}
      <header className="sticky top-0 z-30 border-b-2 border-bc-ink-dark bg-bc-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2.5 font-pixel text-sm font-bold tracking-tight text-bc-ink-dark transition-colors hover:text-bc-brick"
          >
            <TankSprite size={18} barrelTipColor="#161922" />
            <span>CHAD CHENG</span>
          </Link>

          <nav
            aria-label="Sections"
            className="hidden items-center gap-1.5 sm:flex"
          >
            {BATTLE_CITY_CHANNELS.map((channel) => {
              const active = isChannelActive(router.pathname, channel.id)
              return (
                <Link
                  key={channel.id}
                  href={channel.href}
                  aria-current={active ? 'page' : undefined}
                  className="inline-flex"
                >
                  <span
                    className={clsx(
                      'bc-pixel-chamfer-sm px-3 py-1 font-pixel text-xs transition-colors duration-150',
                      active
                        ? 'bg-bc-ink-dark text-bc-gold'
                        : 'text-bc-ink-dark/65 hover:bg-bc-ink-dark/10 hover:text-bc-ink-dark'
                    )}
                  >
                    {channel.label}
                  </span>
                </Link>
              )
            })}
          </nav>

          <Link
            href="/"
            aria-label="返回坦克首页舞台"
            title="返回首页 (Esc)"
            className="grid h-8 w-8 shrink-0 place-items-center border-2 border-bc-ink-dark font-pixel text-sm leading-none text-bc-ink-dark transition-colors duration-150 hover:bg-bc-ink-dark hover:text-bc-paper"
          >
            ×
          </Link>
        </div>

        {/* Mobile compact channel bar */}
        <nav
          aria-label="Mobile sections"
          className="flex items-center gap-1.5 overflow-x-auto border-t border-bc-ink-dark/15 px-5 py-2 sm:hidden"
        >
          {BATTLE_CITY_CHANNELS.map((channel) => {
            const active = isChannelActive(router.pathname, channel.id)
            return (
              <Link
                key={channel.id}
                href={channel.href}
                aria-current={active ? 'page' : undefined}
                className="inline-flex shrink-0"
              >
                <span
                  className={clsx(
                    'bc-pixel-chamfer-sm px-2.5 py-1 font-pixel text-[11px]',
                    active
                      ? 'bg-bc-ink-dark text-bc-gold'
                      : 'text-bc-ink-dark/65'
                  )}
                >
                  {channel.label}
                </span>
              </Link>
            )
          })}
        </nav>
      </header>

      {/* Main Editorial Content */}
      <main className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
        {children}
      </main>

      {/* Restrained Manual Footer */}
      <footer className="mx-auto max-w-4xl border-t border-dashed border-bc-ink-dark/20 px-5 py-8 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-bc-muted">
          <span>
            © {new Date().getFullYear()} {siteMetadata.fullName}
          </span>
          <div className="flex items-center gap-5">
            <a
              href="/feed.xml"
              className="transition-colors hover:text-bc-brick"
            >
              RSS
            </a>
            <a
              href={siteMetadata.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-bc-brick"
            >
              GitHub
            </a>
            <Link
              href="/"
              className="font-pixel text-[11px] text-bc-ink-dark transition-colors hover:text-bc-brick"
            >
              ← STAGE
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
