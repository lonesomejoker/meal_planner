import {
  COOKING_TIME_FILTERS,
  DIET_OPTIONS,
  MEAL_SLOTS,
} from '@/constants/mealPlanConstants'

const DIFFICULTY_RANK = {
  easy: 1,
  medium: 2,
  hard: 3,
}

/**
 * Formats cooking time safely, handling missing/null or 0-minute no-cook recipes.
 */
export function formatCookingTime(minutes) {
  if (minutes === null || minutes === undefined) {
    return 'Time N/A'
  }
  if (minutes === 0) {
    return 'No cook'
  }
  if (minutes >= 60) {
    const hrs = Math.floor(minutes / 60)
    const mins = minutes % 60
    return mins > 0 ? `${hrs}h ${mins}m` : `${hrs}h`
  }
  return `${minutes} min`
}

/**
 * Checks if a recipe's cooking time falls within a given time bucket.
 */
export function matchesTimeBucket(minutes, bucket) {
  if (bucket === 'all') return true
  if (minutes === null || minutes === undefined) return false
  if (bucket === 'quick') return minutes <= 15
  if (bucket === 'medium') return minutes <= 30
  if (bucket === 'long') return minutes < 60
  if (bucket === 'slow') return minutes >= 60
  return true
}

/**
 * Filters and sorts recipes by search query, selected diet checkboxes,
 * cooking time bucket, meal types, and sort key.
 */
export function filterAndSortRecipes(
  recipes,
  {
    searchQuery = '',
    diets = [],
    timeFilter = 'all',
    mealTypes = [],
    sortBy = 'name-asc',
  }
) {
  const query = searchQuery.trim().toLowerCase()

  const filtered = recipes.filter((recipe) => {
    if (query && !recipe.title.toLowerCase().includes(query)) {
      return false
    }

    if (diets.length > 0) {
      const recipeDiets = Array.isArray(recipe.diet) ? recipe.diet : []
      const hasAllDiets = diets.every((tag) => recipeDiets.includes(tag))
      if (!hasAllDiets) return false
    }

    if (!matchesTimeBucket(recipe.cookingTimeMinutes, timeFilter)) {
      return false
    }

    if (mealTypes.length > 0) {
      const recipeMeals = Array.isArray(recipe.mealTypes) ? recipe.mealTypes : []
      const hasAnyMeal = mealTypes.some((m) => recipeMeals.includes(m))
      if (!hasAnyMeal) return false
    }

    return true
  })

  return [...filtered].sort((a, b) => {
    switch (sortBy) {
      case 'name-desc':
        return b.title.localeCompare(a.title)
      case 'time-asc': {
        const ta = a.cookingTimeMinutes ?? Number.MAX_SAFE_INTEGER
        const tb = b.cookingTimeMinutes ?? Number.MAX_SAFE_INTEGER
        return ta - tb || a.title.localeCompare(b.title)
      }
      case 'time-desc': {
        const ta = a.cookingTimeMinutes ?? -1
        const tb = b.cookingTimeMinutes ?? -1
        return tb - ta || a.title.localeCompare(b.title)
      }
      case 'difficulty': {
        const da = DIFFICULTY_RANK[a.difficulty] ?? 99
        const db = DIFFICULTY_RANK[b.difficulty] ?? 99
        return da - db || a.title.localeCompare(b.title)
      }
      case 'name-asc':
      default:
        return a.title.localeCompare(b.title)
    }
  })
}

/**
 * Builds removable filter chip descriptors for active recipe filters.
 */
export function buildActiveFilterChips({
  searchQuery,
  selectedDiets,
  timeFilter,
  selectedMealTypes,
  onClearSearch,
  onRemoveDiet,
  onClearTime,
  onRemoveMealType,
}) {
  const chips = []
  if (searchQuery.trim()) {
    chips.push({
      key: 'search',
      label: `Search: "${searchQuery.trim()}"`,
      onRemove: onClearSearch,
    })
  }
  selectedDiets.forEach((diet) => {
    const label = DIET_OPTIONS.find((d) => d.value === diet)?.label ?? diet
    chips.push({
      key: `diet-${diet}`,
      label: `Diet: ${label}`,
      onRemove: () => onRemoveDiet(diet),
    })
  })
  if (timeFilter !== 'all') {
    const label =
      COOKING_TIME_FILTERS.find((t) => t.value === timeFilter)?.label ?? timeFilter
    chips.push({
      key: 'time',
      label: `Time: ${label}`,
      onRemove: onClearTime,
    })
  }
  selectedMealTypes.forEach((meal) => {
    const label = MEAL_SLOTS.find((m) => m.key === meal)?.label ?? meal
    chips.push({
      key: `meal-${meal}`,
      label: `Meal: ${label}`,
      onRemove: () => onRemoveMealType(meal),
    })
  })
  return chips
}
