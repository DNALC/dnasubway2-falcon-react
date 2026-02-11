import React from "react";

import { Typography } from "@mui/material";
export function HelpListItem({ children, noBullet=0 }) {
  return (
    <Typography component={"li"} variant="body1" color="text.primary" sx={{listStyleType: noBullet ? "none" : "initial"}}>
      {children}
    </Typography>
  );
}
