import React from "react";
import { Box, Checkbox, Stack, Typography } from "@mui/material";

function Card(props) {
  const { children, ...other } = props;
  return (
    <Stack
      direction={"row"}
      gap={2}
      sx={{
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%",
        height: "100%",
        ...(other.sx || {}),
      }}
      {...other}
    >
      {children}
    </Stack>
  );
}

function CardTitle(props) {
  const { children, params, ...other } = props;
  return (
    <Box>
      <Typography
        style={{
          color: "inherit",
          width: "100%",
          display: "block",
          fontWeight: "500",
          fontFamily: "poppins",
        }}
        {...other}
      >
        {children}
      </Typography>
    </Box>
  );
}
function CardContent(props) {
  const { children, ...other } = props;
  return (
    <Stack
      gap={0.25}
      sx={{ flexGrow: 1, paddingLeft: 1, ...(other.sx || {}) }}
      {...other}
    >
      {children}
    </Stack>
  );
}

//List cell for the NanoEdit DataGrid that displays the sequence name and date
//This is used in the NanoEditDataGrid component to render each row of the grid

export function NanoEditListCell(props) {
  const { ...params } = props;
  return (
    <Card>
      <CardContent>
        <Checkbox></Checkbox>
        <CardTitle params={params}>{params.row.name}</CardTitle>
        {console.log(params)}
      </CardContent>
    </Card>
  );
}
