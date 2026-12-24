import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { PageSkeleton } from '@/components/planner/PageSkeleton'
import { ClientLayout } from '@/layouts/ClientLayout'

// Code-split route pages for optimal initial bundle size
const PlannerPage = lazy(() => import('@/pages/PlannerPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

export function MainRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageSkeleton />}>
        <Routes>
          <Route element={<ClientLayout />}>
            <Route index element={<PlannerPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
