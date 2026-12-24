import { useEffect } from 'react'
import { FiX } from 'react-icons/fi'
import { Button } from '@/components/ui/button'
import { TYPOGRAPHY } from '@/constants/typography'
import { cn } from '@/lib/utils'

/**
 * Slide-over sidebar drawer for mobile & tablet screens (< lg)
 * that hosts the RecipeFilters panel with backdrop and Escape dismissal.
 */
export function MobileFilterDrawer({
  open,
  onClose,
  resultCount,
  children,
}) {
  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  return (
    <div
      aria-hidden={!open}
      className={cn(
        'fixed inset-0 z-50 transition-opacity duration-300 lg:hidden',
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      )}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-stone-900/40 backdrop-blur-[2px]"
      />

      {/* Slide-in drawer panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Filter recipes"
        data-lenis-prevent
        className={cn(
          'absolute inset-y-0 left-0 flex w-[85vw] max-w-[320px] flex-col border-r border-[#E6E4DD] bg-[#F4F3EF] shadow-2xl transition-transform duration-300 ease-out',
          open ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex items-center justify-between border-b border-[#E6E4DD] bg-[#F9F8F5] px-5 py-3.5">
          <h3 className={TYPOGRAPHY.panelTitle}>Filter Recipes</h3>
          <button
            type="button"
            onClick={onClose}
            tabIndex={open ? 0 : -1}
            aria-label="Close filter sidebar"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#6B6A64] transition-colors hover:bg-[#E6E4DD] hover:text-[#232523]"
          >
            <FiX className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">{children}</div>

        <div className="border-t border-[#E6E4DD] bg-[#F9F8F5] p-4">
          <Button
            onClick={onClose}
            tabIndex={open ? 0 : -1}
            className="w-full rounded-xl bg-[#4A6E6D] text-white hover:bg-[#3B5958]"
          >
            Show {resultCount} {resultCount === 1 ? 'recipe' : 'recipes'}
          </Button>
        </div>
      </aside>
    </div>
  )
}
