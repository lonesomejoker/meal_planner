import { useEffect, useRef, useState } from 'react'
import { FiMenu, FiPlus, FiX } from 'react-icons/fi'
import { LuUndo2, LuUtensilsCrossed } from 'react-icons/lu'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { scrollToSection } from '@/hooks/useLenisScroll'
import { usePlannerContext } from '@/hooks/usePlannerContext'
import { cn } from '@/lib/utils'

const NAV_SECTIONS = [
  { id: 'section-recipes', label: 'Recipes', to: '/#section-recipes' },
  { id: 'section-planner', label: 'Meal Plan', to: '/#section-planner' },
  { id: 'section-shopping', label: 'Shopping List', to: '/#section-shopping' },
]

/**
 * Sticky top navigation bar with brand identity, plain text section NavLinks
 * (active text color only, no button/background), Undo, and Add Recipe.
 */
export function Navbar() {
  const { canUndo, undoCount, handleUndo, openAddRecipeModal, weeklyPlan } =
    usePlannerContext()
  const location = useLocation()
  const [activeSection, setActiveSection] = useState('section-recipes')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const headerRef = useRef(null)

  const plannedCount = Object.values(weeklyPlan).reduce(
    (sum, daySlots) => sum + Object.values(daySlots).filter(Boolean).length,
    0
  )

  useEffect(() => {
    const updateActiveFromScroll = () => {
      const scrollTop = window.scrollY
      const atBottom =
        window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 40

      if (atBottom) {
        setActiveSection('section-shopping')
        return
      }

      const offsetTop = scrollTop + 140
      let current = NAV_SECTIONS[0].id

      for (const { id } of NAV_SECTIONS) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= offsetTop) {
          current = id
        }
      }
      setActiveSection(current)
    }

    updateActiveFromScroll()
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateActiveFromScroll)
  }, [location.pathname])

  useEffect(() => {
    if (!isMobileMenuOpen) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false)
    }
    const onPointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setIsMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('pointerdown', onPointerDown)
    }
  }, [isMobileMenuOpen])

  const handleSectionClick = (e, sectionId) => {
    setActiveSection(sectionId)
    setIsMobileMenuOpen(false)
    const el = document.getElementById(sectionId)
    if (el) {
      e.preventDefault()
      scrollToSection(sectionId)
    }
  }

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-30 border-b border-[#E6E4DD] bg-white/85 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-2 px-3 py-3 sm:gap-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2 rounded-lg focus-visible:outline-2 sm:gap-2.5"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#4A6E6D] text-white shadow-xs">
            <LuUtensilsCrossed className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col">
            <p className="font-display text-base font-bold leading-tight tracking-tight text-[#232523]">
              Mise &amp; Plan
            </p>
            <p className="caption hidden sm:block">Weekly Meal Planner</p>
          </span>
        </Link>

        <nav
          aria-label="Primary sections"
          className="hidden items-center gap-6 sm:flex"
        >
          {NAV_SECTIONS.map(({ id, label, to }) => (
            <NavLink
              key={id}
              to={to}
              onClick={(e) => handleSectionClick(e, id)}
              className={({ isActive }) => {
                const isSectionActive = isActive && activeSection === id
                return cn(
                  'py-1 text-xs transition-colors sm:text-sm',
                  isSectionActive
                    ? 'font-semibold text-[#4A6E6D]'
                    : 'font-medium text-[#6B6A64] hover:text-[#232523]'
                )
              }}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <Badge variant="secondary" className="hidden xl:inline-flex">
            {plannedCount} / 21 meals
          </Badge>

          <Button
            variant="outline"
            size="sm"
            onClick={handleUndo}
            disabled={!canUndo}
            title="Undo last meal plan change (Ctrl+Z)"
            aria-label={`Undo last meal plan change${canUndo ? ` (${undoCount} available)` : ''}`}
            className="border-[#E0DED6] bg-[#F9F8F5] px-2 text-[#2D2F2D] sm:px-3"
          >
            <span className="relative inline-flex">
              <LuUndo2 aria-hidden="true" />
              {canUndo ? (
                <span className="absolute -top-3 -right-3 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-[#4A6E6D] px-1 text-[9px] font-bold leading-none text-white md:hidden">
                  {undoCount}
                </span>
              ) : null}
            </span>
            <span className="hidden md:inline">Undo</span>
            {canUndo ? (
              <span className="caption hidden rounded-full bg-[#E6E4DD] px-1.5 text-[#232523] md:inline">
                {undoCount}
              </span>
            ) : null}
          </Button>

          <Button
            size="sm"
            onClick={openAddRecipeModal}
            className="bg-[#4A6E6D] px-2.5 text-white hover:bg-[#3B5958] sm:px-3"
          >
            <FiPlus aria-hidden="true" />
            <span>Add Recipe</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="border-[#E0DED6] bg-[#F9F8F5] px-2 text-[#2D2F2D] sm:hidden"
          >
            {isMobileMenuOpen ? (
              <FiX className="h-4 w-4" aria-hidden="true" />
            ) : (
              <FiMenu className="h-4 w-4" aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>

      {isMobileMenuOpen ? (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full z-40 border-t border-b border-[#E6E4DD] bg-white px-4 py-1 shadow-md backdrop-blur-md sm:hidden"
        >
          <div className="flex flex-col divide-y divide-[#E6E4DD]/60">
            {NAV_SECTIONS.map(({ id, label, to }) => (
              <NavLink
                key={id}
                to={to}
                onClick={(e) => handleSectionClick(e, id)}
                className={({ isActive }) => {
                  const isSectionActive = isActive && activeSection === id
                  return cn(
                    'py-2.5 text-sm transition-colors',
                    isSectionActive
                      ? 'font-semibold text-[#4A6E6D]'
                      : 'font-medium text-[#6B6A64] hover:text-[#232523]'
                  )
                }}
              >
                {label}
              </NavLink>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  )
}
