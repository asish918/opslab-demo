import { createSelector } from '@reduxjs/toolkit'
import type { RootState } from './store'
import type { Pilot } from '../types'

// Base selectors
const selectPilotsState = (state: RootState) => state.pilots.pilots
const selectScheduleState = (state: RootState) => state.schedule

// Memoized selectors
export const selectPilots = createSelector(
  [selectPilotsState],
  (pilots) => pilots
)

export const selectDaySchedules = createSelector(
  [selectScheduleState],
  (schedule) => schedule.daySchedules
)

export const selectActiveId = createSelector(
  [selectScheduleState],
  (schedule) => schedule.activeId
)

export const selectActivePilot = createSelector(
  [selectPilotsState, selectActiveId],
  (pilots, activeId) => {
    if (!activeId) return null
    return pilots.find((p) => p.id === activeId) || null
  }
)

// Selector factories for specific items
export const selectDayScheduleByIndex = (index: number) =>
  createSelector([selectDaySchedules], (daySchedules) => {
    return daySchedules[index] || null
  })

export const selectLineById = (lineId: string) =>
  createSelector([selectDaySchedules], (daySchedules) => {
    for (const daySchedule of daySchedules) {
      const line = daySchedule.lines.find((l) => l.id === lineId)
      if (line) return line
    }
    return null
  })

