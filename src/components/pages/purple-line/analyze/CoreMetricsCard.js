import React, { useEffect, useState, Fragment } from "react";
import ContentCard from "../ContentCard";
import { Box, Button, CircularProgress, MenuItem, Stack, TextField } from "@mui/material";
import { useGetUbiomeClassifiersQuery, useCoremetricsMutation } from "features/api/purpleSlice.ts";
import SelectLabel from "components/pages/BlueLine/components/SelectLabel";
import Select from "react-select";
import { selectProjectId, useGetProjectQuery, selectIsProjectOwner } from "features/api/apiSlice.ts";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";
import { Qiime2ResultsDialog } from "../edit/Qiime2ResultsDialog";
import Qiime2Selector from "../edit/Qiime2Selector";

export default function CoreMetricsCard() {
  return <ContentCard title="Core Metrics" content={<Content />} />;
}

function Content() {
  const pid = selectProjectId() || "";
  const [open, setOpen] = useState(false);
  const [openJobIndex, setOpenJobIndex] = useState(null);
  const [openResultType, setOpenResultType] = useState("Taxonomic Diversity Taxonomy");
  const [selectedResults, setSelectedResults] = useState({});
  const [pollingInterval, setPollingInterval] = useState(0);
  const [coremetrics] = useCoremetricsMutation();
  const { data } = useGetProjectQuery(undefined, { pollingInterval: pollingInterval, skipPollingIfUnfocused: true });
  const coremetricsData = data?.coremetrics;
  const isRunning = coremetricsData && Object.keys(coremetricsData).length > 0 && coremetricsData?.running;
  const dispatch = useAppDispatch();
  const isProjectOwner = selectIsProjectOwner();
  const hasFinishedDada2Job = !!data?.dada2?.jobs?.some(
    job => job.status === "FINISHED"
  );
  const canRun = isProjectOwner && hasFinishedDada2Job;
  const { data: classifierArray, error, isLoading } = useGetUbiomeClassifiersQuery();
  const classifiers = classifierArray?.map(x => ({ value: x, label: x }));
  const [classifier, setClassifier] = useState("");
  const handleClassifierChange = (option) => {
    setClassifier(option.value);
  };
  const [sdepth, setSdepth] = useState(3000);
  useEffect(() => {
    if (pollingInterval > 0 && !isRunning) {
      setPollingInterval(0);
    }
    if (pollingInterval === 0 && isRunning) {
      setPollingInterval(10000);
    }
  }, [isRunning, pollingInterval]);
  const handleSubmitJob = async () => {
    if (sdepth < 10 || sdepth > 20000) {
      dispatch(showSnackbar("Sampling depth must be between 10 and 20000.", "error"));
      return;
    }
    if (!classifier || !classifierArray.includes(classifier)) {
      dispatch(showSnackbar("Classifier must be selected and valid.", "error"));
      return;
    }

    const payload = {
      pid,
      sdepth,
      classifier,
    };

    try {
      await coremetrics(payload).unwrap();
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
    <Stack gap={2}>
        {/* Show dialog if opened */}
        {open && (
          <Qiime2ResultsDialog
            open={open}
            jobType="coremetrics"
            jobIndex={openJobIndex ?? 0}
            resultType={openResultType}
            listView
            onClose={handleClose}
          />
        )}
        {/* Existing finished jobs dropdowns */}
        <Qiime2Selector
          jobName={"cm"}
          data={coremetricsData}
          selectedResults={selectedResults}
          setSelectedResults={setSelectedResults}
          setOpen={setOpen}
          setOpenJobIndex={setOpenJobIndex}
          setOpenResultType={setOpenResultType}
        />
      {canRun && (
      <Box>
          <SelectLabel>Select Classifier</SelectLabel>
          <Stack sx={{ maxWidth: "300px" }}>
            <Select
              styles={{
                container: (base) => ({
                  ...base,
                  fontFamily: "poppins",
                  width: "100%",
                  //color: darkBlue,
                }),
                control: (base) => ({
                  ...base,
                  minHeight: "44px",
                }),
                //menuPortal: base => ({ ...base, zIndex: 9999 }),
              }}
              theme={(theme) => ({
                ...theme,
                colors: { ...theme.colors/*, primary: darkBlue*/ },
              })}
              //ref={selectRef}
              name="classifierSelect"
              onChange={handleClassifierChange}
              options={classifiers}
              menuPortalTarget={document.body}
              //menuPosition="fixed"
            />
          </Stack>
      </Box>
      )}
      {canRun && (
      <Box maxWidth="200px">
        <TextField
          label="Sampling Depth"
          variant="standard"
          type="number"
          value={sdepth}
          fullWidth={true}
          onChange={(e) => setSdepth(Number(e.target.value))}
          slots={{ inputLabel: SelectLabel }}
          slotProps={{ htmlInput: { min: 10, max: 20000 }, inputLabel: { shrink: true } }}
        />
      </Box>
      )}
      {isRunning && (
        <CircularProgress size={24} />
      )}
      {canRun && !isRunning && (<Box>
        <Button onClick={handleSubmitJob}>Submit Job</Button>
      </Box>)}
      {!canRun && isProjectOwner && !isRunning && (
        'Core Metrics cannot run until DADA2 has run.'
      )}
      {!isRunning && !isProjectOwner && (
        'Job not yet run.'
      )}
    </Stack>
  );
}
