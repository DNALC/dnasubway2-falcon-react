import { Stack, Typography } from "@mui/material";
import React from "react";
//import { medGrey } from "../BlueLine/components/Colors";
import { offWhite } from "../BlueLine/components/Colors";
//import { Outlet } from "react-router-dom";

export function CreateProjectContainer({ children }) {
  return (
    <Stack height={"100%"}>
      <Stack
        sx={{ backgroundColor: offWhite, p: 2, mb: 2, alignItems: "center" }}
      >
        <Typography variant="h5" sx={{ fontWeight: 500, lineHeight: 1.5 }}>
          Create Project
        </Typography>
      </Stack>
      {children}
    </Stack>
  );
}
