import { INGREDIENT_CATEGORIES } from '@/constants/mealPlanConstants'

/**
 * Normalizes ingredient names for case-insensitive matching across recipes.
 */
export function normalizeIngredientName(name) {
  return (name || '').trim().toLowerCase().replace(/\s+/g, ' ')
}

/**
 * Maps weight (g/kg) and volume (ml/l) units to a canonical base unit so
 * identical ingredients with different metric scales can be summed accurately.
 */
function toBaseUnit(quantity, unit) {
  if (quantity === null || quantity === undefined || Number.isNaN(Number(quantity))) {
    return { family: 'unmeasured', value: 0, unit: '' }
  }

  const num = Number(quantity)
  const normalizedUnit = (unit || '').trim().toLowerCase()

  if (normalizedUnit === 'g') {
    return { family: 'weight', value: num, unit: 'g' }
  }
  if (normalizedUnit === 'kg') {
    return { family: 'weight', value: num * 1000, unit: 'g' }
  }
  if (normalizedUnit === 'ml') {
    return { family: 'volume', value: num, unit: 'ml' }
  }
  if (normalizedUnit === 'l') {
    return { family: 'volume', value: num * 1000, unit: 'ml' }
  }

  return {
    family: normalizedUnit || 'count',
    value: num,
    unit: normalizedUnit,
  }
}

/**
 * Formats base metric quantities back into human-friendly units
 * (e.g., 1300 g -> 1.3 kg, 1700 ml -> 1.7 l).
 */
export function formatConvertedAmount(family, value, unit) {
  const round = (n) => Math.round(n * 100) / 100

  if (family === 'weight') {
    if (value >= 1000) {
      return { quantity: round(value / 1000), unit: 'kg' }
    }
    return { quantity: round(value), unit: 'g' }
  }

  if (family === 'volume') {
    if (value >= 1000) {
      return { quantity: round(value / 1000), unit: 'l' }
    }
    return { quantity: round(value), unit: 'ml' }
  }

  return { quantity: round(value), unit }
}

/**
 * Aggregates ingredients across all scheduled recipes in the weekly meal plan.
 * Combines identical ingredients, performs g<->kg and ml<->l conversions,
 * and groups results by aisle category.
 */
export function aggregateShoppingList(mealPlan, recipeMap) {
  // Map key: `${normalizedName}::${family}`
  const aggregatedMap = new Map()

  Object.values(mealPlan).forEach((daySlots) => {
    if (!daySlots) return
    Object.values(daySlots).forEach((recipeId) => {
      if (!recipeId) return
      const recipe = recipeMap.get(recipeId)
      if (!recipe || !Array.isArray(recipe.ingredients)) return

      recipe.ingredients.forEach((ing) => {
        const normName = normalizeIngredientName(ing.name)
        if (!normName) return

        const base = toBaseUnit(ing.quantity, ing.unit)
        const key = `${normName}::${base.family === 'unmeasured' ? 'unmeasured' : base.family}`

        if (!aggregatedMap.has(key)) {
          aggregatedMap.set(key, {
            id: key,
            name: ing.name.trim(),
            category: INGREDIENT_CATEGORIES.includes(ing.category)
              ? ing.category
              : 'Other',
            family: base.family,
            baseValue: 0,
            unit: base.unit,
            hasUnspecifiedAmount: false,
            recipeCount: 0,
            recipeSet: new Set(),
          })
        }

        const entry = aggregatedMap.get(key)
        if (base.family === 'unmeasured') {
          entry.hasUnspecifiedAmount = true
        } else {
          entry.baseValue += base.value
        }

        if (!entry.recipeSet.has(recipe.id)) {
          entry.recipeSet.add(recipe.id)
          entry.recipeCount = entry.recipeSet.size
        }
      })
    })
  })

  // Group into ordered categories
  const grouped = new Map()
  INGREDIENT_CATEGORIES.forEach((cat) => grouped.set(cat, []))

  Array.from(aggregatedMap.values())
    .sort((a, b) => a.name.localeCompare(b.name))
    .forEach((item) => {
      const formatted =
        item.family === 'unmeasured'
          ? { displayAmount: 'To taste' }
          : (() => {
              const { quantity, unit } = formatConvertedAmount(
                item.family,
                item.baseValue,
                item.unit
              )
              return {
                displayAmount: unit ? `${quantity} ${unit}` : `${quantity}`,
              }
            })()

      const listItem = {
        id: item.id,
        name: item.name,
        category: item.category,
        displayAmount: formatted.displayAmount,
        recipeCount: item.recipeCount,
      }

      if (!grouped.has(item.category)) {
        grouped.set(item.category, [])
      }
      grouped.get(item.category).push(listItem)
    })

  return Array.from(grouped.entries())
    .filter(([, items]) => items.length > 0)
    .map(([category, items]) => ({ category, items }))
}
