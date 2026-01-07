import { Stack } from "@mui/material";
import React from "react";

export function HelpOrderedList({ children, type="1" }) {
  const listStyleMap = {
    "1": "decimal",       // 1, 2, 3
    "a": "lower-alpha",   // a, b, c
    "A": "upper-alpha",   // A, B, C
    "i": "lower-roman",   // i, ii, iii
    "I": "upper-roman",   // I, II, III
  };
  return (
    <Stack component="ol" gap={2} sx={{ mb: 0, listStyleType: listStyleMap[type] || "decimal" }}>
      {children}
    </Stack>
  );
}
