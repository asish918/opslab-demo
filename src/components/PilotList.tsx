import { memo, useRef } from "react";
import { Box, Button, TextField } from "@mui/material";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { shallowEqual } from "react-redux";
import { useAppSelector, useAppDispatch } from "../store/hooks";
import { selectFilteredPilots } from "../store/selectors";
import { setAppliedSearchQuery } from "../store/slices/appSlice";
import type { Pilot } from "../types";

interface PilotItemProps {
  pilot: Pilot;
}

const PilotItem = memo(function PilotItem({ pilot }: PilotItemProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: pilot.id,
      data: {
        type: "pilot",
        pilot,
      },
    });

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.5 : 1,
  };

  const colorMap = {
    purple: "#9c27b0",
    green: "#4caf50",
  };

  return (
    <Button
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      sx={{
        width: "100%",
        justifyContent: "flex-start",
        backgroundColor: colorMap[pilot.color],
        color: "white",
        textTransform: "none",
        padding: "8px 16px",
        marginBottom: "4px",
        borderRadius: "4px",
        "&:hover": {
          backgroundColor: colorMap[pilot.color],
          opacity: 0.9,
        },
      }}
    >
      <span>{pilot.name}</span>
    </Button>
  );
});

const SearchBar = memo(function SearchBar() {
  const dispatch = useAppDispatch();
  const inputRef = useRef<HTMLInputElement>(null);

  // Use useRef to get the value of the input field
  // instead of useState to avoid re-rendering the component when the value changes
  const handleSearch = () => {
    const searchInput = inputRef.current?.value || "";
    dispatch(setAppliedSearchQuery(searchInput));
  };

  return (
    <Box sx={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
      <TextField
        inputRef={inputRef}
        placeholder="Search pilots..."
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSearch();
          }
        }}
        sx={{
          flex: 1,
          "& .MuiOutlinedInput-root": {
            backgroundColor: "#303030",
            color: "white",
            "& fieldset": {
              borderColor: "#616161",
            },
            "&:hover fieldset": {
              borderColor: "#9e9e9e",
            },
            "&.Mui-focused fieldset": {
              borderColor: "#9c27b0",
            },
          },
          "& .MuiInputBase-input": {
            color: "white",
          },
          "& .MuiInputBase-input::placeholder": {
            color: "#9e9e9e",
            opacity: 1,
          },
        }}
      />
      <Button
        variant="contained"
        onClick={handleSearch}
        sx={{
          backgroundColor: "#616161",
          color: "white",
          "&:hover": {
            backgroundColor: "#757575",
          },
        }}
      >
        Search
      </Button>
    </Box>
  );
});

export const PilotList = () => {
  const filteredPilots = useAppSelector(selectFilteredPilots, shallowEqual);

  return (
    <Box
      sx={{
        width: "300px",
        height: "100vh",
        backgroundColor: "#424242",
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        borderRight: "1px solid #616161",
      }}
    >
      <SearchBar />
      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
        }}
      >
        {filteredPilots.map((pilot) => (
          <PilotItem key={pilot.id} pilot={pilot} />
        ))}
      </Box>
    </Box>
  );
};
