import { Outlet } from 'react-router-dom'
import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { useLenisScroll } from '@/hooks/useLenisScroll'

/**
 * Root layout shell containing a skip link, Navbar, <Outlet /> main region, and Footer.
 */
export function ClientLayout() {
  useLenisScroll()

  return (
    <div className="flex min-h-dvh flex-col bg-[#F4F3EF] text-stone-900">
      {/* Accessible skip link: hidden until focused via keyboard (Tab) to jump past the navbar */}
      <a
        href="#main-content"
        className="visually-hidden fixed top-2 left-2 z-50 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar />

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-[1600px] flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
      >
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}
