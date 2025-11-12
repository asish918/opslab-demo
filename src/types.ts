export interface Pilot {
  id: string
  name: string
  color: 'purple' | 'green'
}

export interface ScheduledPilot extends Pilot {
  startTime?: string
  endTime?: string
  remarks?: string
}

export type LineType = 'Fly' | 'Sim' | 'Duty' | 'Ground'

export interface ScheduleLine {
  id: string
  dayId: string
  type: LineType
  pilotIds: string[]
}

export interface DaySchedule {
  id: string
  day: string
  date: string
  lineIds: string[]
}

export const LINE_TYPE_COLORS: Record<LineType, string> = {
  Fly: '#4caf50', // Green
  Sim: '#2196f3', // Blue
  Duty: '#ff9800', // Orange
  Ground: '#9c27b0', // Purple
}
