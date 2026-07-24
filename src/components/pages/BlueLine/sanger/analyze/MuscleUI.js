//import { CheckBox, Info, InfoOutlined,  } from "@mui/icons-material";
//import { Button,Dialog, DialogActions, DialogContent,  Checkbox, FormControl, InputLabel, ListItemText, MenuItem, OutlinedInput, useMediaQuery, useTheme, Typography, FormHelperText, Alert } from "@mui/material";
import { Box, Button, Dialog, DialogContent, DialogTitle, IconButton, Stack, ToggleButton, ToggleButtonGroup } from "@mui/material";
import React, { Fragment, useEffect, useMemo, useState } from "react";

import { blue, darkBlue, medGrey, offWhite } from "../../components/Colors.js";
import MuscleViewer from "./MuscleViewer.js";
import MSAViewer from "./MSAViewer.js";
import SelectLabel from "../../components/SelectLabel.js";
import Select from "react-select";
import { ButtonTooltip } from "components/pages/ButtonTooltip.js";
import { Close, FormatListBulleted } from "@mui/icons-material";
import { AddRefOverlay } from "./AddRefOverlay.js";
import {
  api,
  selectProjectId,
  selectIsProjectOwner,
  sequences,
  useGetProjectQuery,
} from "features/api/apiSlice.ts";
import { useRunMuscleMutation } from "features/api/blueSlice.ts";
import { useAppDispatch } from "app/hooks.ts";

/*const styles= ({theme})=>({
root:{
  [theme.breakpoints.down('sm')]:{
    maxWidth:'300px'
  }
}*/

//})
//id of sequence is the same as the source origin of the matching blast hit
// 19147
function filterData(data, source) {
  if (!data || !Array.isArray(data)) return [];
  return data.filter((item) => item.source === source);
}

function useFilterBySource(data, source) {
  const filtered = useMemo(() => filterData(data, source), [data, source]);
  return filtered;
}

/**
 * MuscleUI component provides a user interface for selecting and aligning DNA sequences using MUSCLE.
 *
 * Features:
 * - Allows users to select at least three sequence reads from grouped options (e.g., Blast Hits, Imported, Nanopore, etc.).
 * - Initiates a MUSCLE alignment job and displays loading state while processing.
 * - Displays the alignment results using the MuscleViewer component once available.
 * - Provides an overlay for adding reference data.
 *
 * State Management:
 * - Manages selection, loading, polling interval, and minimum sequence requirements.
 * - Uses project and sequence data from API queries and selectors.
 *
 * @component
 * @returns {JSX.Element} The rendered MuscleUI component.
 */
export default function MuscleUI() {
  const [pollingInterval, setPollingInterval] = useState(0);
  const [minimumSeqs, setMinimumSeqs] = useState(false);
  const [loading, setLoading] = useState(false);
  const [viewer, setViewer] = useState("sequence");
  const [selected, setSelected] = React.useState([]);
  const [open, setOpen] = useState(false);
  const [msaDialogOpen, setMsaDialogOpen] = useState(false);
  const seqs = sequences();
  const pid = selectProjectId();
  const dispatch = useAppDispatch();
  const isProjectOwner = selectIsProjectOwner();
  useEffect(() => {
    if (viewer === "table") {
      setMsaDialogOpen(true);
    } else {
      setMsaDialogOpen(false);
    }
  }, [viewer]);
  useGetProjectQuery(
    undefined,
    { pollingInterval: pollingInterval, skipPollingIfUnfocused: true }
  );

  const data = api.endpoints.getProject.useQueryState().data;
  const analysis = data.analysis;
  const muscle_data = useMemo(
    () => analysis?.muscleData ?? undefined,
    [analysis]
  );
  const muscle_job = useMemo(
    () => analysis?.muscleJob ?? undefined,
    [analysis]
  );
  const [runMuscle] = useRunMuscleMutation();
  const handleRefClick = () => {
    dispatch(api.util.prefetch("getRefs", undefined, { force: true }));
    handleOpen();
  };
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const handleChange = (muscleSelect) => {
    setSelected(muscleSelect.map((item) => item.value));
  };
  const handleClick = async () => {
    try {
      await runMuscle({ pid: pid, file_ids: selected });
      setLoading(true);
      setPollingInterval(7000);
    } catch (err) {
      console.error(err);
    }
  };
  const filteredSequences = useMemo(
    () => seqs?.filter((seq) => !seq.consensus_id && seq.sequence),
    [seqs]
  );
  const allOptions = filteredSequences
    ? filteredSequences.map((item) => ({
        value: item.file_id,
        label: item.display_name,
        source: item.source,
      }))
    : {};
  const blastHitOptions = useFilterBySource(allOptions, "hit");
  //  const muscleOptions=filteredSequences ? filteredSequences.filter((item)=>item.source!=='hit').map((item)=>({ value: item.file_id, label: item.display_name })) : {};
  const refOptions = useFilterBySource(allOptions, "reference");

  const sampleOptions = useFilterBySource(allOptions, "sample");
  const importOptions = useFilterBySource(allOptions, "import");
  const nanoporeOptions = useFilterBySource(allOptions, "nanopore");
  const consensusOptions = useFilterBySource(allOptions, "consensus");
  const uploadOptions = useFilterBySource(allOptions, "upload");
  const boldOptions = useFilterBySource(allOptions, "bold");
  const genbankOptions = useFilterBySource(allOptions, "genbank");
  const pasteOptions = useFilterBySource(allOptions, "paste");
  const savedOptions = useFilterBySource(allOptions, "saved");

  const groupedOptions = useMemo(() => [
    { label: "Blast Hits", options: blastHitOptions },
    { label: "Imported", options: importOptions },
    { label: "Nanopore", options: nanoporeOptions },
    { label: "Consensus", options: consensusOptions },
    { label: "Reference", options: refOptions },
    { label: "Sample", options: sampleOptions },
    { label: "Uploaded", options: uploadOptions },
    { label: "Pasted", options: pasteOptions },
    { label: "Bold", options: boldOptions },
    { label: "GenBank", options: genbankOptions },
    { label: "Saved", options: savedOptions },
  ], [blastHitOptions, importOptions, nanoporeOptions, consensusOptions, refOptions, sampleOptions, uploadOptions, pasteOptions, boldOptions, genbankOptions, savedOptions]);
  const flatOptions = useMemo(
    () => groupedOptions.flatMap(g => g.options),
    [groupedOptions]
  );
  const allValues = useMemo(
    () => flatOptions.map(o => o.value),
    [flatOptions]
  );
  const isAllSelected = selected.length === allValues.length && allValues.length > 0;

  const isNoneSelected = selected.length === 0;

  /*const groupValues = (source) =>
    flatOptions.filter(o => o.source === source).map(o => o.value);

  const isGroupAllSelected = (source) => {
    const vals = groupValues(source);
    return vals.length > 0 && vals.every(v => selected.includes(v));
  };

  const isGroupNoneSelected = (source) => {
    const vals = groupValues(source);
    return vals.every(v => !selected.includes(v));
  };*/

  const selectAll = () => {
    setSelected(flatOptions.map(o => o.value));
  };

  const clearAll = () => {
    setSelected([]);
  };
  /*const selectGroup = (source) => {
    const vals = groupValues(source);
    setSelected(prev => Array.from(new Set([...prev, ...vals])));
  };

  const clearGroup = (source) => {
    const vals = new Set(groupValues(source));
    setSelected(prev => prev.filter(v => !vals.has(v)));
  };
  const hasOptions = (source) =>
    flatOptions.some(o => o.source === source);

  const groups = [
    ["hit", "Blast Hits"],
    ["import", "Imported"],
    ["nanopore", "Nanopore"],
    ["reference", "Reference"],
    ["sample", "Sample"],
    ["upload", "Uploaded"],
    ["paste", "Pasted"],
    ["bold", "Bold"],
    ["genbank", "GenBank"],
    ["saved", "Saved"],
  ];*/

  useEffect(() => {
    if (muscle_job && !muscle_data) {
      setLoading(true);
      setPollingInterval(7000);
    } else {
      setPollingInterval(0);
      setLoading(false);
    }
    const timeout = setTimeout(() => {
      setLoading(false);
    }, 10000);
    return () => clearTimeout(timeout);
  }, [muscle_job, muscle_data]);

  useEffect(() => {
    if (selected.length >= 3) {
      setMinimumSeqs(true);
    } else {
      setMinimumSeqs(false);
    }
  }, [selected, setMinimumSeqs]);
  return (
    <Stack direction={"column"}>
      {isProjectOwner && (
        <>
          <Box pb={2}>
            <Button
              startIcon={<FormatListBulleted />}
              onClick={handleRefClick}
              variant="text"
              sx={{
                textDecoration: "underline",
                "&.Mui-focusVisible, &:hover": {
                  backgroundColor: `${blue} !important`,
                  color: `${offWhite}`,
                },
              }}
            >
              Add/Remove Reference Data
            </Button>
          </Box>
          <AddRefOverlay open={open} onClose={handleClose}></AddRefOverlay>

          <SelectLabel
            children={"Select at least 3 reads to align"}
          ></SelectLabel>
          <Stack direction="row" spacing={1.5} p={1} sx={{ flexWrap: "wrap", gap: 1.5 }}>
            <Stack
              direction="row"
              spacing={0.5}
              alignItems="center"
              sx={{ flexWrap: "nowrap", borderRadius: 1, px: 0.5 }}
            >
              {!isAllSelected && (
                <Button size="small" onClick={selectAll} sx={{ whiteSpace: 'nowrap', minWidth: 'auto' }}>
                  Select All
                </Button>
              )}
              {!isNoneSelected && (
                <Button size="small" onClick={clearAll} sx={{ whiteSpace: 'nowrap', minWidth: 'auto' }}>
                  Clear All
                </Button>
            )}
            </Stack>
          </Stack>
          <Stack gap={2} direction={{ xs: "column", sm: "row" }} width={"100%"}>
            <Select
              styles={{
                container: (base) => ({
                  ...base,
                  fontFamily: "poppins",
                  width: "100%",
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
                  width: "100%",
                  overflow: "hidden",
                  height: "100%",
                }),
                multiValue: (base) => ({
                  ...base,
                }),
                groupHeading: (base) => ({
                  ...base,
                  color: darkBlue,
                  background: medGrey,
                  fontSize: "14px",
                  marginTop: 0,
                  paddingTop: "6px",
                  paddingBottom: "6px",
                }),
              }}
              theme={(theme) => ({
                ...theme,
                colors: {
                  ...theme.colors,
                  primary: darkBlue,
                },
              })}
              isMulti={true}
              isClearable={false}
              name="muscleSelect"
              options={groupedOptions}
              onChange={handleChange}
              closeMenuOnSelect={false}
              closeMenuOnScroll={false}
              blurInputOnSelect={false}
              hideSelectedOptions={false}
              value={flatOptions.filter(o => selected.includes(o.value))}
            ></Select>
            <Box
              alignContent={"end"}
              sx={{ display: "flex", justifyContent: "end" }}
            >
              <ButtonTooltip
                enableConditions
                conditionTest={minimumSeqs}
                loading={loading}
                onClick={handleClick}
                loadingIndicator="Loading..."
                buttonProps={{
                  sx: {
                    height: "44px",
                    // "&.MuiButton-loading": {
                    //   color: "transparent",
                    // },
                  },
                }}
                tooltipProps={{
                  title: "Select at least 3 sequences to MUSCLE",
                }}
              >
                MUSCLE
              </ButtonTooltip>
            </Box>
          </Stack>
        </>
      )}
      <ToggleButtonGroup
        value={viewer}
        exclusive
        size="small"
        sx={{ mb: 2 }}
        onChange={(_, newViewer) => {
          if (newViewer !== null) {
            setViewer(newViewer);
          }
        }}
      >
        <ToggleButton value="sequence">
          Sequence
        </ToggleButton>

        <ToggleButton value="table">
          Table
        </ToggleButton>
      </ToggleButtonGroup>
      {muscle_job && muscle_data && (
        <>
          {viewer === "sequence" && (
            <Box my={1} sx={{ containerType: "inline-size", minWidth: 0 }}>
              <MuscleViewer data={muscle_data} job={muscle_job} />
            </Box>
          )}
          <Dialog
            open={msaDialogOpen}
            onClose={() => {
              setMsaDialogOpen(false);
              setViewer("sequence");
            }}
            maxWidth="xl"
            fullWidth
          >
            <DialogTitle sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              Detailed Alignment
              <IconButton
                aria-label="close"
                onClick={() => {
                  setMsaDialogOpen(false);
                  setViewer("sequence");
                }}
                edge="end"
              >
                <Close />
              </IconButton>
            </DialogTitle>
            <DialogContent sx={{ p: 0 }}>
              <MSAViewer data={muscle_data} />
            </DialogContent>
          </Dialog>
        </>
      )}
    </Stack>
  );
}
