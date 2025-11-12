import { useCallback } from "react";
import { Box } from "@mui/material";
import { DndContext, DragOverlay, closestCenter } from "@dnd-kit/core";
import type { DragEndEvent, DragStartEvent } from "@dnd-kit/core";
import { PilotList } from "./components/PilotList";
import { ScheduleLines } from "./components/ScheduleLines";
import { useAppSelector, useAppDispatch } from "./store/hooks";
import {
  selectPilots,
  selectDaySchedules,
  selectActivePilot,
} from "./store/selectors";
import {
  setActiveId,
  addLine,
  movePilotToLine,
} from "./store/slices/appSlice";
import type { LineType } from "./types";

function App() {
  const dispatch = useAppDispatch();
  const pilots = useAppSelector(selectPilots);
  const daySchedules = useAppSelector(selectDaySchedules);
  const activePilot = useAppSelector(selectActivePilot);

  const handleDragStart = useCallback(
    (event: DragStartEvent) => {
      dispatch(setActiveId(event.active.id as string));
    },
    [dispatch]
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      dispatch(setActiveId(null));

      if (!over) return;

      const pilotId = active.id as string;
      const lineId = over.id as string;

      // Find the pilot being dragged
      const pilot = pilots.find((p) => p.id === pilotId);
      if (!pilot) return;

      // Check if dropping on a line
      if (lineId.startsWith("line-")) {
        dispatch(movePilotToLine({ pilotId, lineId, pilot }));
      }
    },
    [dispatch, pilots]
  );

  const handleAddLine = useCallback(
    (dayIndex: number, type: LineType) => {
      dispatch(addLine({ dayIndex, type }));
    },
    [dispatch]
  );

  return (
    <DndContext
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <Box
        sx={{
          display: "flex",
          height: "100vh",
          backgroundColor: "#303030",
          overflow: "hidden",
        }}
      >
        <PilotList pilots={pilots} daySchedules={daySchedules} />
        <ScheduleLines daySchedules={daySchedules} pilots={pilots} onAddLine={handleAddLine} />
      </Box>
      <DragOverlay>
        {activePilot ? (
          <Box
            sx={{
              padding: "8px 16px",
              backgroundColor:
                activePilot.color === "purple" ? "#9c27b0" : "#4caf50",
              color: "white",
              borderRadius: "4px",
              opacity: 0.8,
            }}
          >
            {activePilot.name}
          </Box>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}

export default App;
