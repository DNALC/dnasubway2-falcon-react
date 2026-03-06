import {
  Box,
  Button,
  CircularProgress,
  MenuItem,
  Stack,
  TextField,
  Typography,
  Select as MUISelect,
  FormControl,
  InputLabel,
} from "@mui/material";
import ContentCard from "../ContentCard";
import Qiime2ResultsDialog from "../Qiime2ResultsDialog";
import Qiime2Selector from "../Qiime2Selector";
import { Fragment, useRef, useState, useEffect } from "react";
import { InfoBody, InfoHeader } from "components/pages/InfoDrawer";
import SelectLabel from "components/pages/BlueLine/components/SelectLabel";
import Select from "react-select";
//import { validate } from "uuid";
import { darkBlue } from "components/pages/BlueLine/components/Colors";
import { useAppDispatch, useAppSelector } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";
import { selectProjectId, selectMetadata, selectReadType, useGetProjectQuery, selectIsProjectOwner } from "features/api/apiSlice.ts";
import {
  useDada2Mutation,
} from "features/api/purpleSlice.ts";

export default function TrimCard() {
  const [pollingInterval, setPollingInterval] = useState(0);
  const { data } = useGetProjectQuery(undefined, { pollingInterval: pollingInterval, skipPollingIfUnfocused: true });
  const dada2Data = data?.dada2;
  const hasFinishedDada2 = dada2Data?.jobs?.some((job) => job?.status === "FINISHED");
  const isRunning = dada2Data && Object.keys(dada2Data).length > 0 && dada2Data?.running;
  const iconType = isRunning ? "running" : hasFinishedDada2 ? "finished" : "not-started";
  return (
    <ContentCard
      title="Trim with DADA2"
      iconType={iconType}
      content={<Content data={data} dada2Data={dada2Data} hasFinishedDada2={hasFinishedDada2} isRunning={isRunning} pollingInterval={pollingInterval} setPollingInterval={setPollingInterval} />}
      infoDrawer={{ title: "Trim (DADA2)", body: <InfoDrawer /> }}
    />
  );
}

function Content({data, dada2Data, isRunning, pollingInterval, setPollingInterval, hasFinishedDada2}) {
  return (
    <Stack gap={2}>
      <Box>
        <NewJob data={data} dada2Data={dada2Data} isRunning={isRunning} pollingInterval={pollingInterval} setPollingInterval={setPollingInterval} hasFinishedDada2={hasFinishedDada2} />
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

function NewJob({data, dada2Data, isRunning, pollingInterval, setPollingInterval, hasFinishedDada2}) {
  const selectRef = useRef(null);
  const pid = selectProjectId() || "";
  const [open, setOpen] = useState(false);
  const [openJobIndex, setOpenJobIndex] = useState(null);
  const [openResultType, setOpenResultType] = useState("table");
  const [selectedResults, setSelectedResults] = useState({});
  const [dada2] = useDada2Mutation();
  const dispatch = useAppDispatch();
  const isProjectOwner = selectIsProjectOwner();
  const readType = selectReadType();

  const metadataInfo = useAppSelector(selectMetadata) || {};
  const metadataFiles = Object.entries(metadataInfo).map(([id, info]) => ({
    value: id,
    label: info[0],
    validated: info[1],
  }));
  const hasAtLeastOneMetadata = metadataFiles.length > 0;
  const hasAtLeastOneValidated = metadataFiles.some(f => f.validated === true);
  const demuxRun = data?.demux?.status === "FINISHED";
  const canRun = isProjectOwner && hasAtLeastOneMetadata && hasAtLeastOneValidated && demuxRun;

  const [chosenMetadata, setChosenMetadata] = useState("");
  const [trimValues, setTrimValues] = useState({
    trimLeft: 0,
    truncLen: 0,
    trimLeftF: 0,
    truncLenF: 0,
    trimLeftR: 0,
    truncLenR: 0,
  });
  useEffect(() => {
    if (pollingInterval > 0 && !isRunning) {
      setPollingInterval(0);
    }
    if (pollingInterval === 0 && isRunning) {
      setPollingInterval(10000);
    }
  }, [isRunning, pollingInterval]);

  const handleChange = (key) => (e) => {
    const value = Number(e.target.value);
    setTrimValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleMetadataChange = (option) => {
    setChosenMetadata(option);
  };

  const handleSubmitJob = async () => {
    const { trimLeft, truncLen, trimLeftF, truncLenF, trimLeftR, truncLenR } = trimValues;
    const allTrim = [trimLeft, trimLeftF, trimLeftR];
    const allTrunc = [truncLen, truncLenF, truncLenR];

    if (allTrim.some((v) => v < 0 || v > 50)) {
      dispatch(showSnackbar("Trim value must be between 0 and 50.", "error"));
      return;
    }
    if (allTrunc.some((v) => v < 0 || v > 300)) {
      dispatch(showSnackbar("Truncation length must be between 0 and 300.", "error"));
      return;
    }
    for (const [trim, trunc] of [
      [trimLeft, truncLen],
      [trimLeftF, truncLenF],
      [trimLeftR, truncLenR],
    ]) {
      if (trim > 0 && trim >= trunc) {
        dispatch(showSnackbar("Trim value must be smaller than truncation length.", "error"));
        return;
      }
    }
    if (!chosenMetadata || !chosenMetadata.validated) {
      dispatch(showSnackbar("Metadata file must be selected and validated.", "error"));
      return;
    }

    const payload = {
      pid,
      trimLeft,
      truncLen,
      trimLeftF,
      truncLenF,
      trimLeftR,
      truncLenR,
      metadata_file_id: chosenMetadata.value,
    };

    try {
      await dada2(payload).unwrap();
      dispatch(showSnackbar("Job submitted successfully", "success"));
      setPollingInterval(10000);
    } catch (err) {
      dispatch(showSnackbar(err?.data?.error || "Job submission failed", "error"));
    }
  };

  const handleClose = () => {
    setOpen(false);
    setOpenJobIndex(null);
    setOpenResultType(null);
    setSelectedResults({});
  };

  return (
      <Stack gap={3} pb={2}>
        {/* Show dialog if opened */}
        {open && (
          <Qiime2ResultsDialog
            open={open}
            jobType="dada2"
            jobIndex={openJobIndex ?? 0}
            resultType={openResultType}
            listView
            onClose={handleClose}
          />
        )}

        {/* Existing finished jobs dropdowns */}
        <Qiime2Selector
          jobName={"trim"}
          data={dada2Data}
          selectedResults={selectedResults}
          setSelectedResults={setSelectedResults}
          setOpen={setOpen}
          setOpenJobIndex={setOpenJobIndex}
          setOpenResultType={setOpenResultType}
        />
        {/* New Job Submission Form */}
	{canRun && (<Box>
          <SelectLabel>Select Metadata File</SelectLabel>
          <Stack sx={{ maxWidth: "400px" }}>
            <Select
              styles={{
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
              }}
              theme={(theme) => ({
                ...theme,
                colors: { ...theme.colors, primary: darkBlue },
              })}
              ref={selectRef}
              name="metadataSelect"
              onChange={handleMetadataChange}
              options={metadataFiles}
              isOptionDisabled={(option) => !option.validated}
            />
          </Stack>
        </Box>)}

        {canRun && (<Stack direction="column" gap={3}>
          {readType === "single" ? (
            <Stack direction="row" gap={2} flexWrap="wrap">
              <Box maxWidth="200px">
                <TextField
                  label="Trim Left"
                  variant="standard"
                  type="number"
                  value={trimValues.trimLeft}
                  onChange={handleChange("trimLeft")}
                  slots={{ inputLabel: SelectLabel }}
                  slotProps={{ htmlInput: { min: 0 }, inputLabel: { shrink: true } }}
                />
              </Box>
              <Box maxWidth="200px">
                <TextField
                  label="Truncation Length"
                  variant="standard"
                  type="number"
                  value={trimValues.truncLen}
                  onChange={handleChange("truncLen")}
                  slots={{ inputLabel: SelectLabel }}
                  slotProps={{ htmlInput: { min: 0 }, inputLabel: { shrink: true } }}
                />
              </Box>
            </Stack>
          ) : (
            <>
              <Typography variant="subtitle2">Forward Reads</Typography>
              <Stack direction="row" gap={2} flexWrap="wrap">
                <TextField
                  label="Trim Left Forward"
                  variant="standard"
                  type="number"
                  value={trimValues.trimLeftF}
                  onChange={handleChange("trimLeftF")}
                  slots={{ inputLabel: SelectLabel }}
                  slotProps={{ htmlInput: { min: 0 }, inputLabel: { shrink: true } }}
                />
                <TextField
                  label="Truncation Length Forward"
                  variant="standard"
                  type="number"
                  value={trimValues.truncLenF}
                  onChange={handleChange("truncLenF")}
                  slots={{ inputLabel: SelectLabel }}
                  slotProps={{ htmlInput: { min: 0 }, inputLabel: { shrink: true } }}
                />
              </Stack>
              <Typography variant="subtitle2" sx={{ mt: 2 }}>
                Reverse Reads
              </Typography>
              <Stack direction="row" gap={2} flexWrap="wrap">
                <TextField
                  label="Trim Left Reverse"
                  variant="standard"
                  type="number"
                  value={trimValues.trimLeftR}
                  onChange={handleChange("trimLeftR")}
                  slots={{ inputLabel: SelectLabel }}
                  slotProps={{ htmlInput: { min: 0 }, inputLabel: { shrink: true } }}
                />
                <TextField
                  label="Truncation Length Reverse"
                  variant="standard"
                  type="number"
                  value={trimValues.truncLenR}
                  onChange={handleChange("truncLenR")}
                  slots={{ inputLabel: SelectLabel }}
                  slotProps={{ htmlInput: { min: 0 }, inputLabel: { shrink: true } }}
                />
              </Stack>
            </>
          )}
        </Stack>)}
        {isRunning && (
          <CircularProgress size={24} />
        )}
        {canRun && !isRunning && (<Box>
          <Button onClick={handleSubmitJob}>Submit Job</Button>
        </Box>)}
        {isProjectOwner && !demuxRun && (
          'DADA2 cannot run until demultiplexing has run.'
        )}
        {isProjectOwner && demuxRun && !hasAtLeastOneMetadata && (
          'DADA2 cannot run without a metadata file.'
        )}
        {isProjectOwner && demuxRun && hasAtLeastOneMetadata && !hasAtLeastOneValidated && (
          'You must go back to the Manage step and validate a metadata file before running DADA2.'
        )}
        {!isRunning && !isProjectOwner && !hasFinishedDada2 && (
          'Job not yet run.'
        )}
      </Stack>
  );
}
