import React from "react";

import { Typography } from "@mui/material";
export function HelpBody({ sx, children }) {
  return (
    <Typography variant="body1" color="text.primary" sx={{ ...sx }}>
      {children}
    </Typography>
  );
}
