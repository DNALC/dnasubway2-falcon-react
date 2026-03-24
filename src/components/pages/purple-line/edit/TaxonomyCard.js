import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  MenuItem,
  Stack,
  TextField,
  Typography,
  Select as MUISelect,
  FormControl,
  FormControlLabel,
  InputLabel,
  Grid,
  Slider,
} from "@mui/material";
import ContentCard from "../ContentCard";
import Qiime2ResultsDialog from "../Qiime2ResultsDialog";
import Qiime2Selector from "../Qiime2Selector";
import { Fragment, useRef, useState, useEffect } from "react";
import { InfoBody, InfoHeader } from "components/pages/InfoDrawer";
import SelectLabel from "components/pages/BlueLine/components/SelectLabel";
import Select from "react-select";
import { darkBlue, medGrey } from "components/pages/BlueLine/components/Colors";
import { useAppDispatch, useAppSelector } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";
import { selectProjectId, useGetProjectQuery, selectIsProjectOwner, selectMetadata } from "features/api/apiSlice.ts";
import {
  usePronameTaxonomyMutation,
} from "features/api/purpleSlice.ts";

export default function TaxonomyCard() {
  const [pollingInterval, setPollingInterval] = useState(0);
  const { data } = useGetProjectQuery(undefined, { pollingInterval: pollingInterval, skipPollingIfUnfocused: true });
  const pronameTaxonomyData = data?.pronameTaxonomy;
  const hasFinishedPronameTaxonomy = pronameTaxonomyData?.jobs?.some((job) => job?.status === "FINISHED");
  const isRunning = pronameTaxonomyData && Object.keys(pronameTaxonomyData).length > 0 && pronameTaxonomyData?.running;
  const iconType = isRunning ? "running" : hasFinishedPronameTaxonomy ? "finished" : "not-started";
  return (
    <ContentCard
      title="Taxonomic Diversity"
      iconType={iconType}
      content={<Content data={data} pronameTaxonomyData={pronameTaxonomyData} hasFinishedPronameTaxonomy={hasFinishedPronameTaxonomy} isRunning={isRunning} pollingInterval={pollingInterval} setPollingInterval={setPollingInterval} />}
      infoDrawer={{ title: "Taxonomic Diversity", body: <InfoDrawer /> }}
    />
  );
}

function Content({data, pronameTaxonomyData, isRunning, pollingInterval, setPollingInterval, hasFinishedPronameTaxonomy}) {
  return (
    <Stack gap={2}>
      <Box>
        <NewJob data={data} pronameTaxonomyData={pronameTaxonomyData} isRunning={isRunning} pollingInterval={pollingInterval} setPollingInterval={setPollingInterval} hasFinishedPronameTaxonomy={hasFinishedPronameTaxonomy} />
      </Box>
    </Stack>
  );
}

function InfoDrawer() {
  return (
    <Fragment>
      <Stack gap={2}>
        <InfoHeader>Taxonomic Diversity</InfoHeader>
        <InfoBody>
          proname_taxonomy ...
        </InfoBody>
      </Stack>
    </Fragment>
  );
}

function NewJob({data, pronameTaxonomyData, isRunning, pollingInterval, setPollingInterval, hasFinishedPronameTaxonomy}) {
  function sanitizeAssayName(value) {
    return value
      .trim()
      .replace(/\s+/g, "_")
      .replace(/[^a-zA-Z0-9_-]/g, "")
      .slice(0, 50);
  }
  const metadataInfo = useAppSelector(selectMetadata) || {};
  const metadataFiles = Object.entries(metadataInfo).map(([id, info]) => ({
    value: id,
    label: info[0],
    validated: info[1],
  }));
  const hasAtLeastOneMetadata = metadataFiles.length > 0;
  const hasAtLeastOneValidated = metadataFiles.some(f => f.validated === true);
  const [chosenMetadata, setChosenMetadata] = useState("");

  const handleMetadataChange = (option) => {
    setChosenMetadata(option);
  };
  const [assay, setAssay] = useState("");
  const pid = selectProjectId() || "";
  const [open, setOpen] = useState(false);
  const [openJobIndex, setOpenJobIndex] = useState(null);
  const [openResultType, setOpenResultType] = useState("table");
  const [selectedResults, setSelectedResults] = useState({});
  const [pronameTaxonomy] = usePronameTaxonomyMutation();
  const dispatch = useAppDispatch();
  const isProjectOwner = selectIsProjectOwner();
  const hasFinishedPronameRefineJob = !!data?.pronameRefine?.jobs?.some(
    job => job.status === "FINISHED"
  // TODO: Remove the OR true
  ) || true;
  const canRun = isProjectOwner && hasAtLeastOneMetadata && hasAtLeastOneValidated && hasFinishedPronameRefineJob;
  useEffect(() => {
    if (pollingInterval > 0 && !isRunning) {
      setPollingInterval(0);
    }
    if (pollingInterval === 0 && isRunning) {
      setPollingInterval(10000);
    }
  }, [isRunning, pollingInterval]);

  const handleSubmitJob = async () => {
    if (!chosenMetadata || !chosenMetadata.validated) {
      dispatch(showSnackbar("Metadata file must be selected and validated.", "error"));
      return;
    }
    const payload = {
      pid,
      assay: sanitizeAssayName(assay),
      metadata_file_id: Number(chosenMetadata.value),
    };

    try {
      await pronameTaxonomy(payload).unwrap();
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
            jobType="proname_taxonomy"
            jobIndex={openJobIndex ?? 0}
            resultType={openResultType}
            listView
            onClose={handleClose}
          />
        )}

        {/* Existing finished jobs dropdowns */}
        <Qiime2Selector
          jobName={"proname_taxonomy"}
          data={pronameTaxonomyData}
          selectedResults={selectedResults}
          setSelectedResults={setSelectedResults}
          setOpen={setOpen}
          setOpenJobIndex={setOpenJobIndex}
          setOpenResultType={setOpenResultType}
        />
        {/* New Job Submission Form */}
        {canRun && (<Grid container spacing={2} alignItems="center">
          <Grid size={{ xs: 12, sm: 6 }}>
            <SelectLabel>Select Metadata File</SelectLabel>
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
              name="metadataSelect"
              onChange={handleMetadataChange}
              options={metadataFiles}
              isOptionDisabled={(option) => !option.validated}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              sx={{ mt: 3 }}
              label="Metabarcoding Assay"
              size="small"
              value={assay}
              onChange={(e) => setAssay(sanitizeAssayName(e.target.value))}
              fullWidth
              variant="outlined"
            />
          </Grid>
        </Grid>)}
        {isRunning && (
          <CircularProgress size={24} />
        )}
        {canRun && !isRunning && (<Box>
          <Button onClick={handleSubmitJob}>Submit Job</Button>
        </Box>)}
        {isProjectOwner && !hasFinishedPronameRefineJob && (
          'Taxonomic Diversity cannot run until Refine Reads is finished.'
        )}
        {!isRunning && !isProjectOwner && !hasFinishedPronameRefineJob && (
          'Job not yet run.'
        )}
      </Stack>
  );
}
