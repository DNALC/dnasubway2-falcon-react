import { Stack } from "@mui/material";
import React from "react";

export function HelpList({ children, type="disc" }) {
  return (
    <Stack component="ul" gap={2} sx={{ mb: 0, listStyleType: type }}>
      {children}
    </Stack>
  );
}
