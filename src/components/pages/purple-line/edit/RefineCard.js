import {
  Box,
  Button,
  CircularProgress,
  MenuItem,
  Stack,
  TextField,
  Typography,
  Grid,
  Slider,
} from "@mui/material";
import ContentCard from "../ContentCard";
import Qiime2ResultsDialog from "../Qiime2ResultsDialog";
import Qiime2Selector from "../Qiime2Selector";
import MedakaModelSelect, { rawModels } from "./MedakaModelSelect";
import { Fragment, useState, useEffect } from "react";
import { InfoBody, InfoHeader } from "components/pages/InfoDrawer";
import SelectLabel from "components/pages/BlueLine/components/SelectLabel";
import Select from "react-select";
import { darkBlue } from "components/pages/BlueLine/components/Colors";
import { useAppDispatch, useAppSelector } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";
import { selectProjectId, useGetProjectQuery, selectIsProjectOwner, selectMetadata } from "features/api/apiSlice.ts";
import {
  usePronameRefineMutation,
} from "features/api/purpleSlice.ts";

export default function RefineCard() {
  const [pollingInterval, setPollingInterval] = useState(0);
  const { data } = useGetProjectQuery(undefined, { pollingInterval: pollingInterval, skipPollingIfUnfocused: true });
  const pronameRefineData = data?.pronameRefine;
  const hasFinishedPronameRefine = pronameRefineData?.jobs?.some((job) => job?.status === "FINISHED");
  const isRunning = pronameRefineData && Object.keys(pronameRefineData).length > 0 && pronameRefineData?.running;
  const iconType = isRunning ? "running" : hasFinishedPronameRefine ? "finished" : "not-started";
  return (
    <ContentCard
      title="Refine Reads"
      iconType={iconType}
      content={<Content data={data} pronameRefineData={pronameRefineData} hasFinishedPronameRefine={hasFinishedPronameRefine} isRunning={isRunning} pollingInterval={pollingInterval} setPollingInterval={setPollingInterval} />}
      infoDrawer={{ title: "Refine Reads", body: <InfoDrawer /> }}
    />
  );
}

function Content({data, pronameRefineData, isRunning, pollingInterval, setPollingInterval, hasFinishedPronameRefine}) {
  return (
    <Stack gap={2}>
      <Box>
        <NewJob data={data} pronameRefineData={pronameRefineData} isRunning={isRunning} pollingInterval={pollingInterval} setPollingInterval={setPollingInterval} hasFinishedPronameRefine={hasFinishedPronameRefine} />
      </Box>
    </Stack>
  );
}

function InfoDrawer() {
  return (
    <Fragment>
      <Stack gap={2}>
        <InfoHeader>Refine Reads</InfoHeader>
        <InfoBody>
          proname_refine ...
        </InfoBody>
      </Stack>
    </Fragment>
  );
}

function NewJob({data, pronameRefineData, isRunning, pollingInterval, setPollingInterval, hasFinishedPronameRefine}) {
  const chimeraOptions = [
    {
      value: "refseq207",
      label: "RefSeq 207 (Full, GROND)",
    },
    {
      value: "greengenes2",
      label: "Greengenes2 (16S Full-Length)",
    },
    {
      value: "silva138",
      label: "SILVA 138 (16S, 99% OTUs)",
    },
    {
      value: "regenb_full",
      label: "rEGEN-B (Full)",
    },
    {
      value: "regenb_unique",
      label: "rEGEN-B (Unique Sequences)",
    },
    {
      value: "coi",
      label: "COI (Experimental)",
    },
    {
      value: "bold_coi",
      label: "Bold COI (Experimental)",
    },
    {
      value: "fish_s12",
      label: "Fish (S12, Experimental)",
    },
  ];

  const clusteringMethods = [
    { value: "vsearch", label: "vsearch" },
    { value: "mmseqs2", label: "mmseqs2" },
  ];
  const [form, setForm] = useState({
    chimeraDb: "greengenes2",
    minReadsPerCluster: 2,
    identity: 0.97,
    clusteringMethod: "vsearch",
    medakaModel: "r1041_e82_400bps_sup_v5.2.0",
  });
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
  const pid = selectProjectId() || "";
  const [open, setOpen] = useState(false);
  const [openJobIndex, setOpenJobIndex] = useState(null);
  const [openResultType, setOpenResultType] = useState("table");
  const [selectedResults, setSelectedResults] = useState({});
  const [pronameRefine] = usePronameRefineMutation();
  const dispatch = useAppDispatch();
  const isProjectOwner = selectIsProjectOwner();
  const hasFinishedPronameFilterJob = !!data?.pronameFilter?.jobs?.some(
    job => job.status === "FINISHED"
  );
  const canRun = isProjectOwner && hasAtLeastOneMetadata && hasAtLeastOneValidated && hasFinishedPronameFilterJob;
  useEffect(() => {
    if (pollingInterval > 0 && !isRunning) {
      setPollingInterval(0);
    }
    if (pollingInterval === 0 && isRunning) {
      setPollingInterval(10000);
    }
  }, [isRunning, pollingInterval, setPollingInterval]);

  const handleSubmitJob = async () => {
    if (!chosenMetadata || !chosenMetadata.validated) {
      dispatch(showSnackbar("Metadata file must be selected and validated.", "error"));
      return;
    }
    const newErrors = {};
    if (!rawModels.includes(form.medakaModel)) {
      newErrors.medakaModel = "Not a valid Medaka model";
    }
    if (!chimeraOptions.map(option => option.value).includes(form.chimeraDb)) {
      newErrors.chimeraDb = "Not a valid chimera database";
    }
    if (!clusteringMethods.map(option => option.value).includes(form.clusteringMethod)) {
      newErrors.clusteringMethod = "Not a valid clustering method";
    }
    const identity = Number(form.identity);
    const isValidIdentity = Number.isFinite(identity) && identity >= 0.0 && identity <= 1.0;
    if (!isValidIdentity) {
      newErrors.identity = "Clustering Percent Identity must be a number between 0.0 and 1.0";
    }
    const minReadsPerCluster = Number(form.minReadsPerCluster);

    if (minReadsPerCluster < 1 || minReadsPerCluster > 1000) {
      newErrors.minReadsPerCluster = "Minimum reads per cluster must be between 1 and 1000";
    }
    if (Object.keys(newErrors).length > 0) {
      dispatch(showSnackbar(newErrors?.medakaModel || newErrors?.chimeraDb || newErrors?.clusteringMethod || newErrors?.identity || newErrors?.minReadsPerCluster || "Bad data", "error"));
      return;
    }
    const payload = {
      pid,
      minreadspercluster: minReadsPerCluster,
      chimeradb: form.chimeraDb,
      clusterid: form.identity,
      clusteringmethod: form.clusteringMethod,
      medakamodel: form.medakaModel,
      metadata_file_id: Number(chosenMetadata.value),
    };

    try {
      await pronameRefine(payload).unwrap();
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
            jobType="pronameRefine"
            jobIndex={openJobIndex ?? 0}
            resultType={openResultType}
            listView
            onClose={handleClose}
          />
        )}

        {/* Existing finished jobs dropdowns */}
        <Qiime2Selector
          jobName={"pronameRefine"}
          data={pronameRefineData}
          selectedResults={selectedResults}
          setSelectedResults={setSelectedResults}
          setOpen={setOpen}
          setOpenJobIndex={setOpenJobIndex}
          setOpenResultType={setOpenResultType}
        />
        {/* New Job Submission Form */}
        {canRun && (<Grid container spacing={2} alignItems="center">
          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <Box px={1}>
              <Typography gutterBottom>
                Clustering Percent Identity: {form.identity?.toFixed(2) ?? "0.97"}
              </Typography>
             <Slider
               value={form.identity ?? 0.97}
               min={0}
               max={1}
               step={0.01}
               onChange={(e, value) =>
                 setForm((prev) => ({ ...prev, identity: value }))
               }
               valueLabelDisplay="auto"
             />
           </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <TextField
              select
              fullWidth
              label="Chimera Database"
              value={form.chimeraDb || ""}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, chimeraDb: e.target.value }))
              }
            >
              {chimeraOptions.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, lg: 2 }}>
            <TextField
              select
              fullWidth
              label="Clustering Method"
              value={form.clusteringMethod || ""}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  clusteringMethod: e.target.value,
                }))
              }
            >
              {clusteringMethods.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
            <MedakaModelSelect 
              value={form.medakaModel} 
              onChange={(value) =>
                setForm((prev) => ({ ...prev, medakaModel: value }))
              }
            />
          </Grid>
          <Grid size={{ xs: 3 }}>
            <SelectLabel>Minimum Reads Per Cluster</SelectLabel>
            <TextField
              type="number"
              value={form.minReadsPerCluster}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  minReadsPerCluster: e.target.value,
                }))
              }
              inputProps={{ min: 1, max: 1000 }}
              fullWidth
            />
          </Grid>
          <Grid size={{ xs: 9 }}>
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
        </Grid>)}
        {isRunning && (
          <CircularProgress size={24} />
        )}
        {canRun && !isRunning && (<Box>
          <Button onClick={handleSubmitJob}>Submit Job</Button>
        </Box>)}
        {isProjectOwner && !hasFinishedPronameFilterJob && (
          'Refine Reads cannot run until Filter Reads is finished.'
        )}
        {isProjectOwner && hasFinishedPronameFilterJob && !hasAtLeastOneValidated && (
          'You need at least one validated metadata file. Go back to the Manage step to add and validate one.'
        )}
        {!isRunning && !isProjectOwner && !hasFinishedPronameRefine && (
          'Job not yet run.'
        )}
      </Stack>
  );
}
