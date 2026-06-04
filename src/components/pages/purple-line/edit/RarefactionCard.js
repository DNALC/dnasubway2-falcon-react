import React, { useEffect, useState, Fragment } from "react";
import ContentCard from "../ContentCard";
import { Box, Button, CircularProgress, Stack, TextField, Typography } from "@mui/material";
import { InfoBody, InfoHeader } from "components/pages/InfoDrawer";
import SelectLabel from "components/pages/BlueLine/components/SelectLabel";
import { selectProjectId, useGetProjectQuery, selectIsProjectOwner, selectSequencingType } from "features/api/apiSlice.ts";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";
import { useRarefactionMutation } from "features/api/purpleSlice.ts";
import Qiime2ResultsDialog from "../Qiime2ResultsDialog";
import Qiime2Selector from "../Qiime2Selector";

export default function RarefactionCard() {
  const [pollingInterval, setPollingInterval] = useState(0);
  const { data } = useGetProjectQuery(undefined, { pollingInterval: pollingInterval, skipPollingIfUnfocused: true });
  const rarefactionData = data?.rarefaction;
  const hasFinishedRarefaction = rarefactionData?.jobs?.some((job) => job?.status === "FINISHED");
  const isRunning = rarefactionData && Object.keys(rarefactionData).length > 0 && rarefactionData?.running;
  const iconType = isRunning ? "running" : hasFinishedRarefaction ? "finished" : "not-started";
  return (
    <ContentCard
      title="Alpha Rarefaction"
      iconType={iconType}
      content={<Content data={data} rarefactionData={rarefactionData} hasFinishedRarefaction={hasFinishedRarefaction} isRunning={isRunning} pollingInterval={pollingInterval} setPollingInterval={setPollingInterval} />}
      infoDrawer={{ title: "Alpha Rarefaction", body: <InfoDrawer /> }}
    />
  );
}
function Content({data, rarefactionData, isRunning, pollingInterval, setPollingInterval, hasFinishedRarefaction}) {
  return (
    <Stack gap={2}>
      <Box>
        <NewJob data={data} rarefactionData={rarefactionData} isRunning={isRunning} pollingInterval={pollingInterval} setPollingInterval={setPollingInterval} hasFinishedRarefaction={hasFinishedRarefaction} />
      </Box>
    </Stack>
  );
}
function NewJob({data, rarefactionData, isRunning, pollingInterval, setPollingInterval, hasFinishedRarefaction}) {
  const pid = selectProjectId() || "";
  const [open, setOpen] = useState(false);
  const [openJobIndex, setOpenJobIndex] = useState(null);
  const [openResultType, setOpenResultType] = useState("plot");
  const [selectedResults, setSelectedResults] = useState({});
  const [rarefaction] = useRarefactionMutation();
  const dispatch = useAppDispatch();
  const isProjectOwner = selectIsProjectOwner();
  const seqType = selectSequencingType();
  const hasFinishedDada2Job = !!data?.dada2?.jobs?.some(
    job => job.status === "FINISHED"
  );
  const hasFinishedPronameRefineJob = !!data?.pronameRefine?.jobs?.some(
    job => job.status === "FINISHED"
  );
  const canRun = isProjectOwner && (hasFinishedDada2Job || hasFinishedPronameRefineJob);
  const maxRarefactionDepth = data?.project?.max_rarefaction_depth ?? 100000;
  const [depthValues, setDepthValues] = useState({
    minDepth: Math.min(1, maxRarefactionDepth),
    maxDepth: seqType === "nanopore" ? maxRarefactionDepth : Math.min(3000, maxRarefactionDepth),
  });
  const handleChange = (key) => (e) => {
    const value = Number(e.target.value);
    setDepthValues((prev) => ({ ...prev, [key]: value }));
  };
  useEffect(() => {
    if (pollingInterval > 0 && !isRunning) {
      setPollingInterval(0);
    }
    if (pollingInterval === 0 && isRunning) {
      setPollingInterval(10000);
    }
  }, [isRunning, pollingInterval, setPollingInterval]);

  const handleSubmitJob = async () => {
    const { minDepth, maxDepth } = depthValues;
    const maxMinDepth = Math.min(50000, maxRarefactionDepth);
    const maxMaxDepth = Math.min(100000, maxRarefactionDepth);
    if (minDepth < 1 || minDepth > maxMinDepth) {
      dispatch(showSnackbar("Min Rarefaction depth must be between 1 and " + maxMinDepth + ".", "error"));
      return;
    }

    if (maxDepth < 10 || maxDepth > maxMaxDepth) {
      dispatch(showSnackbar("Max Rarefaction depth must be between 10 and " + maxMaxDepth + ".", "error"));
      return;
    }
    if (maxDepth < minDepth) {
      dispatch(showSnackbar("Min rarefaction depth cannot be greater than max rarefaction depth.", "error"));
      return;
    }

    const payload = {
      pid,
      minDepth,
      maxDepth,
    };

    try {
      await rarefaction(payload).unwrap();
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
            jobType="rarefaction"
            jobIndex={openJobIndex ?? 0}
            resultType={openResultType}
            listView
            onClose={handleClose}
          />
        )}
        {/* Existing finished jobs dropdowns */}
        <Qiime2Selector
          jobName={"ar"}
          data={rarefactionData}
          selectedResults={selectedResults}
          setSelectedResults={setSelectedResults}
          setOpen={setOpen}
          setOpenJobIndex={setOpenJobIndex}
          setOpenResultType={setOpenResultType}
        />
      {canRun && (
      <Stack>
        <Typography variant="subtitle1" fontWeight={600}>
          Enter Rarefaction Depth
        </Typography>
        <Stack direction="row" gap={2} flexWrap={"wrap"}>
          <Box width={"200px"}>
            <TextField
              label="Min. Depth"
              variant="standard"
              type="number"
              fullWidth={true}
              slots={{ inputLabel: SelectLabel }}
              slotProps={{ htmlInput: { min: Math.min(1, maxRarefactionDepth), max: Math.min(50000, maxRarefactionDepth) }, inputLabel: { shrink: true } }}
              value={depthValues.minDepth}
              onChange={handleChange("minDepth")}
            />
          </Box>
          <Box width={"200px"}>
            <TextField
              label="Max. Depth"
              variant="standard"
              type="number"
              fullWidth={true}
              slots={{ inputLabel: SelectLabel }}
              slotProps={{ htmlInput: { min: Math.min(10, maxRarefactionDepth), max: Math.min(100000, maxRarefactionDepth) }, inputLabel: { shrink: true } }}
              value={depthValues.maxDepth}
              onChange={handleChange("maxDepth")}
            />
          </Box>
        </Stack>
      </Stack>
      )}
      {isRunning && (
        <CircularProgress size={24} />
      )}
      {canRun && !isRunning && (<Box>
        <Button onClick={handleSubmitJob}>Submit Job</Button>
      </Box>)}
      {!canRun && isProjectOwner && !isRunning && (
        <Fragment>
          Alpha Rarefaction cannot run until{" "}
          {seqType === "nanopore" ? "Refine Reads": "DADA2"} has run.
        </Fragment>
      )}
      {!isRunning && !isProjectOwner && !hasFinishedRarefaction && (
        'Job not yet run.'
      )}
    </Stack>
  );
}
function InfoDrawer() {
  return (
    <Fragment>
      <Stack gap={2}>
        <InfoHeader>Alpha Rarefaction</InfoHeader>
        <InfoBody>
          If you have more than one, set a trim job as primary to perform alpha
          rarefaction on it. Designate the minimum and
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
