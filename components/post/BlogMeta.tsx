import type { BlogMetaProps } from '~/types'
import { formatDate } from '~/utils/date'

export function BlogMeta({ date, readingTime }: BlogMetaProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-bc-muted">
      <time dateTime={date}>{formatDate(date)}</time>
      {readingTime?.text && (
        <>
          <span aria-hidden="true">/</span>
          <span>{readingTime.text}</span>
        </>
      )}
    </div>
  )
}
