import {
  LuApple,
  LuBeef,
  LuCarrot,
  LuCroissant,
  LuFlame,
  LuMilk,
  LuPackage,
  LuShoppingBag,
} from 'react-icons/lu'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { TYPOGRAPHY } from '@/constants/typography'
import { usePlannerContext } from '@/hooks/usePlannerContext'
import { cn } from '@/lib/utils'

const CATEGORY_ICON_MAP = {
  Vegetables: { Icon: LuCarrot, color: 'text-emerald-600' },
  Fruit: { Icon: LuApple, color: 'text-rose-500' },
  'Dairy & eggs': { Icon: LuMilk, color: 'text-sky-600' },
  'Meat & fish': { Icon: LuBeef, color: 'text-red-600' },
  Bakery: { Icon: LuCroissant, color: 'text-amber-600' },
  Pantry: { Icon: LuPackage, color: 'text-stone-600' },
  Spices: { Icon: LuFlame, color: 'text-orange-600' },
  Other: { Icon: LuShoppingBag, color: 'text-[#4A6E6D]' },
}

/**
 * Renders a single grocery aisle category with a category icon and checkable ingredient rows.
 */
export function ShoppingCategoryGroup({ category, items }) {
  const { checkedItems, handleToggleCheckedItem } = usePlannerContext()
  const categoryMeta = CATEGORY_ICON_MAP[category] ?? CATEGORY_ICON_MAP.Other
  const CategoryIcon = categoryMeta.Icon

  return (
    <section
      aria-label={category}
      className="rounded-xl border border-stone-200/80 bg-white p-3.5"
    >
      <div className="mb-2.5 flex items-center justify-between border-b border-stone-200/70 pb-2">
        <div className="flex items-center gap-2">
          <CategoryIcon
            className={cn('h-4 w-4 shrink-0', categoryMeta.color)}
            aria-hidden="true"
          />
          <h6 className={cn(TYPOGRAPHY.eyebrow, 'text-[#2D2F2D]')}>{category}</h6>
        </div>
        <Badge variant="outline">{items.length}</Badge>
      </div>

      <ul className="space-y-2">
        {items.map((item) => {
          const isChecked = Boolean(checkedItems[item.id])
          return (
            <li
              key={item.id}
              className={cn(
                'flex items-center justify-between gap-2 rounded-lg px-1.5 py-1 transition-colors hover:bg-stone-50',
                isChecked ? 'opacity-60' : ''
              )}
            >
              <Checkbox
                id={`shop-${item.id}`}
                checked={isChecked}
                onCheckedChange={() => handleToggleCheckedItem(item.id)}
                label={
                  <span
                    className={cn(
                      TYPOGRAPHY.body,
                      'font-medium text-stone-800',
                      isChecked ? 'line-through text-stone-500' : ''
                    )}
                  >
                    {item.name}
                  </span>
                }
              />

              <span className={cn(TYPOGRAPHY.caption, 'shrink-0 font-semibold text-stone-600')}>
                {item.displayAmount}
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
