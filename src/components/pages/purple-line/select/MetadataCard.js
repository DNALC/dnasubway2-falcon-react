import React from "react";
import ContentCard from "../ContentCard";
import { Box, Button, Stack, Typography } from "@mui/material";

const buttons = [
  {
    name: "Select Metadata",
    onClick: () => {
      alert("Select Metadata");
    },
  },
  {
    name: "Select Metadata 2",
    onClick: () => {
      alert("Select Metadata 2");
    },
  },
  {
    name: "Select Metadata 3",
    onClick: () => {
      alert("Select Metadata 3");
    },
  },
];

export default function MetadataCard() {
  return <ContentCard title="Create Metadata" content={<Content />} />;
}
function Content() {
  return (
    <Stack gap={2} direction={"row"}>
      {buttons.map((button) => (
        <Box key={button.name}>
          <Button onClick={button.onClick} disabled={true}>
            {button.name}
          </Button>
        </Box>
      ))}
    </Stack>
  );
}
