import { InfoOutlined } from "@mui/icons-material";
import { FormHelperText, Stack } from "@mui/material";
import { Icon } from "components/pages/Icons";
import React from "react";
import { textSecondary } from "./Colors";
/**
 * InfoAlert component displays an informational alert with an icon and custom message.
 * Used to display important information for steps (ex. 'MUSCCLE alignment must be completed in order to run PHYLIP')
 *
 * @component
 */

export default function InfoAlert({ children }) {
  return (
    <Stack direction="row" gap={1} my={1} alignItems={"center"}>
      <Icon icon={"info"} color={"action"}></Icon>
      <FormHelperText
        sx={{
          fontFamily: "poppins",
          fontSize: ".85em",
          mt: 0,
          fontWeight: "500",
          color: textSecondary,
        }}
      >
        {children}
      </FormHelperText>
    </Stack>
  );
}
