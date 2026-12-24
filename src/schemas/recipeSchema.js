import { z } from 'zod'

/**
 * Zod validation schema for creating a new custom recipe.
 */
export const ingredientRowSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, 'Ingredient name is required')
      .max(80, 'Keep ingredient name under 80 characters'),
    quantity: z
      .union([z.string(), z.number()])
      .transform((val) => {
        if (val === '' || val === null || val === undefined) return null
        const num = Number(val)
        return Number.isNaN(num) ? NaN : num
      })
      .refine((val) => val === null || (!Number.isNaN(val) && val > 0), {
        message: 'Quantity must be greater than 0',
      }),
    unit: z.string().optional().default(''),
    category: z.string().min(1, 'Select a category'),
  })
  .refine(
    (row) => {
      // If a quantity is provided, encourage/allow unit or empty; if unit is provided without quantity, require quantity
      if (row.unit && row.unit !== '' && row.quantity === null) {
        return false
      }
      return true
    },
    {
      message: 'Enter a quantity when a unit is selected',
      path: ['quantity'],
    }
  )

export const recipeSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, 'Recipe title must be at least 2 characters')
    .max(120, 'Recipe title must be under 120 characters'),
  description: z
    .string()
    .trim()
    .max(300, 'Description must be under 300 characters')
    .optional()
    .default(''),
  cookingTimeMinutes: z
    .union([z.string(), z.number()])
    .transform((val) => {
      if (val === '' || val === null || val === undefined) return null
      const num = Number(val)
      return Number.isNaN(num) ? NaN : num
    })
    .refine((val) => val === null || (!Number.isNaN(val) && val >= 0 && val <= 1440), {
      message: 'Cooking time must be between 0 and 1440 minutes',
    }),
  servings: z.coerce
    .number({ invalid_type_error: 'Enter valid servings' })
    .int('Servings must be a whole number')
    .min(1, 'At least 1 serving is required')
    .max(24, 'Maximum 24 servings'),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  mealTypes: z
    .array(z.enum(['breakfast', 'lunch', 'dinner']))
    .min(1, 'Select at least one meal type'),
  diet: z.array(z.string()).optional().default([]),
  ingredients: z
    .array(ingredientRowSchema)
    .min(1, 'Add at least one ingredient'),
})
