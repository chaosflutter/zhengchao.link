import { BattleCityStage } from '~/components/battle-city/BattleCityStage'
import { PageSeo } from '~/components/SEO'
import { siteMetadata } from '~/data/siteMetadata'

export default function Home() {
  return (
    <>
      <PageSeo
        title={siteMetadata.title}
        description={siteMetadata.description}
      />
      <BattleCityStage />
    </>
  )
}
