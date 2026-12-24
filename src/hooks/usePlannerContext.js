import { createContext, useContext } from 'react'

export const MealPlannerContext = createContext(null)

/**
 * Hook for consuming MealPlannerContext safely.
 */
export function usePlannerContext() {
  const ctx = useContext(MealPlannerContext)
  if (!ctx) {
    throw new Error('usePlannerContext must be used inside a MealPlannerProvider')
  }
  return ctx
}
