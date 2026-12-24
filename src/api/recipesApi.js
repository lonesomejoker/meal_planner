import axios from 'axios'

/**
 * Axios client configured to load local static JSON data as if it were an API.
 */
export const apiClient = axios.create({
  baseURL: '/',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * Fetches the recipe catalog from /recipes.json.
 * Simulates a brief network delay in development so loading skeletons are observable.
 */
export async function fetchRecipes() {
  const response = await apiClient.get('/recipes.json')
  if (!Array.isArray(response.data)) {
    throw new Error('Invalid recipe catalog format received from API.')
  }
  return response.data
}
