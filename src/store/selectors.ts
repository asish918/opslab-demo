import { createSelector } from '@reduxjs/toolkit'
import type { RootState } from './store'

// Base selector - select entire app state to force rerenders
const selectAppState = (state: RootState) => state.app

// Memoized selectors - these will cause rerenders when any part of app state changes
export const selectPilots = createSelector(
  [selectAppState],
  (appState) => appState.pilots
)

export const selectDaySchedules = createSelector(
  [selectAppState],
  (appState) => appState.daySchedules
)

export const selectActiveId = createSelector(
  [selectAppState],
  (appState) => appState.activeId
)

export const selectActivePilot = createSelector(
  [selectAppState],
  (appState) => {
    if (!appState.activeId) return null
    return appState.pilots.find((p) => p.id === appState.activeId) || null
  }
)

// Selector factories for specific items
export const selectDayScheduleByIndex = (index: number) =>
  createSelector([selectAppState], (appState) => {
    return appState.daySchedules[index] || null
  })

export const selectLineById = (lineId: string) =>
  createSelector([selectAppState], (appState) => {
    for (const daySchedule of appState.daySchedules) {
      const line = daySchedule.lines.find((l) => l.id === lineId)
      if (line) return line
    }
    return null
  })

