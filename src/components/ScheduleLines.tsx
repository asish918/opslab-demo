import { memo, useCallback } from "react";
import { Box, Paper, Typography } from "@mui/material";
import { useDroppable } from "@dnd-kit/core";
import { useAppSelector } from "../store/hooks";
import { selectDaySchedules } from "../store/selectors";
import type { ScheduleLine, DaySchedule, LineType } from "../types";
import { LINE_TYPE_COLORS } from "../types";
import { PilotItem } from "./PilotItem";
import { AddLineMenu } from "./AddLineMenu";

interface ScheduleLinesProps {
  onAddLine: (dayIndex: number, type: LineType) => void;
}

interface LineProps {
  line: ScheduleLine;
}

const Line = memo(function Line({ line }: LineProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: line.id,
    data: {
      type: "line",
      line,
    },
  });

  return (
    <Paper
      ref={setNodeRef}
      sx={{
        minHeight: "60px",
        padding: "12px",
        marginBottom: "8px",
        backgroundColor: isOver ? "#616161" : "#424242",
        borderLeft: `4px solid ${LINE_TYPE_COLORS[line.type]}`,
        borderTop: isOver
          ? `2px dashed ${LINE_TYPE_COLORS[line.type]}`
          : "1px solid #616161",
        borderRight: isOver
          ? `2px dashed ${LINE_TYPE_COLORS[line.type]}`
          : "1px solid #616161",
        borderBottom: isOver
          ? `2px dashed ${LINE_TYPE_COLORS[line.type]}`
          : "1px solid #616161",
        transition: "all 0.2s",
        cursor: "pointer",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", marginBottom: "8px" }}>
        <Typography
          variant="body2"
          sx={{
            color: LINE_TYPE_COLORS[line.type],
            fontWeight: 500,
            fontSize: "0.75rem",
          }}
        >
          {line.type}
        </Typography>
      </Box>
      <Box sx={{ display: "flex", flexDirection: "column", gap: "4px" }}>
        {line.pilots.length === 0 ? (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ fontStyle: "italic" }}
          >
            Drop pilots here
          </Typography>
        ) : (
          line.pilots.map((pilot) => (
            <PilotItem
              key={pilot.id}
              pilot={pilot}
              compact
              lineId={line.id}
              lineType={line.type}
            />
          ))
        )}
      </Box>
    </Paper>
  );
});

interface DayColumnProps {
  daySchedule: DaySchedule;
  dayIndex: number;
  onAddLine: (dayIndex: number, type: LineType) => void;
}

const DayColumn = memo(function DayColumn({
  daySchedule,
  dayIndex,
  onAddLine,
}: DayColumnProps) {
  const handleAddLine = useCallback(
    (type: LineType) => {
      onAddLine(dayIndex, type);
    },
    [onAddLine, dayIndex]
  );
  return (
    <Box
      sx={{
        flex: 1,
        minWidth: "550px",
        display: "flex",
        flexDirection: "column",
        borderRight: "1px solid #616161",
        height: "100vh",
      }}
    >
      <Box sx={{ padding: "16px", paddingBottom: "8px" }}>
        <Typography variant="h6" sx={{ color: "white", marginBottom: "4px" }}>
          {daySchedule.day}
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {daySchedule.date}
        </Typography>
      </Box>

      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          padding: "0 16px",
          paddingBottom: "16px",
        }}
      >
        {daySchedule.lines.map((line) => (
          <Line key={line.id} line={line} />
        ))}

        <Box sx={{ marginTop: "8px" }}>
          <AddLineMenu onAddLine={handleAddLine} />
        </Box>
      </Box>
    </Box>
  );
});

// ScheduleLines now subscribes directly to daySchedules selector
// This means it will ONLY rerender when schedules change, not when pilots change
export const ScheduleLines = memo(function ScheduleLines({
  onAddLine,
}: ScheduleLinesProps) {
  const daySchedules = useAppSelector(selectDaySchedules);
  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        backgroundColor: "#424242",
        overflowX: "auto",
        height: "100vh",
      }}
    >
      {daySchedules.map((daySchedule, index) => (
        <DayColumn
          key={daySchedule.day}
          daySchedule={daySchedule}
          dayIndex={index}
          onAddLine={onAddLine}
        />
      ))}
    </Box>
  );
});
