import { createSlice, type PayloadAction, createEntityAdapter } from '@reduxjs/toolkit'
import { mockPilots } from '../../data/mockPilots'
import type { DaySchedule, LineType, Pilot, ScheduledPilot, ScheduleLine } from '../../types'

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

const daySchedulesAdapter = createEntityAdapter<DaySchedule>()
const linesAdapter = createEntityAdapter<ScheduleLine>()
const scheduledPilotsAdapter = createEntityAdapter<ScheduledPilot>()

interface AppState {
  pilots: Pilot[]
  daySchedules: ReturnType<typeof daySchedulesAdapter.getInitialState>
  lines: ReturnType<typeof linesAdapter.getInitialState>
  scheduledPilots: ReturnType<typeof scheduledPilotsAdapter.getInitialState>
  activeId: string | null
  lineIdCounter: number
  appliedSearchQuery: string
}

const weekDates = getWeekDates()

const initialState: AppState = {
  pilots: mockPilots,
  daySchedules: daySchedulesAdapter.setAll(
    daySchedulesAdapter.getInitialState(),
    weekDates.map(({ day, date }, index) => ({
      id: `day-${index}`,
      day,
      date,
      lineIds: [],
    }))
  ),
  lines: linesAdapter.getInitialState(),
  scheduledPilots: scheduledPilotsAdapter.getInitialState(),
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
      daySchedulesAdapter.setAll(
        state.daySchedules,
        weekDates.map(({ day, date }, index) => ({
          id: `day-${index}`,
          day,
          date,
          lineIds: [],
        }))
      )
      // Clear all lines and scheduled pilots when reinitializing week
      linesAdapter.removeAll(state.lines)
      scheduledPilotsAdapter.removeAll(state.scheduledPilots)
    },
    setActiveId: (state, action: PayloadAction<string | null>) => {
      state.activeId = action.payload
    },
    addLine: (state, action: PayloadAction<{ dayId: string; type: LineType }>) => {
      const { dayId, type } = action.payload
      const newLineId = `line-${state.lineIdCounter}`
      state.lineIdCounter += 1

      const daySchedule = state.daySchedules.entities[dayId]
      if (daySchedule) {
        // Add line to normalized lines state
        linesAdapter.addOne(state.lines, {
          id: newLineId,
          dayId,
          type,
          pilotIds: [],
        })
        // Add line ID to daySchedule
        daySchedule.lineIds.push(newLineId)
      }
    },
    movePilotToLine: (
      state,
      action: PayloadAction<{ pilotId: string; lineId: string }>
    ) => {
      const { pilotId, lineId } = action.payload

      // Find the pilot being dragged
      const pilot = state.pilots.find((p) => p.id === pilotId)
      if (!pilot) return

      // Find the target line
      const targetLine = state.lines.entities[lineId]
      if (!targetLine) return

      const dayId = targetLine.dayId
      const daySchedule = state.daySchedules.entities[dayId]
      if (!daySchedule) return

      // Update all lines in that day
      daySchedule.lineIds.forEach((id) => {
        const line = state.lines.entities[id]
        if (!line) return

        if (line.id === lineId) {
          // Check if pilot already exists in this line
          if (line.pilotIds.includes(pilotId)) {
            return
          }
          // Create scheduled pilot ID (using pilotId as the ID since it's unique per line)
          const scheduledPilotId = `${lineId}-${pilotId}`

          // Check if scheduled pilot already exists, if not create it
          if (!state.scheduledPilots.entities[scheduledPilotId]) {
            const scheduledPilot: ScheduledPilot = {
              ...pilot,
              id: scheduledPilotId,
              startTime: '',
              endTime: '',
              remarks: '',
            }
            scheduledPilotsAdapter.addOne(state.scheduledPilots, scheduledPilot)
          }

          // Add pilot ID to the line
          line.pilotIds.push(pilotId)
        } else {
          // Remove pilot from other lines in the same day
          const scheduledPilotId = `${id}-${pilotId}`
          line.pilotIds = line.pilotIds.filter((pId) => pId !== pilotId)
          // Remove scheduled pilot if it exists
          if (state.scheduledPilots.entities[scheduledPilotId]) {
            scheduledPilotsAdapter.removeOne(state.scheduledPilots, scheduledPilotId)
          }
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

      // Find the scheduled pilot
      const scheduledPilotId = `${lineId}-${pilotId}`
      const scheduledPilot = state.scheduledPilots.entities[scheduledPilotId]
      if (!scheduledPilot) return

      // Update the pilot fields
      Object.assign(scheduledPilot, fields)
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

export { daySchedulesAdapter, linesAdapter, scheduledPilotsAdapter }
export default appSlice.reducer

