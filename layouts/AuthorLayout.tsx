import { SectionEmblem } from '~/components/battle-city/PixelSprites'
import { PageSeo } from '~/components/SEO'
import { siteMetadata } from '~/data/siteMetadata'
import type { AuthorLayoutProps } from '~/types'

const SOCIAL_LINKS = [
  { label: 'GitHub', value: '@chaosflutter', href: siteMetadata.github },
  {
    label: 'X / Twitter',
    value: '@chaosflutt28952',
    href: siteMetadata.twitter,
  },
  { label: 'Medium', value: '@chaosflutter', href: siteMetadata.medium },
  {
    label: 'Email',
    value: siteMetadata.email,
    href: `mailto:${siteMetadata.email}`,
  },
  { label: 'RSS Feed', value: '/feed.xml', href: '/feed.xml' },
]

export function AuthorLayout(_props: AuthorLayoutProps) {
  const description =
    '始于 2014 年的程序员，热爱前端工具链、编辑器、游戏开发与写作。'

  return (
    <>
      <PageSeo
        title={`About - ${siteMetadata.fullName}`}
        description={description}
      />
      <div className="mx-auto max-w-[68ch]">
        <header className="flex flex-col justify-between gap-6 border-b border-dashed border-bc-ink-dark/25 pb-8 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-pixel text-3xl font-bold tracking-tight text-bc-ink-dark sm:text-4xl">
              about
            </h1>
            <p className="mt-3 text-sm leading-7 text-bc-muted sm:text-[15px]">
              大本营 · Chad Cheng (Zheng Chao)
            </p>
          </div>
          <SectionEmblem sprite="eagle" className="hidden h-14 w-20 sm:block" />
        </header>

        <section className="space-y-5 py-8 text-[16px] leading-[1.9] text-bc-body">
          <p>
            你好，我是{' '}
            <strong className="font-semibold text-bc-ink-dark">
              Chad Cheng（郑超）
            </strong>
            ，一名从 2014 年开始写代码的软件工程师，目前生活和工作在中国。
          </p>
          <p>
            我的主力方向是前端工程，也做 Flutter 客户端以及基于 Go、Node、Python
            的服务端与自动化工具。 最近在持续深入学习 Rust 与 C#，尤其对
            <strong className="font-semibold text-bc-ink-dark">
              前端工具链、编辑器开发（Vim 深度爱好者）以及游戏开发
            </strong>
            保持着长期兴趣——这个博客的灵感也来自陪伴我童年的任天堂《坦克大战》。
          </p>
          <p>
            写技术笔记之外，我也喜欢在走路和骑车时听播客、读人物与方法论，把那些有「余味」的思考整理下来，留给未来的自己。
          </p>
        </section>

        <section
          aria-labelledby="about-signals"
          className="border-t border-dashed border-bc-ink-dark/25 pt-8"
        >
          <div className="mb-4 flex items-center gap-2.5">
            <span
              className="inline-block h-2.5 w-2.5 bg-bc-brick"
              aria-hidden="true"
            />
            <h2
              id="about-signals"
              className="font-pixel text-xs tracking-wider text-bc-brick"
            >
              SIGNALS
            </h2>
          </div>

          <ul className="divide-y divide-bc-ink-dark/10">
            {SOCIAL_LINKS.map((item) => {
              const isExternal = item.href.startsWith('http')
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="group flex items-center justify-between px-2 py-3.5 transition-colors duration-150 hover:bg-bc-gold/20"
                  >
                    <span className="font-pixel text-xs text-bc-ink-dark group-hover:text-bc-brick">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-bc-muted group-hover:text-bc-ink-dark">
                      {item.value}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </section>
      </div>
    </>
  )
}

export default AuthorLayout
