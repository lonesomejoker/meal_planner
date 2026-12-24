import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
}

const customRecipesSlice = createSlice({
  name: 'customRecipes',
  initialState,
  reducers: {
    addCustomRecipe: {
      reducer(state, action) {
        state.items.unshift(action.payload)
      },
      prepare(recipe) {
        return {
          payload: {
            ...recipe,
            id: recipe.id || `custom-${Date.now()}`,
          },
        }
      },
    },
    deleteCustomRecipe(state, action) {
      state.items = state.items.filter((recipe) => recipe.id !== action.payload)
    },
  },
})

export const { addCustomRecipe, deleteCustomRecipe } = customRecipesSlice.actions

export default customRecipesSlice.reducer
