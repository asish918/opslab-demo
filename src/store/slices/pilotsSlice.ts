import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { mockPilots } from '../../data/mockPilots'
import type { Pilot } from '../../types'

interface PilotsState {
  pilots: Pilot[]
}

const initialState: PilotsState = {
  pilots: mockPilots,
}

export const pilotsSlice = createSlice({
  name: 'pilots',
  initialState,
  reducers: {
    setPilots: (state, action: PayloadAction<Pilot[]>) => {
      state.pilots = action.payload
    },
  },
})

export const { setPilots } = pilotsSlice.actions
export default pilotsSlice.reducer

