import clsx from 'clsx'
import React, { useRef, useState } from 'react'

export function Pre({ children }: { children: React.ReactNode }) {
  const textInput = useRef<HTMLDivElement | null>(null)
  const [copied, setCopied] = useState(false)

  const onCopy = () => {
    if (!textInput.current) return
    let innerText = textInput.current.innerText || ''
    innerText = innerText.replace(/^COPY\n|^COPIED\n/i, '')
    navigator.clipboard.writeText(innerText).catch(() => {})
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div ref={textInput} className="bc-code-wrap relative">
      <button
        aria-label={copied ? 'Copied code' : 'Copy code'}
        type="button"
        onClick={onCopy}
        className={clsx(
          'bc-code-copy absolute top-2.5 right-2.5 z-10 border px-2 py-0.5 font-pixel text-[10px]',
          copied
            ? 'border-bc-gold bg-bc-gold text-bc-night'
            : 'border-bc-ink-light/30 bg-bc-night text-bc-ink-light/80 hover:border-bc-gold hover:text-bc-gold'
        )}
      >
        {copied ? 'COPIED' : 'COPY'}
      </button>
      <pre>{children}</pre>
    </div>
  )
}
