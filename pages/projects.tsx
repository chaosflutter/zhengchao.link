import { PageSeo } from 'components/SEO'
import { SectionEmblem } from '~/components/battle-city/PixelSprites'
import { projectsData } from '~/data/projectsData'
import { siteMetadata } from '~/data/siteMetadata'

export default function Projects() {
  const description = '独立开发项目、前端工具链与正在打磨的实验作品。'

  return (
    <>
      <PageSeo
        title={`Projects - ${siteMetadata.author}`}
        description={description}
      />

      <div>
        <header className="flex flex-col justify-between gap-6 border-b border-dashed border-bc-ink-dark/25 pb-8 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-pixel text-3xl font-bold tracking-tight text-bc-ink-dark sm:text-4xl">
              projects
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-7 text-bc-muted sm:text-[15px]">
              {description}
            </p>
          </div>
          <SectionEmblem sprite="star" className="hidden h-14 w-20 sm:block" />
        </header>

        {projectsData.length === 0 ? (
          <div className="my-12 border border-dashed border-bc-ink-dark/25 bg-bc-paper-deep/60 px-6 py-14 text-center">
            <div className="mb-4 flex justify-center">
              <SectionEmblem sprite="star" className="h-10 w-16 opacity-85" />
            </div>
            <p className="font-pixel text-xs tracking-wider text-bc-ink-dark">
              BUILDING IN PROGRESS
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-bc-muted">
              这里暂时还没有上架作品。新的独立项目与开源实验整理好后会第一时间放到这里，也可以先去
              GitHub 看看最近的提交。
            </p>
            <a
              href={siteMetadata.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex"
            >
              <span className="bc-pixel-chamfer-sm bg-bc-ink-dark px-4 py-2 font-pixel text-[11px] text-bc-gold transition-colors hover:bg-bc-brick hover:text-bc-ink-light">
                VIEW GITHUB ↗
              </span>
            </a>
          </div>
        ) : (
          <ul className="mt-6 divide-y divide-bc-ink-dark/12">
            {projectsData.map((project) => {
              const targetHref =
                project.url ||
                (project.repo?.startsWith('http')
                  ? project.repo
                  : project.repo
                  ? `https://github.com/${siteMetadata.socialAccounts.github}/${project.repo}`
                  : undefined)
              return (
                <li key={project.title} className="py-6">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-baseline">
                    <h2 className="font-editorial text-xl font-semibold text-bc-ink-dark">
                      {targetHref ? (
                        <a
                          href={targetHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition-colors hover:text-bc-brick"
                        >
                          {project.title}
                        </a>
                      ) : (
                        project.title
                      )}
                    </h2>
                    {project.builtWith.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {project.builtWith.map((tech) => (
                          <span
                            key={tech}
                            className="border border-bc-ink-dark/20 px-2 py-0.5 font-mono text-[11px] text-bc-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  {project.description && (
                    <p className="mt-2 max-w-[68ch] text-sm leading-7 text-bc-body">
                      {project.description}
                    </p>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </>
  )
}
