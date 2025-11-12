import { memo } from "react";
import { Box, Paper, Typography } from "@mui/material";
import { useDroppable } from "@dnd-kit/core";
import { LINE_TYPE_COLORS } from "../types";
import { PilotItem } from "./PilotItem";
import { AddLineMenu } from "./AddLineMenu";
import {
  selectDayScheduleIds,
  selectLineIdsByDayId,
  selectLineById,
  selectDayScheduleHeader,
  selectPilotIdsByLineId,
} from "../store/selectors";
import { useAppSelector } from "../store/hooks";
import { shallowEqual } from "react-redux";

interface LineProps {
  lineId: string;
}

const Line = memo(function Line({ lineId }: LineProps) {
  const line = useAppSelector(selectLineById(lineId));
  // Similar to DayColumn, we use IDs to render the parent list and fetch individual pilot details inside the component
  const pilotIds = useAppSelector(selectPilotIdsByLineId(lineId));
  const { setNodeRef, isOver } = useDroppable({
    id: lineId,
    data: {
      type: "line",
      line,
    },
  });

  if (!line) return null;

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
        {pilotIds.length === 0 ? (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ fontStyle: "italic" }}
          >
            Drop pilots here
          </Typography>
        ) : (
          pilotIds.map((pilotId) => (
            <PilotItem
              key={pilotId}
              pilotId={pilotId}
              lineId={lineId}
              compact
              lineType={line.type}
            />
          ))
        )}
      </Box>
    </Paper>
  );
});

// Wrapping the component in memo to prevent unnecessary rerenders
const DayColumnHeader = memo(function DayColumnHeader({
  dayId,
}: {
  dayId: string;
}) {
  const headerData = useAppSelector(
    selectDayScheduleHeader(dayId),
    shallowEqual
  );

  if (!headerData) return null;

  return (
    <Box sx={{ padding: "16px", paddingBottom: "8px" }}>
      <Typography variant="h6" sx={{ color: "white", marginBottom: "4px" }}>
        {headerData.day}
      </Typography>
      <Typography variant="body2" sx={{ color: "text.secondary" }}>
        {headerData.date}
      </Typography>
    </Box>
  );
});

interface DayColumnProps {
  dayId: string;
}

// Wrapping the component in memo to prevent unnecessary rerenders
const DayColumn = memo(function DayColumn({ dayId }: DayColumnProps) {
  // Similar to ScheduleLines, we use IDs to render the parent list and fetch individual line details inside
  // the component
  const lineIds = useAppSelector(selectLineIdsByDayId(dayId));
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
      <DayColumnHeader dayId={dayId} />

      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          padding: "0 16px",
          paddingBottom: "16px",
        }}
      >
        {lineIds.map((lineId) => (
          <Line key={lineId} lineId={lineId as string} />
        ))}

        <Box sx={{ marginTop: "8px" }}>
          <AddLineMenu dayId={dayId} />
        </Box>
      </Box>
    </Box>
  );
});

// Making the Selector specific to the component and bringing it down
export const ScheduleLines = function ScheduleLines() {
  // Use IDs to render the parent list and fetch individual day schedules inside the columns
  const dayScheduleIds = useAppSelector(selectDayScheduleIds);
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
      {dayScheduleIds.map((dayId) => (
        <DayColumn key={dayId} dayId={dayId as string} />
      ))}
    </Box>
  );
};
