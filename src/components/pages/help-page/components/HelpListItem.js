import React from "react";

import { Typography } from "@mui/material";
export function HelpListItem({ children }) {
  return (
    <Typography component={"li"} variant="body1" color="text.primary" sx={{}}>
      {children}
    </Typography>
  );
}
