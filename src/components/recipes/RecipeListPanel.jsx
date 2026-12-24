import { useEffect, useMemo, useRef, useState } from 'react'
import { FiAlertCircle, FiRefreshCw, FiSearch, FiSliders } from 'react-icons/fi'
import { LuLoaderCircle } from 'react-icons/lu'
import { ActiveFilterChips } from '@/components/recipes/ActiveFilterChips'
import { MobileFilterDrawer } from '@/components/recipes/MobileFilterDrawer'
import { RecipeCard } from '@/components/recipes/RecipeCard'
import { RecipeFilters } from '@/components/recipes/RecipeFilters'
import { Button } from '@/components/ui/button'
import { Select } from '@/components/ui/select'
import { SORT_OPTIONS } from '@/constants/mealPlanConstants'
import { TYPOGRAPHY } from '@/constants/typography'
import { usePlannerContext } from '@/hooks/usePlannerContext'
import { cn } from '@/lib/utils'
import {
  buildActiveFilterChips,
  filterAndSortRecipes,
} from '@/utils/recipeFilterUtils'

function getPageSizeForWidth(width) {
  if (width >= 1280) return 8 // xl+: 4 columns -> 8 recipes
  if (width >= 640) return 6 // sm..lg: 2-3 columns -> 6 recipes
  return 4 // mobile: 1 column -> 4 recipes
}

export function RecipeListPanel() {
  const { recipes, isError, error, refetch } = usePlannerContext()

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDiets, setSelectedDiets] = useState([])
  const [timeFilter, setTimeFilter] = useState('all')
  const [selectedMealTypes, setSelectedMealTypes] = useState([])
  const [sortBy, setSortBy] = useState('name-asc')
  const [pageSize, setPageSize] = useState(() =>
    typeof window !== 'undefined' ? getPageSizeForWidth(window.innerWidth) : 8
  )
  const [extraCount, setExtraCount] = useState(0)
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false)
  const [isFiltering, setIsFiltering] = useState(false)
  const isFirstFilterRender = useRef(true)

  useEffect(() => {
    if (isFirstFilterRender.current) {
      isFirstFilterRender.current = false
      return undefined
    }
    const startTimer = window.setTimeout(() => setIsFiltering(true), 0)
    const endTimer = window.setTimeout(() => setIsFiltering(false), 180)
    return () => {
      window.clearTimeout(startTimer)
      window.clearTimeout(endTimer)
    }
  }, [searchQuery, selectedDiets, timeFilter, selectedMealTypes, sortBy])

  useEffect(() => {
    const onResize = () => {
      const next = getPageSizeForWidth(window.innerWidth)
      setPageSize((prev) => (prev !== next ? next : prev))
    }
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const visibleCount = pageSize + extraCount

  const toggleDiet = (value) => {
    setExtraCount(0)
    setSelectedDiets((prev) =>
      prev.includes(value) ? prev.filter((d) => d !== value) : [...prev, value]
    )
  }

  const toggleMealType = (value) => {
    setExtraCount(0)
    setSelectedMealTypes((prev) =>
      prev.includes(value) ? prev.filter((m) => m !== value) : [...prev, value]
    )
  }

  const resetFilters = () => {
    setSearchQuery('')
    setSelectedDiets([])
    setTimeFilter('all')
    setSelectedMealTypes([])
    setSortBy('name-asc')
    setExtraCount(0)
  }

  const activeChips = useMemo(
    () =>
      buildActiveFilterChips({
        searchQuery,
        selectedDiets,
        timeFilter,
        selectedMealTypes,
        onClearSearch: () => setSearchQuery(''),
        onRemoveDiet: toggleDiet,
        onClearTime: () => setTimeFilter('all'),
        onRemoveMealType: toggleMealType,
      }),
    [searchQuery, selectedDiets, timeFilter, selectedMealTypes]
  )

  const filteredRecipes = useMemo(
    () =>
      filterAndSortRecipes(recipes, {
        searchQuery,
        diets: selectedDiets,
        timeFilter,
        mealTypes: selectedMealTypes,
        sortBy,
      }),
    [recipes, searchQuery, selectedDiets, timeFilter, selectedMealTypes, sortBy]
  )

  const visibleRecipes = filteredRecipes.slice(0, visibleCount)
  const hasMore = visibleCount < filteredRecipes.length

  const filterPanelNode = (
    <RecipeFilters
      recipes={recipes}
      searchQuery={searchQuery}
      onSearchChange={(val) => {
        setSearchQuery(val)
        setExtraCount(0)
      }}
      selectedDiets={selectedDiets}
      onToggleDiet={toggleDiet}
      timeFilter={timeFilter}
      onTimeFilterChange={(val) => {
        setTimeFilter(val)
        setExtraCount(0)
      }}
      selectedMealTypes={selectedMealTypes}
      onToggleMealType={toggleMealType}
      isFiltering={isFiltering}
      onSearchSubmit={() => setIsMobileFilterOpen(false)}
    />
  )

  return (
    <section className="bg-[#F4F3EF]">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[270px_minmax(0,1fr)] lg:items-start">
        {/* Desktop Sticky Left Sidebar: Checkbox Filters */}
        <div className="hidden lg:sticky lg:top-20 lg:block">
          {filterPanelNode}
        </div>

        {/* Right Content: Header, Active Chips, Responsive Grid, Load More */}
        <div className="min-w-0">
          <div className="mb-5">
            <h2 className={TYPOGRAPHY.sectionTitle}>Recipes</h2>

            <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
              <p className={cn(TYPOGRAPHY.caption, 'inline-flex items-center gap-2')}>
                <span>
                  Showing {visibleRecipes.length} of {filteredRecipes.length} recipes
                </span>
                {isFiltering ? (
                  <LuLoaderCircle
                    className="h-3.5 w-3.5 animate-spin text-[#4A6E6D]"
                    aria-label="Filtering recipes"
                  />
                ) : null}
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsMobileFilterOpen(true)}
                  className="h-9 rounded-lg border-[#E0DED6] bg-white px-3 text-xs font-semibold text-[#2D2F2D] lg:hidden"
                >
                  <FiSliders className="h-3.5 w-3.5 text-[#4A6E6D]" aria-hidden="true" />
                  <span>Filter</span>
                  {activeChips.length > 0 ? (
                    <span className="caption rounded-full bg-[#4A6E6D] px-1.5 text-white">
                      {activeChips.length}
                    </span>
                  ) : null}
                </Button>

                <label htmlFor="sort-recipes" className="caption text-[#6B6A64]">
                  Sort by
                </label>
                <Select
                  id="sort-recipes"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="h-9 w-44 rounded-lg border-[#E0DED6] bg-white text-xs text-[#2D2F2D] sm:w-48"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </Select>
              </div>
            </div>

            <ActiveFilterChips chips={activeChips} onClearAll={resetFilters} />
          </div>

          {isError ? (
            <div
              role="alert"
              className="flex flex-col items-center gap-3 rounded-2xl border border-red-200 bg-white p-8 text-center"
            >
              <FiAlertCircle className="h-8 w-8 text-red-600" aria-hidden="true" />
              <div className="space-y-1">
                <h3 className={TYPOGRAPHY.panelTitle}>Could not load recipes</h3>
                <p className={cn(TYPOGRAPHY.bodyMuted, 'text-red-700')}>
                  {error?.message || 'An unexpected error occurred while fetching recipes.'}
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={() => refetch()}>
                <FiRefreshCw aria-hidden="true" />
                <span>Try again</span>
              </Button>
            </div>
          ) : filteredRecipes.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-[#D3D1C9] bg-white/80 p-10 text-center">
              <FiSearch className="h-8 w-8 text-[#8A8880]" aria-hidden="true" />
              <div className="space-y-1">
                <h3 className={TYPOGRAPHY.panelTitle}>No matching recipes</h3>
                <p className={TYPOGRAPHY.bodyMuted}>
                  Try adjusting your search or clearing your active filters.
                </p>
              </div>
              {activeChips.length > 0 ? (
                <Button variant="outline" size="sm" onClick={resetFilters}>
                  Clear all filters
                </Button>
              ) : null}
            </div>
          ) : (
            <div
              className={cn(
                'space-y-6 transition-opacity duration-200',
                isFiltering ? 'opacity-65' : 'opacity-100'
              )}
            >
              <ul className="grid grid-cols-2 gap-2.5 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {visibleRecipes.map((recipe, index) => (
                  <li key={recipe.id}>
                    <RecipeCard recipe={recipe} isAboveFold={index < 4} />
                  </li>
                ))}
              </ul>

              {hasMore ? (
                <div className="flex justify-center pt-2">
                  <Button
                    variant="outline"
                    onClick={() => setExtraCount((prev) => prev + pageSize)}
                    className="h-10 rounded-xl border-[#DCDAD2] bg-[#F9F8F5] px-7 text-xs font-semibold text-[#2D2F2D] shadow-2xs hover:bg-white"
                  >
                    <FiRefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Load more</span>
                  </Button>
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>

      {/* Mobile slide-over filter sidebar */}
      <MobileFilterDrawer
        open={isMobileFilterOpen}
        onClose={() => setIsMobileFilterOpen(false)}
        resultCount={filteredRecipes.length}
      >
        {filterPanelNode}
      </MobileFilterDrawer>
    </section>
  )
}
