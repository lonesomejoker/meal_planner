import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'sonner'
import { DAYS_OF_WEEK } from '@/constants/mealPlanConstants'
import { MealPlannerContext } from '@/hooks/usePlannerContext'
import { useRecipesQuery } from '@/hooks/useRecipesQuery'
import {
  assignMeal,
  clearCheckedItems,
  clearWeek,
  moveMeal,
  removeMeal,
  toggleCheckedItem,
  undoMealPlan,
} from '@/store/slices/mealPlanSlice'

/**
 * Central Context Provider that eliminates prop drilling across the Recipe List,
 * Weekly Meal Grid, Shopping List, and Modals.
 */
export function MealPlannerProvider({ children }) {
  const dispatch = useDispatch()
  const { data: apiRecipes = [], isLoading, isError, error, refetch } = useRecipesQuery()

  const customRecipes = useSelector((state) => state.customRecipes.items)
  const weeklyPlan = useSelector((state) => state.mealPlan.weeklyPlan)
  const pastHistory = useSelector((state) => state.mealPlan.past)
  const checkedItems = useSelector((state) => state.mealPlan.checkedItems)

  // Keyboard & tap-to-place state (alternative to drag-and-drop)
  const [selectedRecipe, setSelectedRecipe] = useState(null)
  const [assignModalState, setAssignModalState] = useState(null)
  const [isAddRecipeOpen, setIsAddRecipeOpen] = useState(false)
  const [activeMobileDay, setActiveMobileDay] = useState(DAYS_OF_WEEK[0].key)

  // Merge user-created recipes ahead of API recipes
  const recipes = useMemo(
    () => [...customRecipes, ...apiRecipes],
    [customRecipes, apiRecipes]
  )

  const recipeMap = useMemo(() => {
    const map = new Map()
    recipes.forEach((recipe) => map.set(recipe.id, recipe))
    return map
  }, [recipes])

  const canUndo = pastHistory.length > 0

  const handleAssignMeal = useCallback(
    (day, slot, recipeId) => {
      const recipe = recipeMap.get(recipeId)
      dispatch(assignMeal({ day, slot, recipeId }))
      setSelectedRecipe(null)
      toast.success(`Added "${recipe?.title ?? 'Recipe'}" to ${day} ${slot}`)
    },
    [dispatch, recipeMap]
  )

  const handleMoveMeal = useCallback(
    (fromDay, fromSlot, toDay, toSlot) => {
      if (fromDay === toDay && fromSlot === toSlot) return
      dispatch(moveMeal({ fromDay, fromSlot, toDay, toSlot }))
      toast.success(`Moved meal to ${toDay} ${toSlot}`)
    },
    [dispatch]
  )

  const handleRemoveMeal = useCallback(
    (day, slot) => {
      const recipeId = weeklyPlan[day]?.[slot]
      const recipe = recipeMap.get(recipeId)
      dispatch(removeMeal({ day, slot }))
      toast.info(`Removed "${recipe?.title ?? 'meal'}" from ${day} ${slot}`)
    },
    [dispatch, recipeMap, weeklyPlan]
  )

  const handleClearWeek = useCallback(() => {
    dispatch(clearWeek())
    toast.info('Cleared weekly meal plan (you can Undo if needed)')
  }, [dispatch])

  const handleUndo = useCallback(() => {
    if (!canUndo) return
    dispatch(undoMealPlan())
    toast.success('Undid last meal plan change')
  }, [canUndo, dispatch])

  const handleToggleCheckedItem = useCallback(
    (itemId) => {
      dispatch(toggleCheckedItem(itemId))
    },
    [dispatch]
  )

  const handleClearCheckedItems = useCallback(() => {
    dispatch(clearCheckedItems())
  }, [dispatch])

  // Global keyboard shortcut: Ctrl+Z / Cmd+Z for Undo, Escape to cancel tap-to-place
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase()
      const isEditing = tag === 'input' || tag === 'textarea' || tag === 'select'

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !e.shiftKey && !isEditing) {
        if (canUndo) {
          e.preventDefault()
          handleUndo()
        }
      } else if (e.key === 'Escape' && selectedRecipe) {
        setSelectedRecipe(null)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [canUndo, handleUndo, selectedRecipe])

  const value = useMemo(
    () => ({
      recipes,
      recipeMap,
      isLoading,
      isError,
      error,
      refetch,
      weeklyPlan,
      canUndo,
      undoCount: pastHistory.length,
      checkedItems,
      selectedRecipe,
      setSelectedRecipe,
      assignModalState,
      setAssignModalState,
      isAddRecipeOpen,
      openAddRecipeModal: () => setIsAddRecipeOpen(true),
      closeAddRecipeModal: () => setIsAddRecipeOpen(false),
      activeMobileDay,
      setActiveMobileDay,
      handleAssignMeal,
      handleMoveMeal,
      handleRemoveMeal,
      handleClearWeek,
      handleUndo,
      handleToggleCheckedItem,
      handleClearCheckedItems,
    }),
    [
      recipes,
      recipeMap,
      isLoading,
      isError,
      error,
      refetch,
      weeklyPlan,
      canUndo,
      pastHistory.length,
      checkedItems,
      selectedRecipe,
      assignModalState,
      isAddRecipeOpen,
      activeMobileDay,
      handleAssignMeal,
      handleMoveMeal,
      handleRemoveMeal,
      handleClearWeek,
      handleUndo,
      handleToggleCheckedItem,
      handleClearCheckedItems,
    ]
  )

  return (
    <MealPlannerContext.Provider value={value}>
      {children}
    </MealPlannerContext.Provider>
  )
}
