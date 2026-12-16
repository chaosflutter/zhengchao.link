import Link from 'next/link'
import { useMemo, useState } from 'react'
import { SectionEmblem } from '~/components/battle-city/PixelSprites'
import type { BlogFrontMatter, ListLayoutProps } from '~/types'

const SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

function formatShortDate(dateStr: string): string {
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return dateStr
  const month = SHORT_MONTHS[d.getMonth()]
  const day = String(d.getDate()).padStart(2, '0')
  return `${month} ${day}`
}

function getYearKey(dateStr: string): string {
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return 'Archive'
  return String(d.getFullYear())
}

export function ListLayout(props: ListLayoutProps) {
  const {
    posts,
    title,
    description = '一砖一瓦记录前端工程、编辑器工具链，以及听播客与阅读留下的「余味」。',
    sprite = 'brick',
    backLink,
  } = props
  const [searchValue, setSearchValue] = useState('')

  const visiblePosts = useMemo(() => {
    const published = posts.filter((p) => p.draft !== true)
    const q = searchValue.trim().toLowerCase()
    if (!q) return published
    return published.filter((frontMatter) => {
      const searchContent = [
        frontMatter.title || '',
        frontMatter.summary || '',
        ...(frontMatter.topics || []),
      ]
        .join(' ')
        .toLowerCase()
      return searchContent.includes(q)
    })
  }, [posts, searchValue])

  const groupedByYear = useMemo(() => {
    const map = new Map<string, BlogFrontMatter[]>()
    visiblePosts.forEach((post) => {
      const year = getYearKey(post.date)
      const bucket = map.get(year)
      if (bucket) {
        bucket.push(post)
      } else {
        map.set(year, [post])
      }
    })
    return Array.from(map.entries())
  }, [visiblePosts])

  return (
    <div>
      {backLink && (
        <div className="mb-5">
          <Link
            href={backLink.href}
            className="inline-flex items-center font-pixel text-xs text-bc-muted transition-colors hover:text-bc-brick"
          >
            {backLink.label}
          </Link>
        </div>
      )}

      {/* Strategy Manual Section Header */}
      <header className="flex flex-col justify-between gap-6 border-b border-dashed border-bc-ink-dark/25 pb-8 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-pixel text-3xl font-bold tracking-tight text-bc-ink-dark sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-7 text-bc-muted sm:text-[15px]">
            {description}
          </p>
        </div>
        <SectionEmblem sprite={sprite} className="hidden h-14 w-20 sm:block" />
      </header>

      {/* Quiet inline filter */}
      <div className="mt-6 flex items-center justify-between gap-4 border-b border-bc-ink-dark/15 pb-3">
        <label htmlFor="bc-post-search" className="sr-only">
          搜索文章
        </label>
        <input
          id="bc-post-search"
          type="search"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          placeholder="搜索标题或主题..."
          className="w-full max-w-sm border-0 bg-transparent px-0 py-1 font-sans text-sm text-bc-ink-dark placeholder:text-bc-muted/70 focus:ring-0"
        />
        <span className="shrink-0 font-mono text-xs text-bc-muted">
          {visiblePosts.length} {visiblePosts.length === 1 ? 'post' : 'posts'}
        </span>
      </div>

      {/* Year-grouped archive */}
      {groupedByYear.length === 0 ? (
        <div className="py-16 text-center font-mono text-sm text-bc-muted">
          没有找到匹配的文章，试试其他关键词。
        </div>
      ) : (
        <div className="mt-4 space-y-10">
          {groupedByYear.map(([year, yearPosts]) => (
            <section key={year} aria-labelledby={`year-${year}`}>
              <div className="mb-2 flex items-center gap-2.5 pt-4">
                <span
                  className="inline-block h-2.5 w-2.5 bg-bc-brick"
                  aria-hidden="true"
                />
                <h2
                  id={`year-${year}`}
                  className="font-pixel text-xs tracking-wider text-bc-brick"
                >
                  {year}
                </h2>
              </div>

              <ul className="divide-y divide-bc-ink-dark/10">
                {yearPosts.map((post) => {
                  const primaryTopic = post.topics?.[0]
                  return (
                    <li key={post.slug}>
                      <Link
                        href={`/post/${post.slug}`}
                        className="group grid grid-cols-1 items-baseline gap-1 px-2 py-3.5 transition-colors duration-150 hover:bg-bc-gold/20 sm:grid-cols-[74px_1fr_auto] sm:gap-5"
                      >
                        <time
                          dateTime={post.date}
                          className="font-mono text-xs text-bc-muted"
                        >
                          {formatShortDate(post.date)}
                        </time>
                        <span className="font-editorial text-[17px] font-semibold leading-snug text-bc-ink-dark transition-colors group-hover:text-bc-brick">
                          {post.title}
                        </span>
                        {primaryTopic && (
                          <span className="font-mono text-[11px] text-bc-muted">
                            {primaryTopic}
                          </span>
                        )}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}

export default ListLayout
