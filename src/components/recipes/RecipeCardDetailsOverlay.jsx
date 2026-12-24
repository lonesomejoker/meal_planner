import { FiX } from 'react-icons/fi'
import { cn } from '@/lib/utils'

const DIET_PILL_STYLES = {
  vegan: 'bg-emerald-100 text-emerald-800',
  vegetarian: 'bg-lime-100 text-lime-800',
  'gluten-free': 'bg-cyan-100 text-cyan-800',
  'dairy-free': 'bg-sky-100 text-sky-800',
}

/**
 * Upward-expanding frosted light overlay revealing recipe description,
 * ingredients list, dietary pills, and meal types.
 */
export function RecipeCardDetailsOverlay({ recipe, isOpen, onClose }) {
  const diets = Array.isArray(recipe.diet) ? recipe.diet : []
  const mealTypes = Array.isArray(recipe.mealTypes) ? recipe.mealTypes : []
  const ingredientNames = Array.isArray(recipe.ingredients)
    ? recipe.ingredients.map((i) => i.name).join(', ')
    : ''

  return (
    <div
      aria-hidden={!isOpen}
      className={cn(
        'absolute inset-x-0 bottom-0 z-20 flex flex-col justify-between rounded-2xl border border-stone-200 bg-white/95 p-4 backdrop-blur-md transition-all duration-300 ease-out',
        isOpen
          ? 'top-0 opacity-100 translate-y-0 pointer-events-auto'
          : 'top-full opacity-0 translate-y-4 pointer-events-none'
      )}
    >
      <div className="space-y-2 overflow-y-auto pr-1">
        <p className="text-xs font-medium leading-snug text-stone-800">
          {recipe.description || 'No description provided for this recipe.'}
        </p>

        <hr className="border-stone-200" />

        {ingredientNames ? (
          <p className="caption line-clamp-3 leading-relaxed text-stone-500">
            {ingredientNames}
          </p>
        ) : null}

        <div className="flex flex-wrap gap-1 pt-0.5">
          {diets.map((tag) => (
            <span
              key={tag}
              className={cn(
                'caption inline-flex items-center rounded-full px-2 py-0.5 font-semibold capitalize',
                DIET_PILL_STYLES[tag] || 'bg-stone-100 text-stone-800'
              )}
            >
              {tag}
            </span>
          ))}
          {mealTypes.map((mt) => (
            <span
              key={mt}
              className="caption inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 font-semibold capitalize text-amber-800"
            >
              {mt}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-2 flex justify-end pt-1">
        <button
          type="button"
          onClick={onClose}
          tabIndex={isOpen ? 0 : -1}
          aria-label={`Close details for ${recipe.title}`}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-stone-200 bg-stone-100 text-stone-700 transition-colors hover:bg-stone-200 hover:text-stone-900"
        >
          <FiX className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
