import { useDraggable } from '@dnd-kit/core'
import { useState } from 'react'
import { FiCalendar, FiCheck, FiInfo, FiPlus } from 'react-icons/fi'
import {
  LuLeaf,
  LuMilkOff,
  LuSprout,
  LuUtensils,
  LuWheatOff,
} from 'react-icons/lu'
import { MdDragIndicator } from 'react-icons/md'
import { RecipeCardDetailsOverlay } from '@/components/recipes/RecipeCardDetailsOverlay'
import { Button } from '@/components/ui/button'
import { TYPOGRAPHY } from '@/constants/typography'
import { usePlannerContext } from '@/hooks/usePlannerContext'
import { cn, getRecipeImageSrcSet } from '@/lib/utils'
import { formatCookingTime } from '@/utils/recipeFilterUtils'

const DIET_ICON_MAP = {
  vegan: { Icon: LuSprout, color: 'text-emerald-700', label: 'Vegan' },
  vegetarian: { Icon: LuLeaf, color: 'text-lime-700', label: 'Vegetarian' },
  'gluten-free': { Icon: LuWheatOff, color: 'text-cyan-700', label: 'Gluten-free' },
  'dairy-free': { Icon: LuMilkOff, color: 'text-sky-700', label: 'Dairy-free' },
}

/**
 * Compact light-themed recipe card matching index.css palette,
 * with overhanging circular cutout dish image, Select & Plan on bottom-left,
 * and upward-expanding info trigger on bottom-right.
 */
export function RecipeCard({ recipe, isAboveFold = false }) {
  const { selectedRecipe, setSelectedRecipe, setAssignModalState } =
    usePlannerContext()
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)

  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `recipe-${recipe.id}`,
    data: { type: 'recipe', recipeId: recipe.id, recipe },
  })

  const isSelected = selectedRecipe?.id === recipe.id
  const diets = Array.isArray(recipe.diet) ? recipe.diet : []
  const displayIcons = diets
    .map((d) => DIET_ICON_MAP[d])
    .filter(Boolean)
    .slice(0, 3)

  const handleToggleSelect = () => {
    setSelectedRecipe(isSelected ? null : { id: recipe.id, title: recipe.title })
  }

  return (
    <div className="pt-9">
      <article
        ref={setNodeRef}
        className={cn(
          'group relative flex flex-col justify-between rounded-2xl border bg-white px-3 pt-16 pb-3.5 text-stone-900 shadow-xs transition-all duration-200 sm:px-4',
          isDragging ? 'opacity-45 ring-2 ring-[#4A6E6D]/40' : '',
          isSelected
            ? 'border-[#4A6E6D] bg-[#EBF1F1]/45 ring-2 ring-[#4A6E6D]/25'
            : 'border-[#E6E4DD] hover:border-[#CFCBC2] hover:shadow-md'
        )}
      >
        {/* Overhanging circular cutout dish image (draggable handle) */}
        <button
          type="button"
          {...listeners}
          {...attributes}
          aria-label={`Drag ${recipe.title} to weekly meal plan`}
          className="absolute -top-9 left-4 z-10 flex h-24 w-24 cursor-grab touch-none items-center justify-center rounded-full bg-transparent p-0 transition-transform duration-200 group-hover:scale-[1.03] active:cursor-grabbing"
        >
          {recipe.image ? (
            <img
              src={recipe.image}
              srcSet={getRecipeImageSrcSet(recipe.image)}
              sizes="96px"
              width={96}
              height={96}
              alt={recipe.title}
              loading={isAboveFold ? 'eager' : 'lazy'}
              decoding="async"
              className="h-full w-full rounded-full object-contain drop-shadow-[0_8px_12px_rgba(28,25,23,0.18)]"
            />
          ) : (
            <span className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-stone-200 bg-stone-100 text-stone-600 shadow-sm">
              <LuUtensils className="h-8 w-8" aria-hidden="true" />
            </span>
          )}
        </button>

        {/* Top-right vertical dietary icon column */}
        <div className="absolute top-3 right-3.5 flex flex-col items-center gap-1.5">
          <button
            type="button"
            {...listeners}
            {...attributes}
            aria-label={`Drag ${recipe.title} to weekly meal plan`}
            title="Drag dish onto a meal slot"
            className="flex h-7 w-7 cursor-grab touch-none items-center justify-center rounded bg-[#232523]/85 text-white shadow-2xs backdrop-blur-xs transition-colors hover:bg-[#4A6E6D] active:cursor-grabbing sm:h-5 sm:w-5"
          >
            <MdDragIndicator className="h-4.5 w-4.5 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          </button>
          {displayIcons.length > 0 ? (
            displayIcons.map(({ Icon, color, label }) => (
              <span key={label} title={label} className={cn("hidden md:block", (color))}>
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            ))
          ) : (
            <span title="Meal recipe" className="text-amber-600">
              <LuUtensils className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          )}
        </div>

        {/* Title & metadata */}
        <div className="space-y-1">
          <h3 className={cn(TYPOGRAPHY.cardTitle, 'line-clamp-2 min-h-[2.4rem] sm:min-h-[2.6rem] xl:w-[95%]')}>
            {recipe.title}
          </h3>
          <p className={cn(TYPOGRAPHY.caption, 'truncate text-stone-500')}>
            {formatCookingTime(recipe.cookingTimeMinutes)}
            {recipe.difficulty ? ` • ${recipe.difficulty}` : ''}
            {recipe.servings ? ` • ${recipe.servings} serv` : ''}
          </p>
        </div>

        {/* Bottom row: Select & Plan at bottom-left, Info icon at bottom-right */}
        <div className="mt-3 flex items-center justify-between gap-3 border-t border-stone-100 pt-2.5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 flex-1">
            <Button
              size="sm"
              variant={isSelected ? 'default' : 'outline'}
              onClick={handleToggleSelect}
              aria-pressed={isSelected}
              className={cn(
                'h-8 px-2.5 text-xs',
                isSelected ? 'bg-[#4A6E6D] text-white hover:bg-[#3B5958]' : ''
              )}
            >
              {isSelected ? <FiCheck aria-hidden="true" /> : <FiPlus aria-hidden="true" />}
              <span>{isSelected ? 'Selected' : 'Select'}</span>
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setAssignModalState({ mode: 'assign', recipe })}
              aria-label={`Plan ${recipe.title} in weekly calendar`}
              className="h-8 px-2.5 text-xs"
            >
              <FiCalendar aria-hidden="true" />
              <span>Plan</span>
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setIsDetailsOpen(true)}
            aria-expanded={isDetailsOpen}
            aria-label={`View details for ${recipe.title}`}
            title="View ingredients & details"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-stone-200 bg-stone-50 text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-900"
          >
            <FiInfo className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Upward-expanding details overlay */}
        <RecipeCardDetailsOverlay
          recipe={recipe}
          isOpen={isDetailsOpen}
          onClose={() => setIsDetailsOpen(false)}
        />
      </article>
    </div>
  )
}
