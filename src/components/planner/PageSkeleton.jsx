import { Skeleton } from '@/components/ui/skeleton'

/**
 * Layout-matching skeleton for the sections below the Hero banner
 * while the initial recipe catalog JSON loads.
 */
export function BelowHeroSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading recipes and meal planner" className="space-y-8 sm:space-y-10">
      {/* Recipes Section skeleton: Left Filter sidebar + Right Cards grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[270px_minmax(0,1fr)] lg:items-start">
        <div className="hidden rounded-2xl border border-[#E6E4DD] bg-[#F9F8F5] p-5 lg:block">
          <Skeleton className="mb-5 h-6 w-20 rounded-md bg-[#E6E4DD]" />
          <div className="space-y-4">
            <Skeleton className="h-9 w-full rounded-lg bg-[#E6E4DD]" />
            <div className="space-y-2 border-t border-[#E6E4DD] pt-4">
              <Skeleton className="h-3 w-16 bg-[#E6E4DD]" />
              <Skeleton className="h-4 w-36 bg-[#E6E4DD]" />
              <Skeleton className="h-4 w-32 bg-[#E6E4DD]" />
              <Skeleton className="h-4 w-40 bg-[#E6E4DD]" />
            </div>
            <div className="space-y-2 border-t border-[#E6E4DD] pt-4">
              <Skeleton className="h-3 w-24 bg-[#E6E4DD]" />
              <Skeleton className="h-4 w-36 bg-[#E6E4DD]" />
              <Skeleton className="h-4 w-32 bg-[#E6E4DD]" />
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1.5">
              <Skeleton className="h-7 w-28 bg-[#E6E4DD]" />
              <Skeleton className="h-4 w-44 bg-[#E6E4DD]" />
            </div>
            <Skeleton className="h-9 w-48 rounded-lg bg-[#E6E4DD]" />
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div key={idx} className={idx >= 4 ? 'hidden pt-9 sm:block' : 'pt-9'}>
                <div className="relative rounded-2xl border border-[#E6E4DD] bg-white px-3 pt-16 pb-3.5 sm:px-4">
                  <Skeleton className="absolute -top-9 left-4 h-24 w-24 rounded-full bg-[#E6E4DD]" />
                  <Skeleton className="h-5 w-4/5 bg-[#E6E4DD]" />
                  <Skeleton className="mt-2 h-3.5 w-2/3 bg-[#E6E4DD]" />
                  <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3">
                    <div className="flex gap-1.5">
                      <Skeleton className="h-8 w-16 rounded-lg bg-[#E6E4DD]" />
                      <Skeleton className="h-8 w-16 rounded-lg bg-[#E6E4DD]" />
                    </div>
                    <Skeleton className="h-8 w-8 rounded-full bg-[#E6E4DD]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Weekly Meal Plan skeleton */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1.5">
            <Skeleton className="h-3.5 w-20 bg-[#E6E4DD]" />
            <Skeleton className="h-7 w-52 bg-[#E6E4DD]" />
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-9 w-20 rounded-xl bg-[#E6E4DD]" />
            <Skeleton className="h-9 w-28 rounded-xl bg-[#E6E4DD]" />
            <Skeleton className="h-9 w-36 rounded-xl bg-[#4A6E6D]/35" />
          </div>
        </div>

        <div className="rounded-2xl border border-[#E6E4DD] bg-[#F9F8F5] p-5">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {Array.from({ length: 7 }).map((_, col) => (
              <div key={col} className="space-y-3">
                <Skeleton className="mx-auto h-8 w-12 bg-[#E6E4DD]" />
                <Skeleton className="h-[108px] w-full rounded-xl bg-white/80" />
                <Skeleton className="h-[108px] w-full rounded-xl bg-white/80" />
                <Skeleton className="h-[108px] w-full rounded-xl bg-white/80" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Shopping List skeleton */}
      <div className="rounded-2xl border border-[#E6E4DD] bg-[#F9F8F5] p-5">
        <div className="mb-4 flex items-center gap-3 border-b border-[#E6E4DD] pb-3">
          <Skeleton className="h-6 w-36 bg-[#E6E4DD]" />
          <Skeleton className="h-5 w-24 rounded-full bg-[#E6E4DD]" />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, idx) => (
            <Skeleton key={idx} className="h-32 w-full rounded-xl bg-white" />
          ))}
        </div>
      </div>
    </div>
  )
}

/**
 * Full-page layout-matching skeleton shown during secondary route transitions.
 */
export function PageSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading weekly meal planner"
      className="space-y-8 sm:space-y-10"
    >
      {/* Hero Promo Banner skeleton */}
      <div className="rounded-3xl border border-[#E6E4DD] bg-[#161B1A]/90 px-6 py-6 sm:px-10 sm:py-7">
        <div className="max-w-xl space-y-3">
          <Skeleton className="h-4 w-44 rounded-full bg-white/15" />
          <Skeleton className="h-8 w-80 max-w-full rounded-lg bg-white/20" />
          <Skeleton className="h-4 w-full max-w-md rounded-md bg-white/15" />
          <div className="flex flex-wrap gap-2.5 pt-1">
            <Skeleton className="h-9 w-36 rounded-xl bg-[#4A6E6D]/60" />
            <Skeleton className="h-9 w-40 rounded-xl bg-white/15" />
          </div>
        </div>
      </div>

      <BelowHeroSkeleton />
    </div>
  )
}
