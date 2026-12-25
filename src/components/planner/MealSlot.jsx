import { useDraggable, useDroppable } from '@dnd-kit/core'
import { FiMove, FiX } from 'react-icons/fi'
import { LiaPlusSolid } from 'react-icons/lia'
import { LuUtensils } from 'react-icons/lu'
import { MdDragIndicator } from 'react-icons/md'
import { scrollToSection } from '@/hooks/useLenisScroll'
import { usePlannerContext } from '@/hooks/usePlannerContext'
import { cn, getRecipeImageSrcSet } from '@/lib/utils'

/**
 * Single (day, mealSlot) cell styled after the clean matrix calendar design.
 * Supports @dnd-kit drag-and-drop, tap-to-place, and Move/Remove actions.
 */
export function MealSlot({ day, dayLabel, slot, slotLabel }) {
  const {
    weeklyPlan,
    recipeMap,
    selectedRecipe,
    setAssignModalState,
    handleAssignMeal,
    handleRemoveMeal,
  } = usePlannerContext()

  const recipeId = weeklyPlan[day]?.[slot] ?? null
  const recipe = recipeId ? recipeMap.get(recipeId) : null

  const { setNodeRef: setDropRef, isOver } = useDroppable({
    id: `slot-${day}-${slot}`,
    data: { day, slot },
  })

  const {
    attributes,
    listeners,
    setNodeRef: setDragRef,
    isDragging,
  } = useDraggable({
    id: `meal-${day}-${slot}`,
    disabled: !recipe,
    data: recipe
      ? { type: 'slot', fromDay: day, fromSlot: slot, recipeId: recipe.id, recipe }
      : undefined,
  })

  const handleTapPlace = () => {
    if (selectedRecipe) {
      handleAssignMeal(day, slot, selectedRecipe.id)
    } else {
      document.getElementById('recipe-search')?.focus({ preventScroll: true })
      scrollToSection('section-recipes')
    }
  }

  return (
    <div
      ref={setDropRef}
      className={cn(
        'group flex min-h-[108px] xl:min-h-[100px] flex-col rounded-xl transition-all',
        isOver
          ? 'empty-slot-dashed-active bg-sky-100/70 p-3 ring-2 ring-sky-400/40'
          : recipe
            ? cn(
                'flex-row items-stretch justify-between gap-1 border border-[#E6E4DD] bg-white p-2 hover:border-[#CFCBC2]',
                isDragging ? 'opacity-45 ring-2 ring-[#4A6E6D]/30' : ''
              )
            : selectedRecipe
              ? 'empty-slot-dashed-active bg-sky-50/90 hover:bg-sky-100/70'
              : 'empty-slot-dashed bg-sky-50/40 hover:bg-sky-50/80'
      )}
    >
      {recipe ? (
        <>
          {/* Left column: recipe title and Serves count */}
          <div className="flex min-w-0 flex-1 flex-col justify-between p-0.5">
            <p
              {...listeners}
              {...attributes}
              aria-label={`Drag ${recipe.title} to another slot`}
              title="Drag to move to another slot"
              className="line-clamp-3 cursor-grab touch-none text-xs leading-[130%] tracking-[0px] md:tracking-[-0.4px] font-semibold text-[#232523] active:cursor-grabbing"
            >
              {recipe.title}
            </p>

            <div className="mt-2">
              {selectedRecipe ? (
                <button
                  type="button"
                  onClick={handleTapPlace}
                  className="caption w-full cursor-pointer rounded-md border border-[#4A6E6D]/40 bg-[#F4F3EF] py-1 text-center font-semibold text-[#4A6E6D] transition-colors hover:bg-[#4A6E6D] hover:text-white"
                >
                  Replace
                </button>
              ) : (
                <p className="caption text-[#8A8880]">
                  Serves{' '}
                  <span className="font-semibold text-[#2D2F2D]">
                    {recipe.servings ?? '—'}
                  </span>
                </p>
              )}
            </div>
          </div>

          {/* Right column: recipe background image with top switch/delete & bottom-right drag icon */}
          <div className="relative flex w-[30%] shrink-0 flex-col justify-between rounded-lg bg-[#F4F3EF]">
            {recipe.image ? (
              <img
                src={recipe.image}
                srcSet={getRecipeImageSrcSet(recipe.image)}
                sizes="64px"
                width={64}
                height={64}
                alt={recipe.title}
                loading="lazy"
                decoding="async"
                className="pointer-events-none absolute inset-0 m-auto h-full w-full object-contain p-1"
              />
            ) : (
              <LuUtensils
                className="pointer-events-none absolute inset-0 m-auto h-5 w-5 text-[#8A8880]"
                aria-hidden="true"
              />
            )}

            {/* Top switch & delete buttons */}
            <div className="relative z-10 flex items-center justify-between gap-0.5">
              <button
                type="button"
                onClick={() =>
                  setAssignModalState({
                    mode: 'move',
                    fromDay: day,
                    fromSlot: slot,
                    recipe,
                  })
                }
                aria-label={`Move ${recipe.title} from ${dayLabel} ${slotLabel}`}
                title="Move to another slot"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded bg-white/90 text-[#6B6A64] shadow-2xs backdrop-blur-xs transition-colors hover:bg-white hover:text-[#232523] lg:h-5 lg:w-5"
              >
                <FiMove className="h-4 w-4 lg:h-3 lg:w-3" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleRemoveMeal(day, slot)}
                aria-label={`Remove ${recipe.title} from ${dayLabel} ${slotLabel}`}
                title="Remove meal"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded bg-white/90 text-[#6B6A64] shadow-2xs backdrop-blur-xs transition-colors hover:bg-red-50 hover:text-red-600 lg:h-5 lg:w-5"
              >
                <FiX className="h-4 w-4 lg:h-3 lg:w-3" aria-hidden="true" />
              </button>
            </div>

            {/* Bottom-right drag handle */}
            <div className="relative z-10 flex justify-end">
              <button
                type="button"
                ref={setDragRef}
                {...listeners}
                {...attributes}
                aria-label={`Drag ${recipe.title} to another slot`}
                title="Drag to move to another slot"
                className="flex h-7 w-7 cursor-grab touch-none items-center justify-center rounded bg-[#232523]/85 text-white shadow-2xs backdrop-blur-xs transition-colors hover:bg-[#4A6E6D] active:cursor-grabbing lg:h-5 lg:w-5"
              >
                <MdDragIndicator className="h-4 w-4 lg:h-3.5 lg:w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </>
      ) : (
        <button
          type="button"
          onClick={handleTapPlace}
          className="flex flex-1 w-full cursor-pointer flex-col items-center justify-center gap-1 rounded-xl p-3 text-center"
          aria-label={
            selectedRecipe
              ? `Place ${selectedRecipe.title} in ${dayLabel} ${slotLabel}`
              : `Add recipe to ${dayLabel} ${slotLabel}`
          }
        >
          <span
            className={cn(
              'flex  items-center justify-center  transition-colors',
              selectedRecipe
                ? ' text-sky-600'
                : ' text-sky-500  group-hover:text-sky-600'
            )}
          >
            <LiaPlusSolid className="h-6 w-6 " aria-hidden="true" />
          </span>
          {selectedRecipe ? (
            <span className="caption font-semibold text-sky-700">
              Place here
            </span>
          ) : null}
        </button>
      )}
    </div>
  )
}
