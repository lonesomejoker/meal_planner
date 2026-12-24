import { X } from 'lucide-react'
import { useEffect, useId, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/**
 * Accessible modal dialog built on the native HTML <dialog> element.
 * Native showModal() handles top-layer promotion, inert background, Esc key,
 * and automatic focus return to the trigger element on close.
 */
export function Dialog({ open, onClose, title, description, children, className }) {
  const dialogRef = useRef(null)
  const pressedOutsideRef = useRef(false)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  const isOutside = (e, dialog) => {
    const rect = dialog.getBoundingClientRect()
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    )
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={() => {
        if (dialogRef.current) {
          dialogRef.current.returnValue = ''
        }
        onClose()
      }}
      onPointerDown={(e) => {
        if (dialogRef.current) {
          pressedOutsideRef.current = isOutside(e, dialogRef.current)
        }
      }}
      onPointerUp={(e) => {
        if (
          pressedOutsideRef.current &&
          dialogRef.current &&
          isOutside(e, dialogRef.current)
        ) {
          onClose()
        }
        pressedOutsideRef.current = false
      }}
      className={cn(
        'm-auto w-[calc(100%-2rem)] max-w-2xl rounded-2xl border border-stone-200 bg-white p-0 text-stone-900 shadow-2xl',
        className
      )}
    >
      <div className="flex items-start justify-between gap-4 border-b border-stone-100 px-6 py-4">
        <div className="space-y-1">
          <h1 id={titleId} className="text-xl">
            {title}
          </h1>
          {description ? <p className="text-stone-500">{description}</p> : null}
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          aria-label="Close dialog"
          className="shrink-0 rounded-full"
        >
          <X aria-hidden="true" />
        </Button>
      </div>
      <div className="max-h-[calc(100dvh-10rem)] overflow-y-auto px-6 py-5">
        {children}
      </div>
    </dialog>
  )
}
