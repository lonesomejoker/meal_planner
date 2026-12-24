import { zodResolver } from '@hookform/resolvers/zod'
import { useFieldArray, useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { toast } from 'sonner'
import { IngredientRowsField } from '@/components/recipes/IngredientRowsField'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import {
  DEFAULT_INGREDIENT_ROW,
  DIFFICULTY_OPTIONS,
  DIET_OPTIONS,
  MEAL_SLOTS,
} from '@/constants/mealPlanConstants'
import { usePlannerContext } from '@/hooks/usePlannerContext'
import { recipeSchema } from '@/schemas/recipeSchema'
import { addCustomRecipe } from '@/store/slices/customRecipesSlice'

/**
 * Modal form for adding a new custom recipe with dynamic ingredient rows
 * and React Hook Form + Zod validation.
 */
export default function AddRecipeModal() {
  const dispatch = useDispatch()
  const { isAddRecipeOpen, closeAddRecipeModal } = usePlannerContext()

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(recipeSchema),
    mode: 'onBlur',
    defaultValues: {
      title: '',
      description: '',
      cookingTimeMinutes: '25',
      servings: 2,
      difficulty: 'easy',
      mealTypes: ['dinner'],
      diet: [],
      ingredients: [{ ...DEFAULT_INGREDIENT_ROW }],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'ingredients',
  })

  const handleClose = () => {
    reset()
    closeAddRecipeModal()
  }

  const onSubmit = (data) => {
    const newRecipe = {
      title: data.title,
      description: data.description || null,
      mealTypes: data.mealTypes,
      diet: data.diet,
      cookingTimeMinutes: data.cookingTimeMinutes,
      difficulty: data.difficulty,
      servings: data.servings,
      isCustom: true,
      ingredients: data.ingredients.map((ing) => ({
        name: ing.name,
        quantity: ing.quantity,
        unit: ing.unit || null,
        category: ing.category,
      })),
    }

    dispatch(addCustomRecipe(newRecipe))
    toast.success(`Added "${newRecipe.title}" to your recipes`)
    handleClose()
  }

  return (
    <Dialog
      open={isAddRecipeOpen}
      onClose={handleClose}
      title="Add New Recipe"
      description="Create a custom recipe with ingredients that automatically sync to your shopping list."
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="space-y-4">
          <div>
            <label htmlFor="recipe-title" className="caption mb-1 block font-semibold">
              Recipe title <span aria-hidden="true" className="text-red-600">*</span>
            </label>
            <Input
              id="recipe-title"
              autoFocus
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? 'recipe-title-error' : undefined}
              placeholder="e.g., Garlic Herb Roasted Potatoes"
              {...register('title')}
            />
            {errors.title ? (
              <p id="recipe-title-error" role="alert" className="caption mt-1 text-red-600">
                {errors.title.message}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="recipe-desc" className="caption mb-1 block font-semibold">
              Short description
            </label>
            <textarea
              id="recipe-desc"
              rows={2}
              aria-invalid={Boolean(errors.description)}
              placeholder="Optional note about this dish..."
              className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 shadow-xs placeholder:text-stone-400 focus-visible:border-emerald-700"
              {...register('description')}
            />
            {errors.description ? (
              <p role="alert" className="caption mt-1 text-red-600">
                {errors.description.message}
              </p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label htmlFor="recipe-time" className="caption mb-1 block font-semibold">
                Cook time (min)
              </label>
              <Input
                id="recipe-time"
                type="number"
                min={0}
                max={1440}
                placeholder="25"
                aria-invalid={Boolean(errors.cookingTimeMinutes)}
                {...register('cookingTimeMinutes')}
              />
              {errors.cookingTimeMinutes ? (
                <p role="alert" className="caption mt-1 text-red-600">
                  {errors.cookingTimeMinutes.message}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="recipe-servings" className="caption mb-1 block font-semibold">
                Servings <span aria-hidden="true" className="text-red-600">*</span>
              </label>
              <Input
                id="recipe-servings"
                type="number"
                min={1}
                max={24}
                aria-invalid={Boolean(errors.servings)}
                {...register('servings')}
              />
              {errors.servings ? (
                <p role="alert" className="caption mt-1 text-red-600">
                  {errors.servings.message}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="recipe-difficulty" className="caption mb-1 block font-semibold">
                Difficulty
              </label>
              <Select id="recipe-difficulty" {...register('difficulty')}>
                {DIFFICULTY_OPTIONS.map((level) => (
                  <option key={level} value={level}>
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <fieldset className="rounded-xl border border-stone-200 p-3">
              <legend className="caption px-1 font-semibold">
                Meal types <span aria-hidden="true" className="text-red-600">*</span>
              </legend>
              <div className="mt-1 flex flex-wrap gap-3">
                {MEAL_SLOTS.map((slot) => (
                  <label
                    key={slot.key}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-sm text-stone-700"
                  >
                    <input
                      type="checkbox"
                      value={slot.key}
                      className="accent-emerald-700"
                      {...register('mealTypes')}
                    />
                    <span>{slot.label}</span>
                  </label>
                ))}
              </div>
              {errors.mealTypes ? (
                <p role="alert" className="caption mt-1.5 text-red-600">
                  {errors.mealTypes.message}
                </p>
              ) : null}
            </fieldset>

            <fieldset className="rounded-xl border border-stone-200 p-3">
              <legend className="caption px-1 font-semibold">Dietary tags</legend>
              <div className="mt-1 flex flex-wrap gap-3">
                {DIET_OPTIONS.filter((d) => d.value !== 'all').map((opt) => (
                  <label
                    key={opt.value}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-sm text-stone-700"
                  >
                    <input
                      type="checkbox"
                      value={opt.value}
                      className="accent-emerald-700"
                      {...register('diet')}
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        </div>

        <IngredientRowsField
          fields={fields}
          register={register}
          errors={errors}
          onAddRow={() => append({ ...DEFAULT_INGREDIENT_ROW })}
          onRemoveRow={remove}
        />

        <div className="flex justify-end gap-2 border-t border-stone-100 pt-4">
          <Button type="button" variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            Save Recipe
          </Button>
        </div>
      </form>
    </Dialog>
  )
}
