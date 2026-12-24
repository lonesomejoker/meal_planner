import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { TYPOGRAPHY } from '@/constants/typography'
import { cn } from '@/lib/utils'

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
      <h1 className={TYPOGRAPHY.heroTitle}>Page not found</h1>
      <p className={cn(TYPOGRAPHY.bodyMuted, 'max-w-md')}>
        The page you are looking for does not exist. Head back to your weekly meal planner.
      </p>
      <Link to="/">
        <Button>Back to Meal Planner</Button>
      </Link>
    </div>
  )
}
