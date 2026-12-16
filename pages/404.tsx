import Link from 'next/link'
import { SectionEmblem } from '~/components/battle-city/PixelSprites'
import { PageSeo } from '~/components/SEO'
import { siteMetadata } from '~/data/siteMetadata'

export default function FourZeroFour() {
  return (
    <>
      <PageSeo
        title={`404 - ${siteMetadata.author}`}
        description="Page not found"
      />
      <div className="mx-auto flex max-w-md flex-col items-center py-20 text-center">
        <SectionEmblem sprite="broken" className="mb-6 h-16 w-24" />
        <h1 className="font-pixel text-5xl font-bold text-bc-ink-dark">404</h1>
        <p className="mt-4 text-sm leading-7 text-bc-muted">
          这堵砖墙后面什么也没有，回到主舞台重新瞄准吧。
        </p>
        <Link href="/" className="mt-8 inline-flex">
          <span className="bc-pixel-chamfer-sm bg-bc-ink-dark px-5 py-2.5 font-pixel text-xs text-bc-gold transition-colors hover:bg-bc-brick hover:text-bc-ink-light">
            ← BACK TO STAGE
          </span>
        </Link>
      </div>
    </>
  )
}
