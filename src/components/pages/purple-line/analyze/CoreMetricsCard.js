import React, { useEffect, useState, Fragment } from "react";
import ContentCard from "../ContentCard";
import { Box, Button, CircularProgress, Stack, TextField } from "@mui/material";
import { useGetUbiomeClassifiersQuery, useCoremetricsMutation } from "features/api/purpleSlice.ts";
import SelectLabel from "components/pages/BlueLine/components/SelectLabel";
import Select from "react-select";
import { InfoBody, InfoHeader } from "components/pages/InfoDrawer";
import { selectProjectId, useGetProjectQuery, selectIsProjectOwner, selectSequencingType } from "features/api/apiSlice.ts";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";
import Qiime2Selector from "../Qiime2Selector";

export default function CoreMetricsCard() {
  const [pollingInterval, setPollingInterval] = useState(0);
  const { data } = useGetProjectQuery(undefined, { pollingInterval: pollingInterval, skipPollingIfUnfocused: true });
  const coremetricsData = data?.coremetrics;
  const hasFinishedCoremetrics = coremetricsData?.jobs?.some((job) => job?.status === "FINISHED");
  const isRunning = coremetricsData && Object.keys(coremetricsData).length > 0 && coremetricsData?.running;
  const iconType = isRunning ? "running" : hasFinishedCoremetrics ? "finished" : "not-started";
  return (
    <ContentCard
      title="Core Metrics"
      iconType={iconType}
      content={<Content data={data} coremetricsData={coremetricsData} hasFinishedCoremetrics={hasFinishedCoremetrics} isRunning={isRunning} pollingInterval={pollingInterval} setPollingInterval={setPollingInterval} />}
      infoDrawer={{ title: "Core Metrics", body: <InfoDrawer /> }}
    />
  );
}

function Content({data, coremetricsData, isRunning, pollingInterval, setPollingInterval, hasFinishedCoremetrics}) {
  const pid = selectProjectId() || "";
  const [, setOpen] = useState(false);
  const [, setOpenJobIndex] = useState(null);
  const [, setOpenResultType] = useState("Heatmap");
  const [selectedResults, setSelectedResults] = useState({});
  const [coremetrics] = useCoremetricsMutation();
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
  const { data: classifierArray } = useGetUbiomeClassifiersQuery();
  const classifiers = classifierArray?.map(x => ({ value: x, label: x }));
  const [classifier, setClassifier] = useState("");
  const handleClassifierChange = (option) => {
    setClassifier(option.value);
  };
  const [sdepth, setSdepth] = useState(data?.project?.suggested_sdepth ?? 3000);
  const maxSdepth = data?.project?.max_sdepth ?? 20000;
  const minSdepth = data?.project?.min_sdepth ?? 10;
  useEffect(() => {
    if (pollingInterval > 0 && !isRunning) {
      setPollingInterval(0);
    }
    if (pollingInterval === 0 && isRunning) {
      setPollingInterval(10000);
    }
  }, [isRunning, pollingInterval, setPollingInterval]);
  const handleSubmitJob = async () => {
    if (sdepth < minSdepth || sdepth > maxSdepth) {
      dispatch(showSnackbar(`Sampling depth must be between ${minSdepth} and ${maxSdepth}.`, "error"));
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
  return (
    <Stack gap={2}>
        <Qiime2Selector
          jobName="cm"
          jobType="coremetrics"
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
          slotProps={{ htmlInput: { min: minSdepth, max: maxSdepth }, inputLabel: { shrink: true } }}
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
        <Fragment>
          Core Metrics cannot run until{" "}
          {seqType === "nanopore" ? "Refine Reads": "DADA2"} has run.
        </Fragment>
      )}
      {!isRunning && !isProjectOwner && !hasFinishedCoremetrics && (
        'Job not yet run.'
      )}
    </Stack>
  );
}

function InfoDrawer() {
  return (
    <Fragment>
      <Stack gap={2}>
        <InfoHeader>Core Metrics</InfoHeader>
        <InfoBody>
          If you have more than one, set a trim job as primary to perform core
          metrics on it. Choose a sampling depth based upon the "Interactive
          Sample Detail" of the "Trim Table" from the "DADA2" step. Choosing
          this value is tricky. Choose a value that is as high as possible (so
          you retain more sequences per sample) while excluding as few samples
          as possible. Choose a classifier pertaining to your experiment type
          and click "Submit job".
        </InfoBody>
      </Stack>
    </Fragment>
  );
}
