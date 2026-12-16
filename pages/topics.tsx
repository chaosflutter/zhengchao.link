import Link from 'next/link'
import { SectionEmblem } from '~/components/battle-city/PixelSprites'
import { PageSeo } from '~/components/SEO'
import { siteMetadata } from '~/data/siteMetadata'
import { getAllTopics } from '~/libs/topics'
import type { TopicsCount } from '~/types'
import { kebabCase } from '~/utils/kebab-case'

export function getStaticProps() {
  const topics = getAllTopics('posts')
  return { props: { topics } }
}

export default function Topics({ topics }: { topics: TopicsCount }) {
  const sortedTopics = Object.keys(topics).sort((a, b) => topics[b] - topics[a])

  return (
    <>
      <PageSeo
        title={`Topics - ${siteMetadata.author}`}
        description="按主题地形图索引所有技术探索与个人思考。"
      />
      <div>
        <header className="flex flex-col justify-between gap-6 border-b border-dashed border-bc-ink-dark/25 pb-8 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-pixel text-3xl font-bold tracking-tight text-bc-ink-dark sm:text-4xl">
              topics
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-7 text-bc-muted sm:text-[15px]">
              共 {sortedTopics.length} 个主题地形格，按文章数量排列。
            </p>
          </div>
          <SectionEmblem
            sprite="terrain"
            className="hidden h-14 w-20 sm:block"
          />
        </header>

        {sortedTopics.length === 0 ? (
          <p className="py-16 text-center font-mono text-sm text-bc-muted">
            暂无主题。
          </p>
        ) : (
          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sortedTopics.map((topic) => (
              <li key={topic}>
                <Link
                  href={`/topics/${kebabCase(topic)}`}
                  className="group flex items-center justify-between border border-bc-ink-dark/20 bg-bc-paper px-4 py-3.5 transition-colors duration-150 hover:border-bc-ink-dark hover:bg-bc-gold/20"
                >
                  <span className="flex items-center gap-2.5 font-mono text-sm font-medium text-bc-ink-dark group-hover:text-bc-brick">
                    <span
                      className="inline-block h-2 w-2 bg-bc-brick/75 transition-colors group-hover:bg-bc-brick"
                      aria-hidden="true"
                    />
                    {topic}
                  </span>
                  <span className="font-pixel text-xs text-bc-muted group-hover:text-bc-ink-dark">
                    {String(topics[topic]).padStart(2, '0')}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}
