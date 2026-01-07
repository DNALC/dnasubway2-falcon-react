import React from "react";
import { Stack, Typography } from "@mui/material";

export function HelpSubsection({ title, children, id }) {
  return (
    <Stack gap={2} sx={{ mb: 2 }} {...(id ? { id } : {})}>
      <Typography variant="h6" fontWeight={500} sx={{ color: "primary.main" }}>
        {title}
      </Typography>
      <Stack gap={2}>{children}</Stack>
    </Stack>
  );
}
