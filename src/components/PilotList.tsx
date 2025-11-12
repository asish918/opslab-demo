import { memo } from 'react'
import { Box, Button } from '@mui/material'
import { useDraggable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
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

interface PilotListProps {
  pilots: Pilot[]
}

export const PilotList = memo(function PilotList({ pilots }: PilotListProps) {
  return (
    <Box
      sx={{
        width: '300px',
        height: '100vh',
        backgroundColor: '#424242',
        padding: '16px',
        overflowY: 'auto',
        borderRight: '1px solid #616161',
      }}
    >
      {pilots.map((pilot) => (
        <PilotItem key={pilot.id} pilot={pilot} />
      ))}
    </Box>
  )
})

