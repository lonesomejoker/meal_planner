import { useMemo, useRef } from 'react'
import { FiCheck, FiSearch } from 'react-icons/fi'
import { LuLoaderCircle } from 'react-icons/lu'
import { Input } from '@/components/ui/input'
import {
  COOKING_TIME_FILTERS,
  DIET_OPTIONS,
  MEAL_SLOTS,
} from '@/constants/mealPlanConstants'
import { TYPOGRAPHY } from '@/constants/typography'
import { cn } from '@/lib/utils'
import { matchesTimeBucket } from '@/utils/recipeFilterUtils'

function FilterCheckboxRow({ id, label, count, checked, onChange }) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-center justify-between gap-2 py-1 select-none"
    >
      <span className="flex items-center gap-2.5">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className={cn(
            'flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#4A6E6D]',
            checked
              ? 'border-[#4A6E6D] bg-[#4A6E6D] text-white'
              : 'border-[#D3D1C9] bg-white text-transparent hover:border-[#4A6E6D]'
          )}
        >
          <FiCheck className="h-3 w-3 stroke-[3]" />
        </span>
        <span className="text-xs font-medium text-[#2D2F2D]">{label}</span>
      </span>

      {typeof count === 'number' ? (
        <span className="caption text-[#8A8880]">({count})</span>
      ) : null}
    </label>
  )
}

function FilterSection({ title, children }) {
  return (
    <div className="border-b border-[#E6E4DD] py-3.5 first:pt-0 last:border-b-0 last:pb-0">
      <h6 className={cn(TYPOGRAPHY.eyebrow, 'text-[#2D2F2D]')}>
        {title}
      </h6>
      <div className="mt-2.5 space-y-1.5">{children}</div>
    </div>
  )
}

/**
 * Left-hand Filter sidebar with pinned "Filter" heading and an internal
 * scrollable container for always-open search and checkbox filter groups.
 */
export function RecipeFilters({
  recipes,
  searchQuery,
  onSearchChange,
  selectedDiets,
  onToggleDiet,
  timeFilter,
  onTimeFilterChange,
  selectedMealTypes,
  onToggleMealType,
  isFiltering = false,
  onSearchSubmit,
}) {
  const searchInputRef = useRef(null)

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    searchInputRef.current?.blur()
    onSearchSubmit?.()
  }
  const dietCounts = useMemo(() => {
    const counts = {}
    DIET_OPTIONS.filter((d) => d.value !== 'all').forEach((d) => {
      counts[d.value] = recipes.filter((r) =>
        Array.isArray(r.diet) ? r.diet.includes(d.value) : false
      ).length
    })
    return counts
  }, [recipes])

  const timeCounts = useMemo(() => {
    const counts = {}
    COOKING_TIME_FILTERS.forEach((t) => {
      counts[t.value] = recipes.filter((r) =>
        matchesTimeBucket(r.cookingTimeMinutes, t.value)
      ).length
    })
    return counts
  }, [recipes])

  const mealTypeCounts = useMemo(() => {
    const counts = {}
    MEAL_SLOTS.forEach((slot) => {
      counts[slot.key] = recipes.filter((r) =>
        Array.isArray(r.mealTypes) ? r.mealTypes.includes(slot.key) : false
      ).length
    })
    return counts
  }, [recipes])

  return (
    <search className="flex flex-col bg-transparent p-0 lg:max-h-[calc(100dvh-6.5rem)] lg:rounded-2xl lg:border lg:border-[#E6E4DD] lg:bg-[#F9F8F5] lg:py-5 lg:pr-1.5 lg:pl-5">
      <div className="mb-4 flex shrink-0 items-center justify-between lg:pr-3.5">
        <h2 className={TYPOGRAPHY.panelTitle}>Filter</h2>
        {isFiltering ? (
          <LuLoaderCircle
            className="h-4 w-4 animate-spin text-[#4A6E6D]"
            aria-label="Updating recipe filters"
          />
        ) : null}
      </div>

      <div
        data-lenis-prevent
        className="min-h-0 flex-1 overflow-y-auto lg:pr-3"
      >
        <FilterSection title="Recipe name">
          <form onSubmit={handleSearchSubmit} className="relative mb-1">
            <label htmlFor="recipe-search" className="visually-hidden">
              Search recipes by name
            </label>
            <Input
              ref={searchInputRef}
              id="recipe-search"
              type="search"
              enterKeyHint="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Name of recipe..."
              className="h-9 rounded-lg border-[#E0DED6] bg-white pr-9 text-xs text-[#2D2F2D] placeholder:text-[#9A9890] [&::-webkit-search-cancel-button]:hidden"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
            />
            <button
              type="submit"
              aria-label="Search recipes"
              title="Search recipes"
              className="absolute top-1/2 right-1.5 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-[#6B6A64] transition-colors hover:bg-[#F4F3EF] hover:text-[#232523]"
            >
              {isFiltering ? (
                <LuLoaderCircle
                  className="h-3.5 w-3.5 animate-spin text-[#4A6E6D]"
                  aria-hidden="true"
                />
              ) : (
                <FiSearch className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </form>
        </FilterSection>

        <FilterSection title="Diet">
          {DIET_OPTIONS.filter((d) => d.value !== 'all').map((opt) => (
            <FilterCheckboxRow
              key={opt.value}
              id={`filter-diet-${opt.value}`}
              label={opt.label}
              count={dietCounts[opt.value]}
              checked={selectedDiets.includes(opt.value)}
              onChange={() => onToggleDiet(opt.value)}
            />
          ))}
        </FilterSection>

        <FilterSection title="Cooking time">
          {COOKING_TIME_FILTERS.map((opt) => (
            <FilterCheckboxRow
              key={opt.value}
              id={`filter-time-${opt.value}`}
              label={opt.value === 'all' ? 'No matter' : opt.label}
              count={opt.value === 'all' ? undefined : timeCounts[opt.value]}
              checked={timeFilter === opt.value}
              onChange={() => onTimeFilterChange(opt.value)}
            />
          ))}
        </FilterSection>

        <FilterSection title="Meal type">
          {MEAL_SLOTS.map((slot) => (
            <FilterCheckboxRow
              key={slot.key}
              id={`filter-meal-${slot.key}`}
              label={slot.label}
              count={mealTypeCounts[slot.key]}
              checked={selectedMealTypes.includes(slot.key)}
              onChange={() => onToggleMealType(slot.key)}
            />
          ))}
        </FilterSection>
      </div>
    </search>
  )
}
