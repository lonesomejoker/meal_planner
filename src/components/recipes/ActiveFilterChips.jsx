import { FiX } from 'react-icons/fi'

/**
 * Displays removable active filter pills and a "Clear all filters" link.
 */
export function ActiveFilterChips({ chips, onClearAll }) {
  if (!chips || chips.length === 0) return null

  return (
    <div className="flex flex-wrap items-center gap-2 pt-1">
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={chip.onRemove}
          className="caption inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#E6E5DF] px-2.5 py-1 font-medium text-[#2D2F2D] transition-colors hover:bg-[#DBD9D1]"
        >
          <span>{chip.label}</span>
          <FiX className="h-3.5 w-3.5 text-[#5D5C56]" aria-hidden="true" />
        </button>
      ))}
      <button
        type="button"
        onClick={onClearAll}
        className="caption ml-1 cursor-pointer font-medium text-[#4A6E6D] underline underline-offset-4 hover:text-[#375453]"
      >
        Clear all filters
      </button>
    </div>
  )
}
