import { cva } from 'class-variance-authority'
import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-colors cursor-pointer disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default:
          'bg-emerald-700 text-white shadow-xs hover:bg-emerald-800 active:bg-emerald-900',
        destructive:
          'bg-red-600 text-white shadow-xs hover:bg-red-700 active:bg-red-800',
        outline:
          'border border-stone-300 bg-white text-stone-800 shadow-xs hover:bg-stone-100 hover:text-stone-900',
        secondary:
          'bg-stone-100 text-stone-800 hover:bg-stone-200',
        ghost:
          'text-stone-700 hover:bg-stone-100 hover:text-stone-900',
        link: 'text-emerald-700 underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-8 rounded-md px-3 text-xs',
        lg: 'h-11 rounded-lg px-6',
        icon: 'h-9 w-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export const Button = forwardRef(function Button(
  { className, variant, size, type = 'button', ...props },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
})
