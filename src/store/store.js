import { combineReducers, configureStore } from '@reduxjs/toolkit'
import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import customRecipesReducer from '@/store/slices/customRecipesSlice'
import mealPlanReducer from '@/store/slices/mealPlanSlice'

const rootReducer = combineReducers({
  mealPlan: mealPlanReducer,
  customRecipes: customRecipesReducer,
})

const persistStorage = storage?.default ?? storage

const persistConfig = {
  key: 'mise-and-plan-v1',
  storage: persistStorage,
  whitelist: ['mealPlan', 'customRecipes'],
}

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
})

export const persistor = persistStore(store)
