import { useEffect } from 'react'

const STICKY_HEADER_OFFSET = 88
let activeLenis = null
let fallbackRafId = 0

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

/**
 * Smoothly scrolls to a DOM section ID using Lenis when active on desktop,
 * or a requestAnimationFrame ease-in-out fallback on mobile / before Lenis mounts.
 */
export function scrollToSection(sectionId) {
  const el = document.getElementById(sectionId)
  if (!el) return

  const targetY = Math.max(
    0,
    el.getBoundingClientRect().top + window.scrollY - STICKY_HEADER_OFFSET
  )

  if (activeLenis) {
    activeLenis.scrollTo(targetY, {
      duration: 0.55,
      easing: easeInOutCubic,
    })
    return
  }

  if (fallbackRafId) {
    window.cancelAnimationFrame(fallbackRafId)
    fallbackRafId = 0
  }

  const startY = window.scrollY
  const delta = targetY - startY
  if (Math.abs(delta) < 1) return

  const durationMs = 450
  const startTime = performance.now()

  const step = (now) => {
    const progress = Math.min(1, (now - startTime) / durationMs)
    const eased = easeInOutCubic(progress)
    window.scrollTo({ top: startY + delta * eased, behavior: 'instant' })
    if (progress < 1) {
      fallbackRafId = window.requestAnimationFrame(step)
    } else {
      fallbackRafId = 0
    }
  }

  fallbackRafId = window.requestAnimationFrame(step)
}

/**
 * Initializes Lenis smooth scrolling on desktop viewports (>= 768px)
 * and updates CSS scrub custom properties (--lenis-scroll, --lenis-progress).
 */
export function useLenisScroll() {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined

    const desktopQuery = window.matchMedia('(min-width: 768px)')
    let cancelled = false
    let lenisInstance = null
    let unsubscribeScroll = null

    let lastScrubPx = -1

    const updateScrubVars = (scroll) => {
      const clamped = Math.min(480, Math.max(0, Math.round(scroll)))
      if (clamped === lastScrubPx) return
      lastScrubPx = clamped
      document.documentElement.style.setProperty('--lenis-scroll', `${clamped}px`)
    }

    const teardownLenis = () => {
      if (unsubscribeScroll) {
        unsubscribeScroll()
        unsubscribeScroll = null
      }
      if (lenisInstance) {
        lenisInstance.destroy()
        if (activeLenis === lenisInstance) {
          activeLenis = null
        }
        lenisInstance = null
      }
      updateScrubVars(0)
    }

    const initLenis = () => {
      if (!desktopQuery.matches || lenisInstance) return

      import('lenis').then(({ default: Lenis }) => {
        if (cancelled || !desktopQuery.matches || lenisInstance) return

        // Use lerp-only damping (without duration) so wheel/trackpad scrolling stays
        // snappy with subtle inertia instead of feeling sluggish.
        const lenis = new Lenis({
          lerp: 0.16,
          smoothWheel: true,
          wheelMultiplier: 1,
          autoRaf: true,
          respectReducedMotion: false,
        })

        lenisInstance = lenis
        activeLenis = lenis

        updateScrubVars(lenis.scroll)
        unsubscribeScroll = lenis.on('scroll', ({ scroll }) => {
          updateScrubVars(scroll)
        })
      })
    }

    const handleViewportChange = (e) => {
      if (e.matches) {
        initLenis()
      } else {
        teardownLenis()
      }
    }

    if (desktopQuery.matches) {
      initLenis()
    }
    desktopQuery.addEventListener('change', handleViewportChange)

    return () => {
      cancelled = true
      desktopQuery.removeEventListener('change', handleViewportChange)
      teardownLenis()
    }
  }, [])
}
