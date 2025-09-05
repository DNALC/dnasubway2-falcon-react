import { Stack } from "@mui/material";
import { InfoBody, InfoHeader } from "components/pages/InfoDrawer";
import React, { Fragment } from "react";

// Drawer that opens with information about MUSCLE
export default function MuscleInfo() {
  return (
    <Fragment>
      <Stack gap={2}>
        <InfoHeader>MUSCLE</InfoHeader>
        <InfoBody>
          MUSCLE (Multiple Sequence Comparison by Log-Expectation) is a multiple
          sequence alignment program that aligns two or more sequences in a
          manner that produces the fewest gaps.
        </InfoBody>
      </Stack>
    </Fragment>
  );
}
