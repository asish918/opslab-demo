import { memo } from "react";
import { Box, Paper, Typography } from "@mui/material";
import { useDroppable } from "@dnd-kit/core";
import type { ScheduleLine, DaySchedule } from "../types";
import { LINE_TYPE_COLORS } from "../types";
import { PilotItem } from "./PilotItem";
import { AddLineMenu } from "./AddLineMenu";
import { selectDaySchedules } from "../store/selectors";
import { useAppSelector } from "../store/hooks";

interface LineProps {
  line: ScheduleLine;
}

const Line = function Line({ line }: LineProps) {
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
};

// Wrapping the component in memo to prevent unnecessary rerenders
const DayColumnHeader = memo(function DayColumnHeader({
  weekDay,
  weekDate,
}: {
  weekDay: string;
  weekDate: string;
}) {
  return (
    <Box sx={{ padding: "16px", paddingBottom: "8px" }}>
      <Typography variant="h6" sx={{ color: "white", marginBottom: "4px" }}>
        {weekDay}
      </Typography>
      <Typography variant="body2" sx={{ color: "text.secondary" }}>
        {weekDate}
      </Typography>
    </Box>
  );
});

interface DayColumnProps {
  daySchedule: DaySchedule;
  dayIndex: number;
}

// Wrapping the component in memo to prevent unnecessary rerenders
const DayColumn = memo(function DayColumn({
  daySchedule,
  dayIndex,
}: DayColumnProps) {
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
      <DayColumnHeader weekDay={daySchedule.day} weekDate={daySchedule.date} />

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
          <AddLineMenu dayIndex={dayIndex} />
        </Box>
      </Box>
    </Box>
  );
});

// Making the Selector specific to the component and bringing it down
export const ScheduleLines = function ScheduleLines() {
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
        />
      ))}
    </Box>
  );
};
