import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-emerald-100 text-emerald-800',
        secondary: 'border-transparent bg-stone-100 text-stone-700',
        amber: 'border-transparent bg-amber-100 text-amber-800',
        sky: 'border-transparent bg-sky-100 text-sky-800',
        rose: 'border-transparent bg-rose-100 text-rose-800',
        outline: 'border-stone-300 bg-white text-stone-700',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export function Badge({ className, variant, ...props }) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}
