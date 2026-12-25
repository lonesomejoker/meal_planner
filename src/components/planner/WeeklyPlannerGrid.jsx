import { useEffect, useMemo, useState } from 'react'
import { FiShoppingCart, FiTrash2, FiX } from 'react-icons/fi'
import { LuUndo2 } from 'react-icons/lu'
import {
  MdOutlineDinnerDining,
  MdOutlineFreeBreakfast,
  MdOutlineLunchDining,
} from 'react-icons/md'
import { MealSlot } from '@/components/planner/MealSlot'
import { Button } from '@/components/ui/button'
import { DAYS_OF_WEEK, MEAL_SLOTS } from '@/constants/mealPlanConstants'
import { TYPOGRAPHY } from '@/constants/typography'
import { scrollToSection } from '@/hooks/useLenisScroll'
import { usePlannerContext } from '@/hooks/usePlannerContext'
import { cn } from '@/lib/utils'
import { aggregateShoppingList } from '@/utils/shoppingListUtils'

const SLOT_STYLE_MAP = {
  breakfast: {
    Icon: MdOutlineFreeBreakfast,
    iconColor: 'text-amber-600',
    titleColor: 'text-amber-800',
  },
  lunch: {
    Icon: MdOutlineLunchDining,
    iconColor: 'text-emerald-600',
    titleColor: 'text-emerald-800',
  },
  dinner: {
    Icon: MdOutlineDinnerDining,
    iconColor: 'text-sky-600',
    titleColor: 'text-sky-800',
  },
}

/**
 * Computes Monday–Sunday dates for the current week so the single-week
 * calendar header displays real day numbers and highlights today.
 */
function getCurrentWeekDays() {
  const today = new Date()
  const dayIndex = today.getDay()
  const diffToMonday = dayIndex === 0 ? -6 : 1 - dayIndex
  const monday = new Date(today)
  monday.setDate(today.getDate() + diffToMonday)

  const monthFmt = new Intl.DateTimeFormat('en-US', { month: 'short' })

  const days = DAYS_OF_WEEK.map((d, idx) => {
    const dateObj = new Date(monday)
    dateObj.setDate(monday.getDate() + idx)
    const isToday =
      dateObj.getDate() === today.getDate() &&
      dateObj.getMonth() === today.getMonth() &&
      dateObj.getFullYear() === today.getFullYear()

    return {
      ...d,
      dateNumber: dateObj.getDate(),
      isToday,
    }
  })

  const sunday = new Date(monday)
  sunday.setDate(monday.getDate() + 6)
  const rangeLabel = `${monthFmt.format(monday)} ${monday.getDate()} – ${monthFmt.format(sunday)} ${sunday.getDate()}, ${sunday.getFullYear()}`

  return { days, rangeLabel }
}

/**
 * Single-week 7-day x 3-meal matrix calendar with colored meal row headings
 * and top-right Undo, Clear week, and Grocery list actions.
 */
export function WeeklyPlannerGrid() {
  const {
    weeklyPlan,
    recipeMap,
    selectedRecipe,
    setSelectedRecipe,
    activeMobileDay,
    setActiveMobileDay,
    canUndo,
    handleUndo,
    handleClearWeek,
  } = usePlannerContext()

  const { days: weekDays, rangeLabel } = useMemo(() => getCurrentWeekDays(), [])
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 1024px)').matches
      : true
  )

  useEffect(() => {
    const mql = window.matchMedia('(min-width: 1024px)')
    const onChange = (e) => setIsDesktop(e.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  const hasAnyMeal = Object.values(weeklyPlan).some((daySlots) =>
    Object.values(daySlots).some(Boolean)
  )

  const groceryItemCount = useMemo(() => {
    const groups = aggregateShoppingList(weeklyPlan, recipeMap)
    return groups.reduce((sum, g) => sum + g.items.length, 0)
  }, [weeklyPlan, recipeMap])

  const scrollToShopping = () => {
    scrollToSection('section-shopping')
  }

  return (
    <section className="space-y-4">
      {/* Top header row: Week plan caption + date range on left; Undo, Clear week & Grocery list on right */}
      <section
        aria-label="Calendar header and actions"
        className="flex flex-wrap items-end justify-between gap-3"
      >
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
          <h2 className={TYPOGRAPHY.sectionTitle}>Week plan</h2>
          <span className={TYPOGRAPHY.sectionMeta}>
            ({rangeLabel})
          </span>
        </div>

        <div className="flex items-center gap-2 [@media(max-width:394px)]:flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={handleUndo}
            disabled={!canUndo}
            className="h-9 rounded-xl border-[#E0DED6] bg-[#F9F8F5] px-3.5 text-xs font-semibold text-[#2D2F2D] hover:bg-white"
          >
            <LuUndo2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Undo</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleClearWeek}
            disabled={!hasAnyMeal}
            className="h-9 rounded-xl border-[#E0DED6] bg-[#F9F8F5] px-3.5 text-xs font-semibold text-[#2D2F2D] hover:bg-white"
          >
            <FiTrash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear week</span>
          </Button>

          <Button
            size="sm"
            onClick={scrollToShopping}
            className="h-9 rounded-xl bg-[#4A6E6D] px-3.5 text-xs font-semibold text-white shadow-xs hover:bg-[#3B5958]"
          >
            <FiShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Grocery list ({groceryItemCount})</span>
          </Button>
        </div>
      </section>

      {/* Tap-to-place helper banner */}
      {selectedRecipe ? (
        <section
          role="status"
          aria-label="Selected recipe banner"
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#4A6E6D]/30 bg-[#EBF1F1] px-4 py-2.5"
        >
          <p className={cn(TYPOGRAPHY.body, 'font-medium text-[#232523]')}>
            Selected <strong>{selectedRecipe.title}</strong> &mdash; click any slot below to place it.
          </p>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setSelectedRecipe(null)}
            className="h-7 px-2 text-[#4A6E6D] hover:bg-white/60"
          >
            <FiX className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Cancel</span>
          </Button>
        </section>
      ) : null}

      {/* Main Calendar Matrix Card */}
      <section
        aria-label="Weekly meal calendar matrix"
        className="rounded-2xl border border-[#E6E4DD] bg-[#F9F8F5] p-4 sm:p-5"
      >
        {!isDesktop ? (
          <>
            {/* Mobile day selector tabs */}
            <div
              role="tablist"
              aria-label="Select day of week"
              className="mb-4 flex gap-1.5 overflow-x-auto pb-1"
            >
              {weekDays.map((day) => {
                const isActive = activeMobileDay === day.key
                return (
                  <button
                    key={day.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveMobileDay(day.key)}
                    className={cn(
                      'flex shrink-0 cursor-pointer flex-col items-center rounded-xl border px-3.5 py-2 transition-colors',
                      isActive
                        ? 'border-[#4A6E6D] bg-[#4A6E6D] text-white'
                        : 'border-[#E6E4DD] bg-white text-[#2D2F2D] hover:bg-[#F4F3EF]'
                    )}
                  >
                    <span className="caption text-[10px] font-semibold uppercase tracking-wider text-current opacity-80">
                      {day.short}
                    </span>
                    <span className="text-sm font-bold leading-tight">
                      {day.dateNumber}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Mobile single-day stacked rows */}
            <section aria-label="Mobile day planner" className="space-y-3">
              {weekDays
                .filter((d) => d.key === activeMobileDay)
                .map((day) => (
                  <div key={day.key} className="space-y-3">
                    {MEAL_SLOTS.map((slot) => {
                      const style = SLOT_STYLE_MAP[slot.key]
                      const SlotIcon = style?.Icon
                      return (
                        <div key={`${day.key}-${slot.key}`} className="space-y-1.5">
                          <h6 className={cn(TYPOGRAPHY.eyebrow, 'flex items-center gap-1.5')}>
                            {SlotIcon ? (
                              <SlotIcon
                                className={cn('h-3.5 w-3.5', style.iconColor)}
                                aria-hidden="true"
                              />
                            ) : null}
                            <span className={style?.titleColor}>{slot.label}</span>
                          </h6>
                          <MealSlot
                            day={day.key}
                            dayLabel={day.label}
                            slot={slot.key}
                            slotLabel={slot.label}
                          />
                        </div>
                      )
                    })}
                  </div>
                ))}
            </section>
          </>
        ) : (
          /* Desktop 7-day x 3-meal matrix */
          <section aria-label="Desktop weekly grid">
            <div className="grid grid-cols-[100px_repeat(7,minmax(0,1fr))] items-end gap-3 pb-3">
              <div aria-hidden="true" />
              {weekDays.map((day) => (
                <div key={day.key} className="text-center">
                  <h6 className={cn(TYPOGRAPHY.eyebrow, 'text-[#6B6A64]')}>
                    {day.short}
                  </h6>
                  <p
                    className={cn(
                      'mt-0.5 text-base font-bold',
                      day.isToday ? 'text-[#4A6E6D]' : 'text-[#232523]'
                    )}
                  >
                    {day.dateNumber}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              {MEAL_SLOTS.map((slot) => {
                const style = SLOT_STYLE_MAP[slot.key]
                const SlotIcon = style?.Icon
                return (
                  <div
                    key={slot.key}
                    className="grid grid-cols-[100px_repeat(7,minmax(0,1fr))] items-center gap-3"
                  >
                    <h6 className={cn(TYPOGRAPHY.eyebrow, 'flex items-center gap-1.5 pr-2')}>
                      {SlotIcon ? (
                        <SlotIcon
                          className={cn('h-4 w-4 shrink-0', style.iconColor)}
                          aria-hidden="true"
                        />
                      ) : null}
                      <span className={style?.titleColor}>{slot.label}</span>
                    </h6>
                    {weekDays.map((day) => (
                      <MealSlot
                        key={`${day.key}-${slot.key}`}
                        day={day.key}
                        dayLabel={day.label}
                        slot={slot.key}
                        slotLabel={slot.label}
                      />
                    ))}
                  </div>
                )
              })}
            </div>
          </section>
        )}
      </section>
    </section>
  )
}
