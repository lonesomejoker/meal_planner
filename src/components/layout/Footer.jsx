import { LuUtensilsCrossed } from 'react-icons/lu'
import { TYPOGRAPHY } from '@/constants/typography'
import { scrollToSection } from '@/hooks/useLenisScroll'
import { cn } from '@/lib/utils'

const CURRENT_YEAR = new Date().getFullYear()



/**
 * Application footer with brand summary, quick section navigation,
 * and responsive usage tip bar.
 */
export function Footer() {
  return (
    <footer className="border-t border-[#E6E4DD] bg-[#F9F8F5]">
      <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 sm:py-7 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3 sm:items-center">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#4A6E6D] text-white shadow-xs">
              <LuUtensilsCrossed className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <div className="space-y-0.5">
              <p className={TYPOGRAPHY.cardTitle}>Mise &amp; Plan</p>
              <p className={TYPOGRAPHY.bodyMuted}>
                Plan your week, auto-convert units, and shop smarter.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-2 border-t border-[#E6E4DD] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className={TYPOGRAPHY.caption}>
            <span className="font-semibold text-[#4A6E6D]">Tip:</span> Drag dishes into slots, or tap{' '}
            <span className="font-semibold text-[#232523]">Select</span> to place anywhere.
            <span className="hidden md:inline">
              {' '}
              Press{' '}
              <kbd className="rounded border border-[#D3D1C9] bg-white px-1.5 py-0.5 text-[10px] font-semibold text-[#232523]">
                Ctrl+Z
              </kbd>{' '}
              to undo.
            </span>
          </p>

          <p className={cn(TYPOGRAPHY.caption, 'text-[#8A8880]')}>
            &copy; {CURRENT_YEAR} Mise &amp; Plan
          </p>
        </div>
      </div>
    </footer>
  )
}
