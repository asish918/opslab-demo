import { useCallback, memo } from "react";
import { Box, Button, TextField } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { updatePilotFields } from "../store/slices/appSlice";
import { selectScheduledPilotById, selectPilots } from "../store/selectors";
import type { LineType } from "../types";
import { LINE_TYPE_COLORS } from "../types";

interface PilotItemProps {
  pilotId: string;
  lineId: string;
  compact?: boolean;
  lineType?: LineType;
}

const colorMap = {
  purple: "#9c27b0",
  green: "#4caf50",
} as const;

export const PilotItem = memo(function PilotItem({
  pilotId,
  lineId,
  compact = false,
  lineType,
}: PilotItemProps) {
  const dispatch = useAppDispatch();
  const scheduledPilot = useAppSelector(selectScheduledPilotById(lineId, pilotId));
  const pilots = useAppSelector(selectPilots);
  const basePilot = pilots.find((p) => p.id === pilotId);

  // If we don't have the scheduled pilot or base pilot, return null
  if (!scheduledPilot || !basePilot) return null;

  const handleFieldChange = useCallback(
    (field: "startTime" | "endTime" | "remarks", value: string) => {
      if (lineId) {
        dispatch(
          updatePilotFields({
            pilotId: pilotId,
            lineId,
            fields: { [field]: value },
          })
        );
      }
    },
    [dispatch, pilotId, lineId]
  );

  const handleStartTimeChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      handleFieldChange("startTime", e.target.value);
    },
    [handleFieldChange]
  );

  const handleEndTimeChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      handleFieldChange("endTime", e.target.value);
    },
    [handleFieldChange]
  );

  const handleRemarksChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      handleFieldChange("remarks", e.target.value);
    },
    [handleFieldChange]
  );

  if (compact && lineId) {
    return (
      <Box
        sx={{
          display: "flex",
          alignItems: "stretch",
          border: "1px solid #616161",
          borderRadius: "4px",
          overflow: "hidden",
          minHeight: "32px",
        }}
      >
        {/* Pilot name cell */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            backgroundColor: colorMap[basePilot.color],
            color: "white",
            padding: "4px 12px",
            fontSize: "0.875rem",
            minWidth: "150px",
            borderRight: "1px solid #616161",
          }}
        >
          <span>{basePilot.name}</span>
        </Box>

        {/* Start Time input */}
        <TextField
          value={scheduledPilot.startTime || ""}
          onChange={handleStartTimeChange}
          placeholder="0000"
          type="number"
          variant="standard"
          slotProps={{
            input: {
              disableUnderline: true,
              sx: {
                color: "white",
                fontSize: "0.875rem",
                padding: "4px 8px",
                height: "100%",
                "& input": {
                  padding: 0,
                  textAlign: "center",
                },
              },
            },
          }}
          sx={{
            flex: 1,
            backgroundColor: "#424242",
            borderRight: "1px solid #616161",
            "& .MuiInputBase-root": {
              height: "100%",
            },
            "& input": {
              color: "white",
              "&::placeholder": {
                color: "#9e9e9e",
                opacity: 1,
              },
            },
          }}
        />

        {/* End Time input */}
        <TextField
          value={scheduledPilot.endTime || ""}
          onChange={handleEndTimeChange}
          placeholder="0000"
          type="number"
          variant="standard"
          slotProps={{
            input: {
              disableUnderline: true,
              sx: {
                color: "white",
                fontSize: "0.875rem",
                padding: "4px 8px",
                height: "100%",
                "& input": {
                  padding: 0,
                  textAlign: "center",
                },
              },
            },
          }}
          sx={{
            flex: 1,
            backgroundColor: "#424242",
            borderRight: "1px solid #616161",
            "& .MuiInputBase-root": {
              height: "100%",
            },
            "& input": {
              color: "white",
              "&::placeholder": {
                color: "#9e9e9e",
                opacity: 1,
              },
            },
          }}
        />

        {/* Remarks input */}
        <TextField
          value={scheduledPilot.remarks || ""}
          onChange={handleRemarksChange}
          placeholder=""
          variant="standard"
          slotProps={{
            input: {
              disableUnderline: true,
              sx: {
                color: "white",
                fontSize: "0.875rem",
                padding: "4px 8px",
                height: "100%",
                "& input": {
                  padding: 0,
                },
              },
            },
          }}
          sx={{
            flex: 1,
            backgroundColor: "#424242",
            borderRight: lineType
              ? `1px solid ${LINE_TYPE_COLORS[lineType]}`
              : "1px solid #616161",
            "& .MuiInputBase-root": {
              height: "100%",
            },
            "& input": {
              color: "white",
            },
          }}
        />
      </Box>
    );
  }

  if (compact) {
    return (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          backgroundColor: colorMap[basePilot.color],
          color: "white",
          padding: "4px 8px",
          borderRadius: "4px",
          fontSize: "0.875rem",
        }}
      >
        <span>{basePilot.name}</span>
      </Box>
    );
  }

  return (
    <Button
      sx={{
        width: "100%",
        justifyContent: "flex-start",
        backgroundColor: colorMap[basePilot.color],
        color: "white",
        textTransform: "none",
        padding: "8px 16px",
        marginBottom: "4px",
        borderRadius: "4px",
        cursor: "grab",
        "&:active": {
          cursor: "grabbing",
        },
        "&:hover": {
          backgroundColor: colorMap[basePilot.color],
          opacity: 0.9,
        },
      }}
    >
      <span>{basePilot.name}</span>
    </Button>
  );
});
