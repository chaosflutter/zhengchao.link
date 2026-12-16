import Link from 'next/link'
import { Comments } from '~/components/comments'
import { BlogMeta } from '~/components/post/BlogMeta'
import { BlogTopics } from '~/components/post/BlogTopics'
import { ScrollTopButton } from '~/components/ScrollTopButton'
import { BlogSeo } from '~/components/SEO'
import { SocialButtons } from '~/components/SocialButtons'
import { siteMetadata } from '~/data/siteMetadata'
import type { PostSimpleLayoutProps } from '~/types'

function PostSimple(props: PostSimpleLayoutProps) {
  const {
    frontMatter,
    type,
    children,
    authorDetails,
    commentConfig,
    prev,
    next,
  } = props
  const { date, title, slug, fileName, topics, readingTime, origin, gzh, jj } =
    frontMatter
  const postUrl = `${siteMetadata.siteUrl}/${type}/${slug}`

  return (
    <>
      <BlogSeo url={postUrl} authorDetails={authorDetails} {...frontMatter} />
      <ScrollTopButton />

      <article className="mx-auto max-w-[68ch]">
        <div className="mb-6">
          <Link
            href="/posts"
            className="inline-flex items-center font-pixel text-xs text-bc-muted transition-colors hover:text-bc-brick"
          >
            ← writings
          </Link>
        </div>

        <header className="border-b border-dashed border-bc-ink-dark/25 pb-7">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <BlogMeta date={date} slug={slug} readingTime={readingTime} />
            <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-bc-muted">
              {gzh && (
                <span>
                  同步于公众号:{' '}
                  <a
                    className="text-bc-ink-dark underline decoration-bc-brick/50 underline-offset-4 hover:text-bc-brick"
                    href={gzh}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    长期主义乐观派
                  </a>
                </span>
              )}
              {jj && (
                <span>
                  同步于掘金:{' '}
                  <a
                    className="text-bc-ink-dark underline decoration-bc-brick/50 underline-offset-4 hover:text-bc-brick"
                    href={jj}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    chaosflutter
                  </a>
                </span>
              )}
            </div>
          </div>

          <h1 className="font-editorial text-2xl font-semibold leading-snug tracking-tight text-bc-ink-dark sm:text-[32px] sm:leading-[1.35]">
            {title}
          </h1>
        </header>

        <div className="py-8">
          <div className="prose bc-prose max-w-none">{children}</div>

          {origin && (
            <div className="mt-8 border-l-2 border-bc-ink-dark/25 pl-3 font-mono text-xs text-bc-muted">
              Translated from:{' '}
              <a
                href={origin}
                target="_blank"
                rel="noopener noreferrer"
                className="break-all text-bc-ink-dark underline underline-offset-2 hover:text-bc-brick"
              >
                {origin}
              </a>
            </div>
          )}

          <div className="mt-10 border-t border-dashed border-bc-ink-dark/20 pt-6">
            <BlogTopics topics={topics} />
            <SocialButtons
              postUrl={postUrl}
              title={title}
              fileName={fileName}
            />
          </div>

          {(prev || next) && (
            <nav
              aria-label="Adjacent posts"
              className="mt-2 grid grid-cols-1 gap-4 border-t border-dashed border-bc-ink-dark/20 py-6 sm:grid-cols-2"
            >
              <div>
                {prev && (
                  <Link
                    href={`/post/${prev.slug}`}
                    className="group block text-left"
                  >
                    <span className="block font-pixel text-[10px] text-bc-muted">
                      ← PREV
                    </span>
                    <span className="mt-1 block font-editorial text-sm font-semibold text-bc-ink-dark transition-colors group-hover:text-bc-brick">
                      {prev.title}
                    </span>
                  </Link>
                )}
              </div>
              <div className="sm:text-right">
                {next && (
                  <Link
                    href={`/post/${next.slug}`}
                    className="group block sm:text-right"
                  >
                    <span className="block font-pixel text-[10px] text-bc-muted">
                      NEXT →
                    </span>
                    <span className="mt-1 block font-editorial text-sm font-semibold text-bc-ink-dark transition-colors group-hover:text-bc-brick">
                      {next.title}
                    </span>
                  </Link>
                )}
              </div>
            </nav>
          )}

          <div className="border-t border-dashed border-bc-ink-dark/20 pt-4">
            <Comments frontMatter={frontMatter} config={commentConfig} />
          </div>
        </div>
      </article>
    </>
  )
}

export default PostSimple
