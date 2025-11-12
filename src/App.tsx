import { useCallback } from "react";
import { Box } from "@mui/material";
import { DndContext, DragOverlay, closestCenter } from "@dnd-kit/core";
import type { DragEndEvent, DragStartEvent } from "@dnd-kit/core";
import { PilotList } from "./components/PilotList";
import { ScheduleLines } from "./components/ScheduleLines";
import { useAppSelector, useAppDispatch } from "./store/hooks";
import { selectActivePilot, selectAppState } from "./store/selectors";
import { setActiveId, movePilotToLine } from "./store/slices/appSlice";

function App() {
  const dispatch = useAppDispatch();

  // !! Subscribing to the entire state at the parent level !!
  const appState = useAppSelector(selectAppState);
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

      // Check if dropping on a line
      if (lineId.startsWith("line-")) {
        dispatch(movePilotToLine({ pilotId, lineId }));
      }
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
        <PilotList />
        <ScheduleLines daySchedules={appState.daySchedules} />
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
