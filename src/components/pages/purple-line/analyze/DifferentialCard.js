import React, { Fragment, useState, useEffect } from "react";
import ContentCard from "../ContentCard";
import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  FormGroup,
  MenuItem,
  Stack,
  TextField,
} from "@mui/material";
import SelectLabel from "components/pages/BlueLine/components/SelectLabel";
import { InfoBody, InfoHeader } from "components/pages/InfoDrawer";
import { useGetMetadataContentQuery } from "features/api/purpleSlice.ts";
import { selectProjectId, useGetProjectQuery, selectIsProjectOwner } from "features/api/apiSlice.ts";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";
import Qiime2ResultsDialog from "../Qiime2ResultsDialog";
import Qiime2Selector from "../Qiime2Selector";
import { useAncomMutation } from "features/api/purpleSlice.ts";

export default function DifferentialCard() {
  const [pollingInterval, setPollingInterval] = useState(0);
  const { data } = useGetProjectQuery(undefined, { pollingInterval: pollingInterval, skipPollingIfUnfocused: true });
  const ancomData = data?.ancom;
  const hasFinishedAncom = ancomData?.jobs?.some((job) => job?.status === "FINISHED");
  const isRunning = ancomData && Object.keys(ancomData).length > 0 && ancomData?.running;
  const iconType = isRunning ? "running" : hasFinishedAncom ? "finished" : "not-started";
  return (
    <ContentCard
      title="Differential Abundance"
      iconType={iconType}
      content={<Content data={data} ancomData={ancomData} hasFinishedAncom={hasFinishedAncom} isRunning={isRunning} pollingInterval={pollingInterval} setPollingInterval={setPollingInterval} />}
      infoDrawer={{ title: "Differential Abundance", body: <InfoDrawer /> }}
    />
  );
}
function Content({data, ancomData, isRunning, pollingInterval, setPollingInterval, hasFinishedAncom}) {
  const reservedNames = [
    "id",
    "sampleid",
    "sample id",
    "sample-id",
    "featureid",
    "feature id",
    "feature-id",
  ];

  const exactReservedNames = [
    "#SampleID",
    "#Sample ID",
    "#OTUID",
    "#OTU ID",
    "sample_name",
  ];

  const taxonomyLevels = [
    "1. Kingdom",
    "2. Phylum",
    "3. Class",
    "4. Order",
    "5. Family",
    "6. Genus",
    "7. Species",
  ];
  const pid = selectProjectId() || "";
  const [open, setOpen] = useState(false);
  const [openJobIndex, setOpenJobIndex] = useState(null);
  const [openResultType, setOpenResultType] = useState("Heatmap");
  const [selectedResults, setSelectedResults] = useState({});
  const [ancom] = useAncomMutation();
  const dispatch = useAppDispatch();
  const isProjectOwner = selectIsProjectOwner();
  const hasFinishedCoreMetricsJob = !!data?.coremetrics?.jobs?.some(
    job => job.status === "FINISHED"
  );
  const canRun = isProjectOwner && hasFinishedCoreMetricsJob;
  const [selectedHeaders, setSelectedHeaders] = useState([]);
  const [formula, setFormula] = useState("");
  const [taxalevel, setTaxalevel] = useState(0);
  useEffect(() => {
    if (pollingInterval > 0 && !isRunning) {
      setPollingInterval(0);
    }
    if (pollingInterval === 0 && isRunning) {
      setPollingInterval(10000);
    }
  }, [isRunning, pollingInterval, setPollingInterval]);

  const metadataId = data?.used_coremetrics_metadata;
  const { data: metadata } = useGetMetadataContentQuery(metadataId, {skip: !metadataId});
  const { header_data, load_data, types } = metadata || { header_data: [], load_data: [], types: [] };
  const metadataHeaders = header_data.filter(h =>
    !exactReservedNames.includes(h) &&
    !reservedNames.some(r => r.toLowerCase() === h.toLowerCase())
  );
  const categoricalMetadataHeaders = metadataHeaders.length === types.length ? metadataHeaders.filter((value, index) => types[index] !== "numeric") : metadataHeaders;
  // 1. First, define which headers are not entirely empty
  const nonEmptyHeaders = categoricalMetadataHeaders.filter(header => {
    const colIndex = header_data.indexOf(header);
    const columnValues = load_data.map(row => row[colIndex]);

    // Returns true if at least one cell has content
    return columnValues.some(v => v !== null && String(v).trim() !== "");
  });

  // 2. Try to filter the non-empty headers further by removing "all unique" columns
  const nonUniqueHeaders = nonEmptyHeaders.filter(header => {
    const colIndex = header_data.indexOf(header);
    const columnValues = load_data.map(row => row[colIndex]);

    // Clean values for accurate comparison
    const cleanedValues = columnValues.map(v => String(v).trim());
    const uniqueValues = new Set(cleanedValues);

    // Returns true if there are duplicate values (not all unique)
    return uniqueValues.size < cleanedValues.length;
  });

  // 3. Final Selection:
  // Use the non-unique list UNLESS it's empty, then fall back to non-empty
  const filteredCategoricalHeaders = nonUniqueHeaders.length > 0 ? nonUniqueHeaders : nonEmptyHeaders;
  const handleToggle = (item) => {
    setSelectedHeaders((prev) => {
      let newValues;

      if (prev.includes(item)) {
        newValues = prev.filter((v) => v !== item);
      } else {
        newValues = [...prev, item];
      }

      setFormula(newValues.join("+"));   // <- build the formula here
      return newValues;
    });
  };
  const handleSubmitJob = async () => {
    if (taxalevel < 1 || taxalevel > 7) {
      dispatch(showSnackbar("Taxonomic Level must be between 1 and 7.", "error"));
      return;
    }
    if (!formula) {
      dispatch(showSnackbar("You must group by at least one column.", "error"));
      return;
    }
    if (formula.length > 512) {
      dispatch(showSnackbar("You can not group by more columns than can be stored in 512 characters.", "error"));
      return;
    }
    const splitFormula = formula.split("+", 2);
    const category = splitFormula.length > 0 ? splitFormula[0] : "";
    if (!category || category.length > 36) {
      dispatch(showSnackbar("Each grouping column name must be 36 characters or less.", "error"));
      return;
    }

    const payload = {
      pid,
      category,
      formula,
      taxalevel
    };

    try {
      await ancom(payload).unwrap();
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
            jobType="ancom"
            jobIndex={openJobIndex ?? 0}
            resultType={openResultType}
            listView
            onClose={handleClose}
          />
        )}
        {/* Existing finished jobs dropdowns */}
        <Qiime2Selector
          jobName={"an"}
          data={ancomData}
          selectedResults={selectedResults}
          setSelectedResults={setSelectedResults}
          setOpen={setOpen}
          setOpenJobIndex={setOpenJobIndex}
          setOpenResultType={setOpenResultType}
        />
      {canRun && (
      <Box sx={{ maxWidth: "300px" }}>
        <SelectLabel>Group By</SelectLabel>
        <FormGroup>
          {filteredCategoricalHeaders.map((item, index) => (
            <FormControlLabel
              key={index}
              control={<Checkbox color="secondary.main" checked={selectedHeaders.includes(item)} onChange={() => handleToggle(item)} />}
              label={`${item}`}
              sx={{
                textTransform: "capitalize",
                mb: 0,
              }}
            />
          ))}
        </FormGroup>
      </Box>
      )}
      {canRun && (
      <Box maxWidth={"300px"}>
        <TextField
          label="Level of Taxonomy"
          variant="standard"
          fullWidth={false}
          select
          slots={{ inputLabel: SelectLabel }}
          slotProps={{ htmlInput: { min: 0, max: 7 }, inputLabel: { shrink: true } }}
          value={taxalevel}
          onChange={(e) => setTaxalevel(Number(e.target.value))}
        >
          {taxonomyLevels.map((level, index) => (
            <MenuItem key={level} value={index + 1}>
              {level}
            </MenuItem>
          ))}
        </TextField>
      </Box>
      )}
      {isRunning && (
        <CircularProgress size={24} />
      )}
      {canRun && !isRunning && (<Box>
        <Button onClick={handleSubmitJob}>Submit Job</Button>
      </Box>)}
      {!canRun && isProjectOwner && !isRunning && (
        'Differential Analysis cannot run until Core Metrics has run.'
      )}
      {!isRunning && !isProjectOwner && !hasFinishedAncom && (
        'Job not yet run.'
      )}
    </Stack>
  );
}

function InfoDrawer() {
  return (
    <Fragment>
      <Stack gap={2}>
        <InfoHeader>Differential Abundance</InfoHeader>
        <InfoBody>
          If you have more than one, set a core metrics job as primary to 
          perform differential abundance on it. Choose one or more metadata
          categories by which to group the analysis, and a taxonomic level by
          which to summarize the analysis, then click "Submit job".
          <br />
          You can then visualize balances on a heatmap to see which groups of
          taxa they represent.
        </InfoBody>
      </Stack>
    </Fragment>
  );
}
