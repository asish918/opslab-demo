import { useState, memo, useCallback } from "react";
import { Box, Paper, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import type { LineType } from "../types";
import { LINE_TYPE_COLORS } from "../types";
import { useAppDispatch } from "../store/hooks";
import { addLine } from "../store/slices/appSlice";

interface AddLineMenuProps {
  dayIndex: number;
}

const LINE_TYPES: LineType[] = ["Fly", "Sim", "Duty", "Ground"];

export const AddLineMenu = memo(function AddLineMenu({
  dayIndex,
}: AddLineMenuProps) {
  const dispatch = useAppDispatch();
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
  }, []);

  const handleLineClick = useCallback(
    (type: LineType) => {
      dispatch(addLine({ dayIndex, type }));
      setIsHovered(false);
    },
    [dispatch, dayIndex]
  );

  return (
    <Box
      sx={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "32px",
          height: "32px",
          borderRadius: "50%",
          backgroundColor: "#616161",
          cursor: "pointer",
          transition: "all 0.2s",
          flexShrink: 0,
          "&:hover": {
            backgroundColor: "#757575",
          },
        }}
      >
        <AddIcon sx={{ color: "white", fontSize: "20px" }} />
      </Box>

      {isHovered && (
        <Paper
          sx={{
            position: "absolute",
            left: "400%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            display: "flex",
            gap: "8px",
            padding: "8px",
            backgroundColor: "#424242",
            border: "1px solid #616161",
            borderRadius: "4px",
            zIndex: 1000,
            whiteSpace: "nowrap",
            animation: "slideInUp 0.2s ease-out",
            "@keyframes slideInUp": {
              from: {
                opacity: 0,
                transform: "translate(-50%, -50%) translateY(10px)",
              },
              to: {
                opacity: 1,
                transform: "translate(-50%, -50%) translateY(0)",
              },
            },
          }}
          onMouseEnter={handleMouseEnter}
        >
          {LINE_TYPES.map((type) => (
            <Box
              key={type}
              onClick={() => handleLineClick(type)}
              sx={{
                padding: "8px 16px",
                backgroundColor: LINE_TYPE_COLORS[type],
                color: "white",
                borderRadius: "4px",
                cursor: "pointer",
                transition: "all 0.2s",
                "&:hover": {
                  opacity: 0.9,
                  transform: "scale(1.05)",
                },
              }}
            >
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                {type}
              </Typography>
            </Box>
          ))}
        </Paper>
      )}
    </Box>
  );
});
