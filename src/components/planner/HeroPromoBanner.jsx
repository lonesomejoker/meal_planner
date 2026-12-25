import { FiArrowDown, FiPlus, FiShoppingBag } from 'react-icons/fi'
import { Button } from '@/components/ui/button'
import { TYPOGRAPHY } from '@/constants/typography'
import { scrollToSection } from '@/hooks/useLenisScroll'
import { usePlannerContext } from '@/hooks/usePlannerContext'
import { cn } from '@/lib/utils'

/**
 * Full-width editorial hero promo banner with studio overhead culinary photography,
 * crisp white typography on the left, and clear primary/secondary CTAs.
 */
export function HeroPromoBanner() {
  const { openAddRecipeModal, recipes, isLoading, weeklyPlan } = usePlannerContext()

  const plannedCount = Object.values(weeklyPlan).reduce(
    (sum, daySlots) => sum + Object.values(daySlots).filter(Boolean).length,
    0
  )

  const handleStartPlanning = () => {
    scrollToSection('section-planner')
  }

  return (
    <section
      aria-label="Weekly Meal Planner introduction"
      className="relative overflow-hidden rounded-3xl border border-[#E6E4DD] bg-[#161B1A] shadow-md"
    >
      {/* Responsive WebP background photography with desktop-only Lenis scroll-scrub parallax */}
      <picture className="contents">
        <source
          media="(max-width: 639px)"
          srcSet="/images/hero-banner-mobile-480.webp 480w, /images/hero-banner-mobile.webp 800w"
          sizes="calc(100vw - 2rem)"
        />
        <img
          src="/images/hero-banner.webp"
          srcSet="/images/hero-banner-960.webp 960w, /images/hero-banner.webp 1600w"
          sizes="(max-width: 1600px) calc(100vw - 4rem), 1536px"
          alt=""
          aria-hidden="true"
          width={1600}
          height={520}
          fetchPriority="high"
          decoding="async"
          className="hero-parallax-img absolute inset-0 h-full w-full object-cover object-right"
        />
      </picture>

      {/* Directional contrast gradient scrim keeping left white text crisp and right dishes vibrant */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#131918]/95 via-[#182120]/82 to-transparent"
      />

      <div className="hero-scrub-content relative z-10 px-4 py-5 sm:px-8 sm:py-6 lg:px-10 lg:py-7">
        <div className="max-w-xl space-y-2.5">
          <h6 className={cn(TYPOGRAPHY.eyebrow, 'text-white/95')}>
            Smart Weekly Meal Planning
          </h6>

          <h1 className={cn(TYPOGRAPHY.heroTitle, 'text-white')}>
            Plan Your Week, Shop in Seconds
          </h1>

          <p className={cn(TYPOGRAPHY.heroSubtitle, 'max-w-lg text-white/85')}>
            Drag recipes into your 7-day calendar or select a dish and tap any slot. Your shopping list combines ingredients and converts units automatically.
          </p>

          <div className="flex flex-nowrap items-center gap-2 pt-1 sm:flex-wrap sm:gap-2.5">
            <Button
              size="sm"
              onClick={handleStartPlanning}
              className="h-9 shrink-0 whitespace-nowrap rounded-xl bg-[#4A6E6D] px-2.5 text-[11px] font-semibold text-white shadow-sm hover:bg-[#3B5958] sm:px-5 sm:text-xs"
            >
              <span>Start Planning</span>
              <FiArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>

            <Button
              size="sm"
              variant="outline"
              onClick={openAddRecipeModal}
              className="h-9 shrink-0 whitespace-nowrap rounded-xl border-white/30 bg-white/10 px-2.5 text-[11px] font-semibold text-white backdrop-blur-md hover:bg-white/20 hover:text-white sm:px-4 sm:text-xs"
            >
              <FiPlus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Custom Recipe</span>
            </Button>

            <span className="caption hidden items-center gap-1.5 rounded-full border border-white/15 bg-black/25 px-3 py-1 text-white/90 backdrop-blur-sm sm:inline-flex">
              <FiShoppingBag className="h-3 w-3 text-emerald-300" aria-hidden="true" />
              {isLoading ? 'Loading Recipes…' : `${recipes.length} Recipes`} &bull; {plannedCount}/21 Planned
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
