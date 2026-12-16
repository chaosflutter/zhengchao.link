import Link from 'next/link'
import { kebabCase } from '~/utils/kebab-case'

export function Tag({ text }: { text: string }) {
  return (
    <Link
      href={`/topics/${kebabCase(text)}`}
      className="inline-block border border-bc-ink-dark/20 bg-bc-paper px-2.5 py-0.5 font-mono text-xs text-bc-ink-dark transition-colors duration-150 hover:border-bc-ink-dark hover:bg-bc-gold/25 hover:text-bc-ink-dark"
    >
      #{text.split(' ').join('-')}
    </Link>
  )
}
