import { TwitterShareButton } from 'react-share'
import { siteMetadata } from '~/data/siteMetadata'
import type { SocialButtonsProps } from '~/types'
import { Link } from './Link'

export function SocialButtons({
  postUrl,
  title,
  fileName,
}: SocialButtonsProps) {
  const githubEditUrl = `${siteMetadata.siteRepo}/blob/main/data/posts/${fileName}`

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 pt-3 pb-4 font-mono text-xs text-bc-muted">
      <Link
        href={githubEditUrl}
        className="text-bc-ink-dark underline decoration-bc-ink-dark/30 underline-offset-4 transition-colors hover:text-bc-brick hover:decoration-bc-brick"
      >
        View source on GitHub
      </Link>

      <TwitterShareButton
        url={postUrl}
        title={title}
        via={siteMetadata.socialAccounts.twitter}
        className="inline-flex items-center border border-bc-ink-dark/30 px-2.5 py-1 font-pixel text-[10px] text-bc-ink-dark transition-colors hover:border-bc-ink-dark hover:bg-bc-ink-dark hover:text-bc-gold"
      >
        SHARE ON X
      </TwitterShareButton>
    </div>
  )
}
