import { Box, Button, Stack, TextField, Typography } from "@mui/material";
import ContentCard from "../ContentCard";
import { Fragment } from "react";
import { InfoBody, InfoHeader } from "components/pages/InfoDrawer";
import SelectLabel from "components/pages/BlueLine/components/SelectLabel";

export default function DemultiplexCard() {
  return (
    <ContentCard
      title="Demultiplex"
      content={<Content />}
      infoDrawer={{ title: "Demultiplexing", body: <InfoDrawer /> }}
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
        <SelectLabel>
          Enter the number of random sequences to sample for quality control
          (1000 is recommended)
        </SelectLabel>

        <Box maxWidth={"200px"}>
          <TextField
            label=""
            variant="standard"
            fullWidth={false}
            slots={{ inputLabel: SelectLabel }}
            slotProps={{ input: { min: 0 }, inputLabel: { shrink: true } }}
            defaultValue={1000}
          />
        </Box>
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
        <InfoHeader>Demultiplexing</InfoHeader>
        <InfoBody>
          At this step, reads will be grouped according to the sample metadata.
          This includes separating reads according to their index sequences if
          this was not done prior to running the Purple Line. For demultiplexing
          based on index sequences, the index sequences must be defined in the
          metadata file. For sequences that were demultiplexed outside the
          Purple Line (with sequence files for each sample), this step maps
          sample information to sequence files. Sequence quality is also checked
          at this point. In 'Random sequences to sample for QC', enter a value
          (1000 is recommended), then click Demux reads to demultiplex your
          sample reads. When demultiplexing is complete, a file (.qzv) will be
          generated that summarizes data about your samples and sequence
          quality. Click the Demultiplexing Summary link to view a sequence
          counts and a visualization of sequence quality for the sampled
          sequences.
        </InfoBody>
        <InfoBody>
          Sequence quality is also checked at this point. In 'Random sequences
          to sample for QC', enter a value (1000 is recommended), then click
          Demux reads to demultiplex your sample reads. When demultiplexing is
          complete, a file (.qzv) will be generated that summarizes data about
          your samples and sequence quality. Click the Demultiplexing Summary
          link to view a sequence counts and a visualization of sequence quality
          for the sampled sequences.
        </InfoBody>
        <InfoBody>
          <strong>Note:</strong>
          <br />
          Even if your files were previously demultiplexed (as will usually be
          the case with Illumina data) you must still complete this step to have
          your sequence files appropriately associated with metadata.
        </InfoBody>
      </Stack>
    </Fragment>
  );
}
