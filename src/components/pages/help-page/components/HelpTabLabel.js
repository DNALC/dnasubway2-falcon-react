import React from "react";
import { Typography, Box } from "@mui/material";

export function HelpTabLabel({ heading }) {
  return (
    <Box>
      {heading && (
        <Typography variant="h6" mb={2} pl={2} className="py-1 bg-1100 text-200 flex-fill" sx={{borderRadius: "2px", fontSize: "1.73rem"}}>
          {heading}
        </Typography>
      )}
    </Box>
  );
}
