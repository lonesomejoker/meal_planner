import { Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import {
  INGREDIENT_CATEGORIES,
  UNIT_OPTIONS,
} from '@/constants/mealPlanConstants'

/**
 * Dynamic ingredient rows fieldset for AddRecipeModal (supports add/remove rows).
 */
export function IngredientRowsField({
  fields,
  register,
  errors,
  onAddRow,
  onRemoveRow,
}) {
  return (
    <fieldset className="space-y-3 ">
      <div className="flex items-center justify-between gap-2">
        <legend className="caption font-semibold text-stone-800">
          Ingredients <span aria-hidden="true" className="text-red-600">*</span>
        </legend>
        <Button type="button" variant="outline" size="sm" onClick={onAddRow}>
          <Plus aria-hidden="true" />
          <span>Add ingredient</span>
        </Button>
      </div>

      {errors.ingredients?.message ? (
        <p role="alert" className="caption text-red-600">
          {errors.ingredients.message}
        </p>
      ) : null}

      <div className="space-y-2.5">
        {fields.map((field, index) => {
          const rowErr = errors.ingredients?.[index]
          return (
            <div
              key={field.id}
              className="grid grid-cols-1 gap-2 rounded-xl border border-stone-200 bg-white p-2.5 sm:grid-cols-12 sm:items-start"
            >
              <div className="sm:col-span-4">
                <label htmlFor={`ing-name-${index}`} className="visually-hidden">
                  Ingredient {index + 1} name
                </label>
                <Input
                  id={`ing-name-${index}`}
                  placeholder="Ingredient name"
                  aria-invalid={Boolean(rowErr?.name)}
                  {...register(`ingredients.${index}.name`)}
                />
                {rowErr?.name ? (
                  <p role="alert" className="caption mt-1 text-red-600">
                    {rowErr.name.message}
                  </p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor={`ing-qty-${index}`} className="visually-hidden">
                  Ingredient {index + 1} quantity
                </label>
                <Input
                  id={`ing-qty-${index}`}
                  type="number"
                  step="any"
                  min={0}
                  placeholder="Qty"
                  aria-invalid={Boolean(rowErr?.quantity)}
                  {...register(`ingredients.${index}.quantity`)}
                />
                {rowErr?.quantity ? (
                  <p role="alert" className="caption mt-1 text-red-600">
                    {rowErr.quantity.message}
                  </p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor={`ing-unit-${index}`} className="visually-hidden">
                  Ingredient {index + 1} unit
                </label>
                <Select
                  id={`ing-unit-${index}`}
                  {...register(`ingredients.${index}.unit`)}
                >
                  {UNIT_OPTIONS.map((u) => (
                    <option key={u.value} value={u.value}>
                      {u.label}
                    </option>
                  ))}
                </Select>
              </div>

              <div className="sm:col-span-3">
                <label htmlFor={`ing-cat-${index}`} className="visually-hidden">
                  Ingredient {index + 1} category
                </label>
                <Select
                  id={`ing-cat-${index}`}
                  {...register(`ingredients.${index}.category`)}
                >
                  {INGREDIENT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </Select>
              </div>

              <div className="flex justify-end sm:col-span-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  disabled={fields.length === 1}
                  onClick={() => onRemoveRow(index)}
                  aria-label={`Remove ingredient row ${index + 1}`}
                  className="text-stone-400 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          )
        })}
      </div>
    </fieldset>
  )
}
