import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Checkbox({ id, checked, onCheckedChange, label, className }) {
  return (
    <label
      htmlFor={id}
      className={cn(
        'inline-flex cursor-pointer items-center gap-2.5 select-none',
        className
      )}
    >
      <input
        id={id}
        type="checkbox"
        checked={Boolean(checked)}
        onChange={(e) => onCheckedChange?.(e.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className={cn(
          'flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-emerald-700',
          checked
            ? 'border-emerald-700 bg-emerald-700 text-white'
            : 'border-stone-300 bg-white text-transparent hover:border-emerald-600'
        )}
      >
        <Check className="h-3.5 w-3.5 stroke-[2.5]" />
      </span>
      {label}
    </label>
  )
}
