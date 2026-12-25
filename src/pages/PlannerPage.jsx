import {
  DndContext,
  DragOverlay,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { lazy, Suspense, useEffect, useState } from 'react'
import { LuClock } from 'react-icons/lu'
import { useLocation } from 'react-router-dom'
import { HeroPromoBanner } from '@/components/planner/HeroPromoBanner'
import { BelowHeroSkeleton } from '@/components/planner/PageSkeleton'
import { QuickAssignModal } from '@/components/planner/QuickAssignModal'
import { WeeklyPlannerGrid } from '@/components/planner/WeeklyPlannerGrid'
import { RecipeListPanel } from '@/components/recipes/RecipeListPanel'
import { ShoppingListPanel } from '@/components/shopping/ShoppingListPanel'
import { scrollToSection } from '@/hooks/useLenisScroll'
import { usePlannerContext } from '@/hooks/usePlannerContext'
import { getRecipeImageSrcSet } from '@/lib/utils'
import { formatCookingTime } from '@/utils/recipeFilterUtils'

// Lazy-load the Add Recipe form modal so Zod + React Hook Form only load when needed
const AddRecipeModal = lazy(() => import('@/components/recipes/AddRecipeModal'))

/**
 * Main one-page Weekly Meal Planner & Shopping List workspace.
 * Stacked full-width rows: Recipes (Row 1) -> Weekly Meal Plan (Row 2) -> Shopping List (Row 3).
 */
export default function PlannerPage() {
  const { isLoading, isAddRecipeOpen, handleAssignMeal, handleMoveMeal } =
    usePlannerContext()
  const location = useLocation()
  const [activeDragRecipe, setActiveDragRecipe] = useState(null)

  useEffect(() => {
    if (isLoading || !location.hash) return
    const sectionId = location.hash.slice(1)
    const timer = window.setTimeout(() => scrollToSection(sectionId), 60)
    return () => window.clearTimeout(timer)
  }, [isLoading, location.hash])

  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: { distance: 6 },
    }),
    useSensor(TouchSensor, {
      // Draggable handles already enforce touch-action: none, so distance activates cleanly on mobile
      activationConstraint: { distance: 6 },
    })
  )

  const handleDragStart = (event) => {
    const recipe = event.active.data.current?.recipe
    if (recipe) {
      setActiveDragRecipe(recipe)
    }
  }

  const handleDragEnd = (event) => {
    setActiveDragRecipe(null)
    const { active, over } = event
    if (!over) return

    const activeData = active.data.current
    const overData = over.data.current
    if (!activeData || !overData?.day || !overData?.slot) return

    if (activeData.type === 'recipe' && activeData.recipeId) {
      handleAssignMeal(overData.day, overData.slot, activeData.recipeId)
    } else if (
      activeData.type === 'slot' &&
      activeData.fromDay &&
      activeData.fromSlot
    ) {
      handleMoveMeal(
        activeData.fromDay,
        activeData.fromSlot,
        overData.day,
        overData.slot
      )
    }
  }

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveDragRecipe(null)}
    >
      <div className="space-y-8 sm:space-y-10">
        {/* Hero Promo Banner rendered immediately for fast LCP discovery */}
        <HeroPromoBanner />

        {isLoading ? (
          <BelowHeroSkeleton />
        ) : (
          <>
            {/* Row 1: Full-width Recipe Catalog */}
            <section id="section-recipes" aria-label="Recipe catalog" className="scroll-mt-20">
              <RecipeListPanel />
            </section>

            {/* Row 2: Full-width 7-Day Weekly Meal Plan */}
            <section id="section-planner" aria-label="Weekly meal plan" className="scroll-mt-20">
              <WeeklyPlannerGrid />
            </section>

            {/* Row 3: Full-width Auto-Generated Shopping List */}
            <section id="section-shopping" aria-label="Shopping list" className="scroll-mt-20">
              <ShoppingListPanel />
            </section>

            <QuickAssignModal />
          </>
        )}

        {isAddRecipeOpen ? (
          <Suspense fallback={null}>
            <AddRecipeModal />
          </Suspense>
        ) : null}
      </div>

      <DragOverlay dropAnimation={null}>
        {activeDragRecipe ? (
          <div className="flex w-64 items-center gap-3 rounded-2xl border border-emerald-600 bg-white p-3 text-stone-900 shadow-xl ring-2 ring-emerald-600/25">
            {activeDragRecipe.image ? (
              <img
                src={activeDragRecipe.image}
                srcSet={getRecipeImageSrcSet(activeDragRecipe.image)}
                sizes="48px"
                width={48}
                height={48}
                alt=""
                className="h-12 w-12 shrink-0 object-contain"
              />
            ) : null}
            <div className="min-w-0">
              <p className="line-clamp-2 text-xs font-semibold text-stone-900">
                {activeDragRecipe.title}
              </p>
              <p className="caption mt-0.5 inline-flex items-center gap-1 text-stone-500">
                <LuClock className="h-3 w-3" aria-hidden="true" />
                {formatCookingTime(activeDragRecipe.cookingTimeMinutes)}
              </p>
            </div>
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}
