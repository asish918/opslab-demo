import { createSelector } from '@reduxjs/toolkit'
import type { RootState } from './store'
import { daySchedulesAdapter, linesAdapter, scheduledPilotsAdapter } from './slices/appSlice'

export const selectAppState = (state: RootState) => state.app
export const selectPilots = createSelector(
  [selectAppState],
  (appState) => appState.pilots
)

// Select all day schedule IDs
export const selectDayScheduleIds = createSelector(
  [selectAppState],
  (appState) => daySchedulesAdapter.getSelectors().selectIds(appState.daySchedules)
)

// Select all day schedules (for backward compatibility if needed)
export const selectDaySchedules = createSelector(
  [selectAppState],
  (appState) => daySchedulesAdapter.getSelectors().selectAll(appState.daySchedules)
)

// Select a single day schedule by ID
export const selectDayScheduleById = (dayId: string) =>
  createSelector([selectAppState], (appState) =>
    daySchedulesAdapter.getSelectors().selectById(appState.daySchedules, dayId)
  )

// Select only day and date for a day schedule (for header optimization)
export const selectDayScheduleHeader = (dayId: string) =>
  createSelector([selectAppState], (appState) => {
    const daySchedule = daySchedulesAdapter.getSelectors().selectById(appState.daySchedules, dayId)
    if (!daySchedule) return null
    return {
      day: daySchedule.day,
      date: daySchedule.date,
    }
  })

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


// Select line IDs for a specific day
export const selectLineIdsByDayId = (dayId: string) =>
  createSelector([selectAppState], (appState) => {
    const daySchedule = daySchedulesAdapter.getSelectors().selectById(appState.daySchedules, dayId)
    return daySchedule?.lineIds || []
  })

// Select a single line by ID
export const selectLineById = (lineId: string) =>
  createSelector([selectAppState], (appState) =>
    linesAdapter.getSelectors().selectById(appState.lines, lineId)
  )

// Select pilot IDs for a specific line
export const selectPilotIdsByLineId = (lineId: string) =>
  createSelector([selectAppState], (appState) => {
    const line = linesAdapter.getSelectors().selectById(appState.lines, lineId)
    return line?.pilotIds || []
  })

// Select a scheduled pilot by lineId and pilotId
export const selectScheduledPilotById = (lineId: string, pilotId: string) =>
  createSelector([selectAppState], (appState) => {
    const scheduledPilotId = `${lineId}-${pilotId}`
    return scheduledPilotsAdapter.getSelectors().selectById(appState.scheduledPilots, scheduledPilotId)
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