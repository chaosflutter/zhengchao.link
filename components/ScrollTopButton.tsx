import { useEffect, useState } from 'react'

export function ScrollTopButton() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const handleWindowScroll = () => {
      setShow(window.scrollY > 260)
    }

    window.addEventListener('scroll', handleWindowScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleWindowScroll)
  }, [])

  const handleClick = () => {
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  if (!show) return null

  return (
    <button
      aria-label="Scroll to top"
      type="button"
      onClick={handleClick}
      className="fixed right-6 bottom-6 z-20 hidden h-9 w-9 place-items-center border-2 border-bc-ink-dark bg-bc-paper font-pixel text-xs text-bc-ink-dark transition-colors duration-150 hover:bg-bc-ink-dark hover:text-bc-gold md:grid"
    >
      ↑
    </button>
  )
}
