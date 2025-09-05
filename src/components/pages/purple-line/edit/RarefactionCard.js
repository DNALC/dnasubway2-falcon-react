import React, { Fragment } from "react";
import ContentCard from "../ContentCard";
import { Box, Button, Stack, TextField, Typography } from "@mui/material";
import { InfoBody, InfoHeader } from "components/pages/InfoDrawer";
import SelectLabel from "components/pages/BlueLine/components/SelectLabel";

export default function RarefactionCard() {
  return (
    <ContentCard
      title="Alpha Rarefaction"
      content={<Content />}
      infoDrawer={{ title: "Alpha Rarefaction", body: <InfoDrawer /> }}
    />
  );
}
function Content() {
  return (
    <Stack gap={2}>
      <Box>
        <NewJob />
      </Box>
    </Stack>
  );
}
function NewJob() {
  return (
    <Stack gap={2}>
      <Stack>
        <Typography variant="subtitle1" fontWeight={600}>
          Enter Rarefaction Depth
        </Typography>
        <Stack direction="row" gap={2} flexWrap={"wrap"}>
          <Box maxWidth={"200px"}>
            <TextField
              label="Max. Depth"
              variant="standard"
              fullWidth={false}
              slots={{ inputLabel: SelectLabel }}
              slotProps={{ input: { min: 0 }, inputLabel: { shrink: true } }}
              defaultValue={0}
            />
          </Box>
          <Box maxWidth={"200px"}>
            <TextField
              label="Min. Depth"
              variant="standard"
              fullWidth={false}
              slots={{ inputLabel: SelectLabel }}
              slotProps={{ input: { min: 0 }, inputLabel: { shrink: true } }}
              defaultValue={0}
            />
          </Box>
        </Stack>
      </Stack>
      <Box>
        <Button>Submit Job</Button>
      </Box>
    </Stack>
  );
}
function InfoDrawer() {
  return (
    <Fragment>
      <Stack gap={2}>
        <InfoHeader>Alpha Rarefaction</InfoHeader>
        <InfoBody>
          If you have more than one, choose a trim job to perform alpha
          rarefaction on from the tabs to the left. Designate the minimum and
          maximum rarefaction depth. Then click "Submit job". A minimum value
          should be set at 1. The maximum value is specific to your data set,
          but cannot exceed 100000. To determine what the maximum value should
          be set to, open the "Trim Table" from the "DADA2" step. You may not
          choose value that is greater than the maximum frequency per sample. In
          general, choosing a value that is somewhere around the median
          frequency seems to work well, but you may want to increase that value
          if the lines in the resulting rarefaction plot don't appear to be
          leveling out, or decrease that value if you seem to be losing many of
          your samples due to low total frequencies closer to the minimum
          sampling depth than the maximum sampling depth.
          <br />
          You can then explore alpha diversity as a function of sampling depth.
        </InfoBody>
      </Stack>
    </Fragment>
  );
}
