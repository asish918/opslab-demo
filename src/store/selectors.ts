import { createSelector } from '@reduxjs/toolkit'
import type { RootState } from './store'

export const selectAppState = (state: RootState) => state.app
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

export const selectAppliedSearchQuery = createSelector(
  [selectAppState],
  (appState) => appState.appliedSearchQuery
)

// Memoised selector that filters the pilots based on the search query
// Caches the result of the filter operation and returns a new array reference only if the result actually changes
export const selectFilteredPilots = createSelector([selectPilots, selectAppliedSearchQuery], (pilots, searchQuery) => {
  const query = searchQuery.toLowerCase();
  return pilots.filter((pilot) => pilot.name.toLowerCase().includes(query));
});