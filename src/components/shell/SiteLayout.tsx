import { Outlet } from 'react-router-dom'
import { SkipLink } from './SkipLink'
import { Header } from './Header'
import { Footer } from './Footer'
import { SiteBackdrop } from './SiteBackdrop'

export function SiteLayout() {
  return (
    <>
      <SiteBackdrop />
      <SkipLink />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
