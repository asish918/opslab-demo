import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { mockPilots } from '../../data/mockPilots'
import type { DaySchedule, LineType, Pilot, ScheduledPilot } from '../../types'

// Helper function to get dates for the current week
function getWeekDates(): { day: string; date: string }[] {
  const today = new Date()
  const dayOfWeek = today.getDay()
  const startOfWeek = new Date(today)
  startOfWeek.setDate(today.getDate() - dayOfWeek + 1) // Start from Monday

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  const weekDates: { day: string; date: string }[] = []

  for (let i = 0; i < 7; i++) {
    const date = new Date(startOfWeek)
    date.setDate(startOfWeek.getDate() + i)
    weekDates.push({
      day: days[i],
      date: date.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
    })
  }

  return weekDates
}

interface AppState {
  pilots: Pilot[]
  daySchedules: DaySchedule[]
  activeId: string | null
  lineIdCounter: number
  appliedSearchQuery: string
}

const weekDates = getWeekDates()

const initialState: AppState = {
  pilots: mockPilots,
  daySchedules: weekDates.map(({ day, date }) => ({
    day,
    date,
    lines: [],
  })),
  activeId: null,
  lineIdCounter: 1,
  appliedSearchQuery: '',
}

export const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setPilots: (state, action: PayloadAction<Pilot[]>) => {
      state.pilots = action.payload
    },
    initializeWeek: (state) => {
      const weekDates = getWeekDates()
      state.daySchedules = weekDates.map(({ day, date }) => ({
        day,
        date,
        lines: [],
      }))
    },
    setActiveId: (state, action: PayloadAction<string | null>) => {
      state.activeId = action.payload
    },
    addLine: (state, action: PayloadAction<{ dayIndex: number; type: LineType }>) => {
      const { dayIndex, type } = action.payload
      const newLineId = `line-${state.lineIdCounter}`
      state.lineIdCounter += 1

      state.daySchedules[dayIndex].lines.push({
        id: newLineId,
        type,
        pilots: [],
      })
    },
    movePilotToLine: (
      state,
      action: PayloadAction<{ pilotId: string; lineId: string }>
    ) => {
      const { pilotId, lineId } = action.payload

      // Find the pilot being dragged
      const pilot = state.pilots.find((p) => p.id === pilotId)
      if (!pilot) return

      // Find which day contains the target line
      const dayIndex = state.daySchedules.findIndex((daySchedule) =>
        daySchedule.lines.some((line) => line.id === lineId)
      )

      if (dayIndex === -1) return

      // Update all lines in that day
      state.daySchedules[dayIndex].lines = state.daySchedules[dayIndex].lines.map((line) => {
        if (line.id === lineId) {
          // Check if pilot already exists in this line
          if (line.pilots.some((p) => p.id === pilotId)) {
            return line
          }
          // Add pilot to the line as ScheduledPilot
          const scheduledPilot: ScheduledPilot = {
            ...pilot,
            startTime: '',
            endTime: '',
            remarks: '',
          }
          return {
            ...line,
            pilots: [...line.pilots, scheduledPilot],
          }
        }
        // Remove pilot from other lines in the same day
        return {
          ...line,
          pilots: line.pilots.filter((p) => p.id !== pilotId),
        }
      })
    },
    updatePilotFields: (
      state,
      action: PayloadAction<{
        pilotId: string
        lineId: string
        fields: Partial<Pick<ScheduledPilot, 'startTime' | 'endTime' | 'remarks'>>
      }>
    ) => {
      const { pilotId, lineId, fields } = action.payload

      // Find which day contains the target line
      const dayIndex = state.daySchedules.findIndex((daySchedule) =>
        daySchedule.lines.some((line) => line.id === lineId)
      )

      if (dayIndex === -1) return

      // Update the pilot fields in the specific line
      state.daySchedules[dayIndex].lines = state.daySchedules[dayIndex].lines.map((line) => {
        if (line.id === lineId) {
          return {
            ...line,
            pilots: line.pilots.map((pilot) =>
              pilot.id === pilotId ? { ...pilot, ...fields } : pilot
            ),
          }
        }
        return line
      })
    },
    setAppliedSearchQuery: (state, action: PayloadAction<string>) => {
      state.appliedSearchQuery = action.payload
    },
  },
})

export const {
  setPilots,
  initializeWeek,
  setActiveId,
  addLine,
  movePilotToLine,
  updatePilotFields,
  setAppliedSearchQuery,
} = appSlice.actions
export default appSlice.reducer

