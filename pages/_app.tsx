import 'css/tailwind.css'
import 'css/twemoji.css'

import { ThemeProvider } from 'next-themes'
import Head from 'next/head'
import { useRouter } from 'next/router'
import { Analytics } from '~/components/analytics'
import { ManualSheetLayout } from '~/components/battle-city/ManualSheetLayout'

export default function App({ Component, pageProps }) {
  const router = useRouter()
  const isHomeStage = router.pathname === '/'

  return (
    <ThemeProvider attribute="class" forcedTheme="light">
      <Head>
        <meta content="width=device-width, initial-scale=1" name="viewport" />
      </Head>
      <Analytics />
      {isHomeStage ? (
        <Component {...pageProps} />
      ) : (
        <ManualSheetLayout>
          <Component {...pageProps} />
        </ManualSheetLayout>
      )}
    </ThemeProvider>
  )
}
