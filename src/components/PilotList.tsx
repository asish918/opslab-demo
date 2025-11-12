import { memo, useState, useMemo } from 'react'
import { Box, Button, TextField } from '@mui/material'
import { useDraggable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import { useAppSelector } from '../store/hooks'
import { selectPilots } from '../store/selectors'
import type { Pilot } from '../types'

interface PilotItemProps {
  pilot: Pilot
}

const PilotItem = memo(function PilotItem({ pilot }: PilotItemProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: pilot.id,
    data: {
      type: 'pilot',
      pilot,
    },
  })

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.5 : 1,
  }

  const colorMap = {
    purple: '#9c27b0',
    green: '#4caf50',
  }

  return (
    <Button
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      sx={{
        width: '100%',
        justifyContent: 'flex-start',
        backgroundColor: colorMap[pilot.color],
        color: 'white',
        textTransform: 'none',
        padding: '8px 16px',
        marginBottom: '4px',
        borderRadius: '4px',
        '&:hover': {
          backgroundColor: colorMap[pilot.color],
          opacity: 0.9,
        },
      }}
    >
      <span>{pilot.name}</span>
    </Button>
  )
})

// PilotList now subscribes directly to pilots selector
// This means it will ONLY rerender when pilots change, not when schedules change
export const PilotList = memo(function PilotList() {
  const pilots = useAppSelector(selectPilots)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredPilots = useMemo(() => {
    if (!searchQuery.trim()) {
      return pilots
    }
    const query = searchQuery.toLowerCase()
    return pilots.filter((pilot) => pilot.name.toLowerCase().includes(query))
  }, [pilots, searchQuery])

  return (
    <Box
      sx={{
        width: '300px',
        height: '100vh',
        backgroundColor: '#424242',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        borderRight: '1px solid #616161',
      }}
    >
      <TextField
        placeholder="Search pilots..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        sx={{
          marginBottom: '16px',
          '& .MuiOutlinedInput-root': {
            backgroundColor: '#303030',
            color: 'white',
            '& fieldset': {
              borderColor: '#616161',
            },
            '&:hover fieldset': {
              borderColor: '#9e9e9e',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#9c27b0',
            },
          },
          '& .MuiInputBase-input': {
            color: 'white',
          },
          '& .MuiInputBase-input::placeholder': {
            color: '#9e9e9e',
            opacity: 1,
          },
        }}
      />
      <Box
        sx={{
          flex: 1,
          overflowY: 'auto',
        }}
      >
        {filteredPilots.map((pilot) => (
          <PilotItem key={pilot.id} pilot={pilot} />
        ))}
      </Box>
    </Box>
  )
})

