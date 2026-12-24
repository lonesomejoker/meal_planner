import { useQuery } from '@tanstack/react-query'
import { fetchRecipes } from '@/api/recipesApi'

/**
 * TanStack Query hook for fetching and caching the base recipe catalog.
 */
export function useRecipesQuery() {
  return useQuery({
    queryKey: ['recipes'],
    queryFn: fetchRecipes,
    staleTime: 1000 * 60 * 10, // 10 minutes
    retry: 1,
  })
}
