import {
  Button,
  Box,
  Stack,
  TextField,
  //MenuItem,
  //Typography,
} from "@mui/material";
import ContentCard from "../ContentCard";
import { Fragment, useRef } from "react";
import { InfoBody, InfoHeader } from "components/pages/InfoDrawer";
import SelectLabel from "components/pages/BlueLine/components/SelectLabel";
import Select from "react-select";
//import { validate } from "uuid";
import { darkBlue } from "components/pages/BlueLine/components/Colors";

export default function TrimCard() {
  return (
    <ContentCard
      title="Trim with DADA2"
      content={<Content />}
      infoDrawer={{ title: "Trim (DADA2)", body: <InfoDrawer /> }}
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

function InfoDrawer() {
  return (
    <Fragment>
      <Stack gap={2}>
        <InfoHeader>Trim with DADA2</InfoHeader>
        <InfoBody>
          DADA2 is a pipeline for detecting and correcting Illumina amplicon
          sequence data. This quality control process also filters phiX reads
          (commonly added to amplicon sequencing to improve results) and
          chimeric reads from the data.
        </InfoBody>
        {/* <InfoBody>
          The DADA2 algorithm models and corrects Illumina-sequenced amplicon
          errors. It is more accurate than traditional quality filtering
          approaches, allowing you to distinguish sequence errors from real
          biological variation. DADA2 also identifies and removes chimeric
          sequences that can arise during PCR amplification.
        </InfoBody> */}
        <InfoBody>
          Single end reads require two parameters that are used in quality
          filtering: trimLeft, which trims off a number of bases from the start
          of each sequence, and truncLen, which truncates each sequence to a
          specific length. This allows you to remove low quality regions or
          unwanted sequence from the ends of reads. Paired end reads need
          different values for the forward and reverse reads. To determine what
          values to pass for these parameters, you should review the Interactive
          Quality Plot tab in the Demultiplexing Results that were generated
          during the Demultiplex step. There is only one plot for single read
          data, but paired end experiments have plots for both forward and
          reverse reads. Trimming is difficult to optimize and you may have to
          try different parameters for trimming to balance getting enough
          sequence length while maintaining sequence quality.
        </InfoBody>
        <InfoBody>
          Determine if the quality of the initial bases are high, or if not, at
          what position the quality improves. This will inform how much you
          should trim the left of the read. Look for a dip in the sequence
          quality to determine how long the truncation should be. This will
          inform the truncation length. Truncation length is determined after
          trimming the left portion of the read, so remember to calculate
          truncation length taking into account any trimming you have decided to
          do.
        </InfoBody>
        <InfoBody>
          You can run trimming using any validated metadata file. This metadata
          file gets associated with your analyses for the rest of the pipeline,
          so retrimming is necessary should you wish to use a different metadata
          file.
        </InfoBody>
      </Stack>
    </Fragment>
  );
}
const metadataFiles = [
  { value: "file1", label: "File 1", validated: true },
  { value: "file2", label: "File 2", validated: true },
  { value: "file3", label: "File 3", validated: false },
];
function NewJob() {
  const selectRef = useRef(null);
  //const [selected, setSelected] = useState(null);
  //const pairedReads = false;
  /*const handleChange = (metadataSelect) => {
    setSelected(metadataSelect.value);
  };*/

  return (
    <Stack gap={2} pb={2}>
      <Stack>
        <SelectLabel>Select Metadata File</SelectLabel>
        <Stack sx={{ maxWidth: "400px" }}>
          <Select
            styles={{
              menuPortal: (base) => ({
                ...base,
                zIndex: 9999,
              }),
              container: (base) => ({
                ...base,
                fontFamily: "poppins",
                width: "100%",
                color: darkBlue,
              }),
              control: (base) => ({
                ...base,
                minHeight: "44px",
              }),
              placeholder: (base) => ({
                ...base,
              }),
              valueContainer: (base) => ({
                ...base,
                maxWidth: "100%",
                overflow: "hidden",
                height: "100%",
              }),
            }}
            theme={(theme) => ({
              ...theme,
              colors: {
                ...theme.colors,
                primary: darkBlue,
              },
            })}
            ref={selectRef}
            name="metadataSelect"
            isClearable={false}
            //onChange={handleChange}
            options={metadataFiles}
            isOptionDisabled={(option) => option.validated === false}
            hideSelectedOptions={false}
          ></Select>
        </Stack>
      </Stack>
      <Stack direction="row" gap={2} flexWrap={"wrap"}>
        <Box maxWidth={"200px"}>
          <TextField
            label="Trim Left"
            variant="standard"
            fullWidth={false}
            slots={{ inputLabel: SelectLabel }}
            slotProps={{ input: { min: 0 }, inputLabel: { shrink: true } }}
            defaultValue={0}
          />
        </Box>

        <Box maxWidth={"200px"}>
          <TextField
            label="Truncation Length"
            variant="standard"
            fullWidth={false}
            slots={{ inputLabel: SelectLabel }}
            slotProps={{ input: { min: 0 }, inputLabel: { shrink: true } }}
            defaultValue={0}
          />
        </Box>
      </Stack>
      <Box>
        <Button>Submit Job</Button>
      </Box>
    </Stack>
  );
}
