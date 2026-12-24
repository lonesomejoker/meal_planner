import { createSlice } from '@reduxjs/toolkit'
import { DAYS_OF_WEEK, MEAL_SLOTS } from '@/constants/mealPlanConstants'

const MAX_UNDO_HISTORY = 30

/**
 * Builds an empty 7-day x 3-slot meal plan structure.
 */
export function createEmptyWeekPlan() {
  const plan = {}
  DAYS_OF_WEEK.forEach(({ key }) => {
    plan[key] = {}
    MEAL_SLOTS.forEach(({ key: slotKey }) => {
      plan[key][slotKey] = null
    })
  })
  return plan
}

/**
 * Creates a deep clone of the weekly plan for immutable undo snapshots.
 */
function clonePlan(plan) {
  const copy = {}
  Object.keys(plan).forEach((day) => {
    copy[day] = { ...plan[day] }
  })
  return copy
}

function pushHistory(state) {
  state.past.push(clonePlan(state.weeklyPlan))
  if (state.past.length > MAX_UNDO_HISTORY) {
    state.past.shift()
  }
}

const initialState = {
  weeklyPlan: createEmptyWeekPlan(),
  past: [],
  checkedItems: {},
}

const mealPlanSlice = createSlice({
  name: 'mealPlan',
  initialState,
  reducers: {
    assignMeal(state, action) {
      const { day, slot, recipeId } = action.payload
      if (!state.weeklyPlan[day]) return
      if (state.weeklyPlan[day][slot] === recipeId) return

      pushHistory(state)
      state.weeklyPlan[day][slot] = recipeId
    },

    moveMeal(state, action) {
      const { fromDay, fromSlot, toDay, toSlot } = action.payload
      if (fromDay === toDay && fromSlot === toSlot) return
      const sourceId = state.weeklyPlan[fromDay]?.[fromSlot]
      if (!sourceId) return

      pushHistory(state)
      // Swap if target slot is already occupied so users don't lose an existing meal
      const targetId = state.weeklyPlan[toDay]?.[toSlot] ?? null
      state.weeklyPlan[toDay][toSlot] = sourceId
      state.weeklyPlan[fromDay][fromSlot] = targetId
    },

    removeMeal(state, action) {
      const { day, slot } = action.payload
      if (!state.weeklyPlan[day]?.[slot]) return

      pushHistory(state)
      state.weeklyPlan[day][slot] = null
    },

    clearWeek(state) {
      const hasAnyMeal = Object.values(state.weeklyPlan).some((dayObj) =>
        Object.values(dayObj).some(Boolean)
      )
      if (!hasAnyMeal) return

      pushHistory(state)
      state.weeklyPlan = createEmptyWeekPlan()
      state.checkedItems = {}
    },

    undoMealPlan(state) {
      if (state.past.length === 0) return
      state.weeklyPlan = state.past.pop()
    },

    toggleCheckedItem(state, action) {
      const itemId = action.payload
      state.checkedItems[itemId] = !state.checkedItems[itemId]
    },

    clearCheckedItems(state) {
      state.checkedItems = {}
    },
  },
})

export const {
  assignMeal,
  moveMeal,
  removeMeal,
  clearWeek,
  undoMealPlan,
  toggleCheckedItem,
  clearCheckedItems,
} = mealPlanSlice.actions

export default mealPlanSlice.reducer
