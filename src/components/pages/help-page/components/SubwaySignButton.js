import { KeyboardArrowRight, TransitEnterexit } from "@mui/icons-material";
import { Box, Button, ButtonBase, Stack } from "@mui/material";
import React from "react";

export default function SubwaySignButton(props) {
  const { onClick, text, disabled = false } = props;
  return (
    <ButtonBase
      onClick={onClick}
      disabled={disabled}
      className="py-0 my-0 mb-0 flex-fill"
      sx={{ maxWidth: "400px" }}
    >
      <div
        className="py-1 bg-1100 text-200 flex-fill"
        style={{ width: "100%", borderRadius: 2 }}
      >
        <div className="my-1 bg-100" style={{ height: "1px" }}></div>
        <Stack direction="row">
          <div className="h3 mx-3 my-1 text-white">{text}</div>
        </Stack>
      </div>
    </ButtonBase>
  );
}
