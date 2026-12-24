import { useEffect, useMemo, useRef, useState } from 'react'
import { LuCheckCheck, LuLoaderCircle } from 'react-icons/lu'
import { MdOutlineLocalGroceryStore } from 'react-icons/md'
import { ShoppingCategoryGroup } from '@/components/shopping/ShoppingCategoryGroup'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { TYPOGRAPHY } from '@/constants/typography'
import { usePlannerContext } from '@/hooks/usePlannerContext'
import { cn } from '@/lib/utils'
import { aggregateShoppingList } from '@/utils/shoppingListUtils'

/**
 * Automatically generated Shopping List panel.
 * Aggregates identical ingredients across all planned meals, converts metric units (g->kg, ml->l),
 * and shows a brief smooth spinner when recalculating from meal plan changes.
 */
export function ShoppingListPanel() {
  const {
    weeklyPlan,
    recipeMap,
    checkedItems,
    handleClearCheckedItems,
  } = usePlannerContext()

  const [isUpdating, setIsUpdating] = useState(false)
  const isFirstRender = useRef(true)

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return undefined
    }
    const startTimer = window.setTimeout(() => setIsUpdating(true), 0)
    const endTimer = window.setTimeout(() => setIsUpdating(false), 240)
    return () => {
      window.clearTimeout(startTimer)
      window.clearTimeout(endTimer)
    }
  }, [weeklyPlan])

  const groupedList = useMemo(
    () => aggregateShoppingList(weeklyPlan, recipeMap),
    [weeklyPlan, recipeMap]
  )

  const totalItems = useMemo(
    () => groupedList.reduce((acc, group) => acc + group.items.length, 0),
    [groupedList]
  )

  const checkedCount = useMemo(
    () =>
      groupedList.reduce(
        (acc, group) =>
          acc + group.items.filter((item) => checkedItems[item.id]).length,
        0
      ),
    [groupedList, checkedItems]
  )

  return (
    <Card className="border-[#E6E4DD] bg-[#F9F8F5]">
      <CardHeader className="flex-row flex-wrap items-center justify-between gap-3 border-[#E6E4DD]">
        <div className="flex flex-wrap items-center gap-2.5">
          <h2 className={TYPOGRAPHY.sectionTitle}>Shopping List</h2>
          <Badge variant="secondary">
            {checkedCount} / {totalItems} checked
          </Badge>
          {isUpdating ? (
            <span className={cn(TYPOGRAPHY.caption, 'inline-flex items-center gap-1 text-[#4A6E6D]')}>
              <LuLoaderCircle className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              <span>Updating...</span>
            </span>
          ) : null}
        </div>

        {checkedCount > 0 ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClearCheckedItems}
          >
            <LuCheckCheck aria-hidden="true" />
            <span>Uncheck all</span>
          </Button>
        ) : null}
      </CardHeader>

      <CardContent
        className={cn(
          'p-4 sm:p-5 transition-opacity duration-200',
          isUpdating ? 'opacity-65' : 'opacity-100'
        )}
      >
        {totalItems === 0 ? (
          <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-[#D3D1C9] bg-[#F4F3EF]/70 p-8 text-center">
            <MdOutlineLocalGroceryStore
              className="h-9 w-9 text-[#8A8880]"
              aria-hidden="true"
            />
            <h3 className={TYPOGRAPHY.panelTitle}>Your shopping list is empty</h3>
            <p className={cn(TYPOGRAPHY.bodyMuted, 'max-w-md')}>
              Drag recipes into your weekly meal plan or select a recipe to place it. Ingredients will be combined and converted automatically.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {groupedList.map((group) => (
              <ShoppingCategoryGroup
                key={group.category}
                category={group.category}
                items={group.items}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
