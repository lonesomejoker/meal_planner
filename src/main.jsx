import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { Toaster } from 'sonner'
import { MainRouter } from '@/routes/MainRouter'
import { MealPlannerProvider } from '@/context/MealPlannerContext'
import { persistor, store } from '@/store/store'
import '@/index.css'

const queryClient = new QueryClient()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <QueryClientProvider client={queryClient}>
          <MealPlannerProvider>
            <MainRouter />
            <Toaster position="bottom-right" richColors closeButton />
          </MealPlannerProvider>
        </QueryClientProvider>
      </PersistGate>
    </Provider>
  </StrictMode>
)
