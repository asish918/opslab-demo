import { configureStore } from '@reduxjs/toolkit'
import scheduleReducer from './slices/scheduleSlice'
import pilotsReducer from './slices/pilotsSlice'

export const store = configureStore({
  reducer: {
    schedule: scheduleReducer,
    pilots: pilotsReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

