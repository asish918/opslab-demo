import { memo, useCallback } from "react";
import { Box, Button, TextField } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { updatePilotFields } from "../store/slices/appSlice";
import { selectScheduledPilotById, selectPilots } from "../store/selectors";
import { useDebouncedField } from "../hooks/useDebouncedField";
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

type FieldName = "startTime" | "endTime" | "remarks";

interface FieldConfig {
  name: FieldName;
  placeholder: string;
  type?: "number" | "text";
  textAlign?: "center" | "left";
  borderRight?: string | ((lineType?: LineType) => string);
}

export const PilotItem = memo(function PilotItem({
  pilotId,
  lineId,
  compact = false,
  lineType,
}: PilotItemProps) {
  const dispatch = useAppDispatch();
  const scheduledPilot = useAppSelector(
    selectScheduledPilotById(lineId, pilotId)
  );
  const pilots = useAppSelector(selectPilots);
  const basePilot = pilots.find((p) => p.id === pilotId);

  const handleFieldUpdate = useCallback(
    (field: FieldName, value: string) => {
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

  // Use the custom hook for each field
  const startTimeField = useDebouncedField(
    "startTime",
    scheduledPilot.startTime,
    handleFieldUpdate
  );
  const endTimeField = useDebouncedField(
    "endTime",
    scheduledPilot.endTime,
    handleFieldUpdate
  );
  const remarksField = useDebouncedField(
    "remarks",
    scheduledPilot.remarks,
    handleFieldUpdate
  );

  // Field configurations
  const fieldConfigs: FieldConfig[] = [
    {
      name: "startTime",
      placeholder: "0000",
      type: "number",
      textAlign: "center",
      borderRight: "1px solid #616161",
    },
    {
      name: "endTime",
      placeholder: "0000",
      type: "number",
      textAlign: "center",
      borderRight: "1px solid #616161",
    },
    {
      name: "remarks",
      placeholder: "",
      type: "text",
      textAlign: "left",
      borderRight: (lt) =>
        lt ? `1px solid ${LINE_TYPE_COLORS[lt]}` : "1px solid #616161",
    },
  ];

  const fieldHooks = {
    startTime: startTimeField,
    endTime: endTimeField,
    remarks: remarksField,
  };

  const fieldValues = {
    startTime: scheduledPilot.startTime,
    endTime: scheduledPilot.endTime,
    remarks: scheduledPilot.remarks,
  };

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
            backgroundColor: colorMap[basePilot!.color],
            color: "white",
            padding: "4px 12px",
            fontSize: "0.875rem",
            minWidth: "150px",
            borderRight: "1px solid #616161",
          }}
        >
          <span>{basePilot!.name}</span>
        </Box>

        {fieldConfigs.map((config) => {
          const fieldHook = fieldHooks[config.name];
          const fieldValue = fieldValues[config.name];
          const borderRight =
            typeof config.borderRight === "function"
              ? config.borderRight(lineType)
              : config.borderRight;

          return (
            <TextField
              key={config.name}
              inputRef={fieldHook.inputRef}
              defaultValue={fieldValue || ""}
              onChange={fieldHook.handleChange}
              placeholder={config.placeholder}
              type={config.type}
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
                      textAlign: config.textAlign,
                    },
                  },
                },
              }}
              sx={{
                flex: 1,
                backgroundColor: "#424242",
                borderRight,
                "& .MuiInputBase-root": {
                  height: "100%",
                },
                "& input": {
                  color: "white",
                  ...(config.textAlign === "center" && {
                    "&::placeholder": {
                      color: "#9e9e9e",
                      opacity: 1,
                    },
                  }),
                },
              }}
            />
          );
        })}
      </Box>
    );
  }

  if (compact) {
    return (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          backgroundColor: colorMap[basePilot!.color],
          color: "white",
          padding: "4px 8px",
          borderRadius: "4px",
          fontSize: "0.875rem",
        }}
      >
        <span>{basePilot!.name}</span>
      </Box>
    );
  }

  return (
    <Button
      sx={{
        width: "100%",
        justifyContent: "flex-start",
        backgroundColor: colorMap[basePilot!.color],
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
          backgroundColor: colorMap[basePilot!.color],
          opacity: 0.9,
        },
      }}
    >
      <span>{basePilot!.name}</span>
    </Button>
  );
});
