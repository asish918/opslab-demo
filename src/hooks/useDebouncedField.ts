import { useRef, useEffect, useCallback } from "react";

/**
 * Custom hook for debounced field updates using refs.
 * 
 * @param fieldName - The name/identifier of the field
 * @param currentValue - The current value from external state (e.g., Redux)
 * @param onUpdate - Callback function to update the field value
 * @param debounceMs - Debounce delay in milliseconds (default: 500)
 * @returns Object containing inputRef and handleChange function
 */
export function useDebouncedField<T extends string = string>(
  fieldName: T,
  currentValue: string | undefined,
  onUpdate: (field: T, value: string) => void,
  debounceMs: number = 500
) {
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sync ref value when Redux state changes externally
  useEffect(() => {
    if (inputRef.current && currentValue !== undefined) {
      inputRef.current.value = currentValue || "";
    }
  }, [currentValue]);

  // Handle change with debounce
  const handleChange = useCallback(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    debounceTimerRef.current = setTimeout(() => {
      const value = inputRef.current?.value || "";
      onUpdate(fieldName, value);
    }, debounceMs);
  }, [fieldName, onUpdate, debounceMs]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  return { inputRef, handleChange };
}

