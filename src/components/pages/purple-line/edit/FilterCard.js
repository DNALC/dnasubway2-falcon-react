import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  MenuItem,
  Stack,
  Switch,
  TextField,
  Typography,
  Select as MUISelect,
  FormControl,
  FormControlLabel,
  InputLabel,
  Grid,
} from "@mui/material";
import ContentCard from "../ContentCard";
import Qiime2ResultsDialog from "../Qiime2ResultsDialog";
import Qiime2Selector from "../Qiime2Selector";
import { Fragment, useRef, useState, useEffect } from "react";
import { InfoBody, InfoHeader } from "components/pages/InfoDrawer";
import SelectLabel from "components/pages/BlueLine/components/SelectLabel";
import CreatableSelect from "react-select/creatable";
import Select from "react-select";
import { darkBlue, medGrey } from "components/pages/BlueLine/components/Colors";
import { useAppDispatch, useAppSelector } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";
import { selectProjectId, useGetProjectQuery, selectIsProjectOwner } from "features/api/apiSlice.ts";
import {
  usePronameFilterMutation,
} from "features/api/purpleSlice.ts";

export default function FilterCard() {
  const [pollingInterval, setPollingInterval] = useState(0);
  const { data } = useGetProjectQuery(undefined, { pollingInterval: pollingInterval, skipPollingIfUnfocused: true });
  const pronameFilterData = data?.pronameFilter;
  const hasFinishedPronameFilter = pronameFilterData?.jobs?.some((job) => job?.status === "FINISHED");
  const isRunning = pronameFilterData && Object.keys(pronameFilterData).length > 0 && pronameFilterData?.running;
  const iconType = isRunning ? "running" : hasFinishedPronameFilter ? "finished" : "not-started";
  return (
    <ContentCard
      title="Filter Reads"
      iconType={iconType}
      content={<Content data={data} pronameFilterData={pronameFilterData} hasFinishedPronameFilter={hasFinishedPronameFilter} isRunning={isRunning} pollingInterval={pollingInterval} setPollingInterval={setPollingInterval} />}
      infoDrawer={{ title: "Filter Reads", body: <InfoDrawer /> }}
    />
  );
}

function Content({data, pronameFilterData, isRunning, pollingInterval, setPollingInterval, hasFinishedPronameFilter}) {
  return (
    <Stack gap={2}>
      <Box>
        <NewJob data={data} pronameFilterData={pronameFilterData} isRunning={isRunning} pollingInterval={pollingInterval} setPollingInterval={setPollingInterval} hasFinishedPronameFilter={hasFinishedPronameFilter} />
      </Box>
    </Stack>
  );
}

function InfoDrawer() {
  return (
    <Fragment>
      <Stack gap={2}>
        <InfoHeader>Filter Reads</InfoHeader>
        <InfoBody>
          proname_filter ...
        </InfoBody>
      </Stack>
    </Fragment>
  );
}

function NewJob({data, pronameFilterData, isRunning, pollingInterval, setPollingInterval, hasFinishedPronameFilter}) {
  const [form, setForm] = useState({
    dataType: "simplex",
    minLength: 1,
    maxLength: 5000,
    quality: 15,
  });
  const [errors, setErrors] = useState({});
  const pid = selectProjectId() || "";
  const [open, setOpen] = useState(false);
  const [openJobIndex, setOpenJobIndex] = useState(null);
  const [openResultType, setOpenResultType] = useState("table");
  const [selectedResults, setSelectedResults] = useState({});
  const [pronameFilter] = usePronameFilterMutation();
  const dispatch = useAppDispatch();
  const isProjectOwner = selectIsProjectOwner();
  const hasFinishedPronameImportJob = !!data?.pronameImport?.jobs?.some(
    job => job.status === "FINISHED"
  );
  const canRun = isProjectOwner && hasFinishedPronameImportJob;
  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  };
  useEffect(() => {
    if (pollingInterval > 0 && !isRunning) {
      setPollingInterval(0);
    }
    if (pollingInterval === 0 && isRunning) {
      setPollingInterval(10000);
    }
  }, [isRunning, pollingInterval]);

  const handleSubmitJob = async () => {
    const newErrors = {};

    const min = Number(form.minLength);
    const max = Number(form.maxLength);
    const q = Number(form.quality);

    if (min < 1 || min > 5000) {
      newErrors.minLength = "Must be between 1 and 5000";
    }

    if (max < 1 || max > 10000) {
      newErrors.maxLength = "Must be between 1 and 10000";
    }

    if (min && max && min > max) {
      newErrors.minLength = "Must be ≤ max length";
    }

    if (q < 0 || q > 60 || !q) {
      newErrors.quality = "Must be between 0 and 60";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      dispatch(showSnackbar(newErrors?.minLength || newErrors?.maxLength || newErrors?.quality || "Bad data", "error"));
      return;
    }
    const payload = {
      pid,
      dataType: form.dataType,
      filtminlength: min,
      filtmaxlength: max,
      filtminqual: q,
    };

    try {
      await pronameFilter(payload).unwrap();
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
            jobType="pronameFilter"
            jobIndex={openJobIndex ?? 0}
            resultType={openResultType}
            listView
            onClose={handleClose}
          />
        )}

        {/* Existing finished jobs dropdowns */}
        <Qiime2Selector
          jobName={"pronameFilter"}
          data={pronameFilterData}
          selectedResults={selectedResults}
          setSelectedResults={setSelectedResults}
          setOpen={setOpen}
          setOpenJobIndex={setOpenJobIndex}
          setOpenResultType={setOpenResultType}
        />
        {/* New Job Submission Form */}
        {canRun && (<Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <FormControl fullWidth>
            <InputLabel>Data Type</InputLabel>
            <MUISelect
              value={form.dataType}
              label="Data Type"
              onChange={handleChange("dataType")}
            >
              <MenuItem value="simplex">Simplex</MenuItem>
              <MenuItem value="duplex">Duplex</MenuItem>
              <MenuItem value="both">Both</MenuItem>
            </MUISelect>
          </FormControl>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <TextField
            label="Minimum Read Length"
            type="number"
            value={form.minLength}
            onChange={handleChange("minLength")}
            inputProps={{ min: 1, max: 5000 }}
            error={!!errors.minLength}
            helperText={errors.minLength}
            fullWidth
          />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <TextField
            label="Maximum Read Length"
            type="number"
            value={form.maxLength}
            onChange={handleChange("maxLength")}
            inputProps={{ min: 1, max: 10000 }}
            error={!!errors.maxLength}
            helperText={errors.maxLength}
            fullWidth
          />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <TextField
            label="Quality Score Threshold"
            type="number"
            value={form.quality}
            onChange={handleChange("quality")}
            inputProps={{ min: 0, max: 60 }}
            error={!!errors.quality}
            helperText={errors.quality}
            fullWidth
          />
          </Grid>
        </Grid>)}
        {isRunning && (
          <CircularProgress size={24} />
        )}
        {canRun && !isRunning && (<Box>
          <Button onClick={handleSubmitJob}>Submit Job</Button>
        </Box>)}
        {isProjectOwner && !hasFinishedPronameImportJob && (
          'Filter Reads cannot run until Proname Import is finished.'
        )}
        {!isRunning && !isProjectOwner && !hasFinishedPronameImportJob && (
          'Job not yet run.'
        )}
      </Stack>
  );
}
