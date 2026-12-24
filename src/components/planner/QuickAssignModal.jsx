import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { Select } from '@/components/ui/select'
import { DAYS_OF_WEEK, MEAL_SLOTS } from '@/constants/mealPlanConstants'
import { usePlannerContext } from '@/hooks/usePlannerContext'

function QuickAssignForm({ assignModalState, onClose, onAssign, onMove }) {
  const isMove = assignModalState.mode === 'move'
  const recipe = assignModalState.recipe
  const preferredSlot = recipe?.mealTypes?.[0]

  const [day, setDay] = useState(
    isMove ? assignModalState.fromDay : DAYS_OF_WEEK[0].key
  )
  const [slot, setSlot] = useState(
    isMove
      ? assignModalState.fromSlot
      : MEAL_SLOTS.some((s) => s.key === preferredSlot)
        ? preferredSlot
        : MEAL_SLOTS[0].key
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!recipe) return

    if (isMove) {
      onMove(assignModalState.fromDay, assignModalState.fromSlot, day, slot)
    } else {
      onAssign(day, slot, recipe.id)
    }
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="assign-day" className="caption mb-1.5 block font-semibold">
          Day of week
        </label>
        <Select
          id="assign-day"
          value={day}
          onChange={(e) => setDay(e.target.value)}
          autoFocus
        >
          {DAYS_OF_WEEK.map((d) => (
            <option key={d.key} value={d.key}>
              {d.label}
            </option>
          ))}
        </Select>
      </div>

      <div>
        <label htmlFor="assign-slot" className="caption mb-1.5 block font-semibold">
          Meal slot
        </label>
        <Select
          id="assign-slot"
          value={slot}
          onChange={(e) => setSlot(e.target.value)}
        >
          {MEAL_SLOTS.map((s) => (
            <option key={s.key} value={s.key}>
              {s.label}
            </option>
          ))}
        </Select>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button variant="outline" type="button" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit">
          {isMove ? 'Move meal' : 'Add to plan'}
        </Button>
      </div>
    </form>
  )
}

/**
 * Keyboard & tap-friendly dialog for assigning a recipe or moving an existing meal
 * to any Day + Meal Slot without drag-and-drop.
 */
export function QuickAssignModal() {
  const {
    assignModalState,
    setAssignModalState,
    handleAssignMeal,
    handleMoveMeal,
  } = usePlannerContext()

  const isOpen = Boolean(assignModalState)
  const isMove = assignModalState?.mode === 'move'
  const recipe = assignModalState?.recipe

  return (
    <Dialog
      open={isOpen}
      onClose={() => setAssignModalState(null)}
      title={isMove ? 'Move Meal' : 'Add to Meal Plan'}
      description={recipe ? recipe.title : undefined}
      className="max-w-md"
    >
      {assignModalState ? (
        <QuickAssignForm
          key={`${assignModalState.mode}-${recipe?.id}-${assignModalState.fromDay ?? ''}-${assignModalState.fromSlot ?? ''}`}
          assignModalState={assignModalState}
          onClose={() => setAssignModalState(null)}
          onAssign={handleAssignMeal}
          onMove={handleMoveMeal}
        />
      ) : null}
    </Dialog>
  )
}
