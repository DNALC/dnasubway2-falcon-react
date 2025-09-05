import { Box, FormHelperText, styled, Typography } from "@mui/material";
import React from "react";
const StyledSelectLabel = styled(FormHelperText)(({ theme }) => ({
  fontFamily: "poppins",
  color: "rgb(52, 64, 80)",
  fontWeight: "500",
  fontSize: ".9em",
}));
function Required(required) {
  return (
    <Box>
      <Typography>
        <sup>*required</sup>
      </Typography>
    </Box>
  );
}
//Label that goes on top of the select dropdown
export default function SelectLabel({ children, required }) {
  return <StyledSelectLabel>{children}</StyledSelectLabel>;
}
