import { createSelector } from '@reduxjs/toolkit'
import type { RootState } from './store'

// Granular base selectors - each selects only its specific part of state
// This ensures components only rerender when their specific data changes
const selectPilotsState = (state: RootState) => state.app.pilots
const selectDaySchedulesState = (state: RootState) => state.app.daySchedules
const selectActiveIdState = (state: RootState) => state.app.activeId
const selectPilotSearchQueryState = (state: RootState) => state.app.pilotSearchQuery

// Memoized selectors - these will only cause rerenders when their specific part changes
export const selectPilots = createSelector(
  [selectPilotsState],
  (pilots) => pilots
)

export const selectDaySchedules = createSelector(
  [selectDaySchedulesState],
  (daySchedules) => daySchedules
)

export const selectActiveId = createSelector(
  [selectActiveIdState],
  (activeId) => activeId
)

export const selectActivePilot = createSelector(
  [selectPilotsState, selectActiveIdState],
  (pilots, activeId) => {
    if (!activeId) return null
    return pilots.find((p) => p.id === activeId) || null
  }
)

// Selector factories for specific items
export const selectDayScheduleByIndex = (index: number) =>
  createSelector([selectDaySchedulesState], (daySchedules) => {
    return daySchedules[index] || null
  })

export const selectLineById = (lineId: string) =>
  createSelector([selectDaySchedulesState], (daySchedules) => {
    for (const daySchedule of daySchedules) {
      const line = daySchedule.lines.find((l) => l.id === lineId)
      if (line) return line
    }
    return null
  })

// Memoized selector for pilot search query
export const selectPilotSearchQuery = createSelector(
  [selectPilotSearchQueryState],
  (searchQuery) => searchQuery
)

// Memoized selector for filtered pilots - only recalculates when pilots or search query changes
export const selectFilteredPilots = createSelector(
  [selectPilotsState, selectPilotSearchQueryState],
  (pilots, searchQuery) => {
    if (!searchQuery.trim()) {
      return pilots
    }
    const query = searchQuery.toLowerCase()
    return pilots.filter((pilot) => pilot.name.toLowerCase().includes(query))
  }
)

