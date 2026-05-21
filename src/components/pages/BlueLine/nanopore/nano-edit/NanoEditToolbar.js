import React, { useState, useEffect, useRef } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography,
} from "@mui/material";
import { CloudUpload } from "@mui/icons-material";

import {
  GridToolbarContainer,
  useGridApiContext,
} from "@mui/x-data-grid-pro";
import { blue } from "../../components/Colors";
import { ButtonTooltip } from "components/pages/ButtonTooltip";
import { useAppDispatch, useAppSelector } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";
import {
  selectNano,
  selectProjectId,
  selectIsProjectOwner,
} from "features/api/apiSlice.ts";
import {
  useGetMedakaReferencesQuery,
  useRunFastpMutation,
  useRunMedakaMutation,
  useRunPorechopMutation,
} from "features/api/blueSlice.ts";

const validateAndConvertFASTA = async (file) => {
  const text = await file.text();
  const lines = text.trim().split('\n');

  // 1. Check for single header starting with '>'
  if (!lines[0].startsWith('>')) {
    throw new Error("Invalid FASTA: Must start with a '>' header line.");
  }

  // 2. Ensure only one sequence (only one header line)
  const headerCount = lines.filter(line => line.startsWith('>')).length;
  if (headerCount > 1) {
    throw new Error("Invalid FASTA: Please upload a single-sequence file only.");
  }

  // 3. Validate DNA sequence (A, C, T, G)
  const sequence = lines.slice(1).join('').replace(/\s/g, '').toUpperCase();
  if (!/^[ACTG]+$/.test(sequence)) {
    throw new Error("Invalid FASTA: Sequence must only contain A, C, T, and G.");
  }

  return text;
};

export const MedakaOptionsDialog = ({
  open,
  handleClose,
  pidRef,
  nanoporeId, // Can be a string (single) or an array (all)
  onSuccess
}) => {
  const { data: medakaReferences } = useGetMedakaReferencesQuery();
  const [refChoice, setRefChoice] = useState('');
  const [customFile, setCustomFile] = useState(null);
  const [error, setError] = useState('');
  const [runMedaka] = useRunMedakaMutation();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (open && medakaReferences?.length > 0) {
      setCustomFile(null);
      setError('');
    }
  }, [open, medakaReferences]);

  const onMedakaRun = async () => {
    setError('');
    let referenceFileString = null;

    if (refChoice === 'custom') {
      if (!customFile) {
        setError("Please upload a FASTA file.");
        return;
      }
      try {
        referenceFileString = await validateAndConvertFASTA(customFile);
      } catch (err) {
        setError(err.message);
        return;
      }
    }
    try {
      await runMedaka({
        pid: pidRef.current,
        nanopore_sequence_id: nanoporeId,
        reference_choice: refChoice,
        reference_file: referenceFileString
      }).unwrap();
      if (onSuccess) onSuccess();
      handleClose();
    } catch (err) {
      dispatch(showSnackbar(err?.data?.error || "Failed to run Medaka", "error"));
      setError(err?.data?.error || "Failed to run Medaka");
    }
    handleClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
      <DialogTitle>Medaka Options</DialogTitle>
      <DialogContent>
        <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 3 }}>
          <FormControl fullWidth>
            <InputLabel id="medaka-ref-label" shrink>Reference FASTA</InputLabel>
            <Select
              labelId="medaka-ref-label"
              value={refChoice}
              displayEmpty
              label="Reference FASTA"
              onChange={(e) => {
                setRefChoice(e.target.value);
                setError('');
              }}
            >
              <MenuItem value="" key="denovo">
                De Novo (No Reference)
              </MenuItem>
              {medakaReferences?.map((val) => (
                <MenuItem value={val} key={val}>
                  {val === 'custom' ? 'Custom Reference...' : val}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {refChoice === 'custom' && (
            <Box>
              <Typography variant="body2" sx={{ mb: 1 }}>Upload Single-Sequence FASTA:</Typography>
              <Button
                variant="outlined"
                component="label"
                fullWidth
                startIcon={<CloudUpload />}
                sx={{ py: 2, borderStyle: 'dashed' }}
              >
                {customFile ? customFile.name : "Upload .FASTA File"}
                <input
                  hidden
                  type="file"
                  accept=".fasta,.fa"
                  onChange={(e) => setCustomFile(e.target.files[0])}
                />
              </Button>
              {error && (
                <Typography color="error" variant="caption" sx={{ display: 'block', mt: 1 }}>
                  {error}
                </Typography>
              )}
            </Box>
          )}
        </Box>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'space-between', px: 3, pb: 2 }}>
        <Button onClick={handleClose} color="inherit">
          Close
        </Button>
        <Button onClick={onMedakaRun} variant="contained" color="primary">
          Run Medaka {Array.isArray(nanoporeId) ? `(${nanoporeId.length} samples)` : ''}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

/**
 * NanoEditToolbar component provides a toolbar for running Fastp, Porechop, and Medaka tools
 * on all nanopore sequencing reads within a project. It displays buttons to trigger each tool,
 * with conditional enabling and tooltips based on the completion status of previous steps.
 *
 * - Fastp can be run on all reads.
 * - Porechop is enabled only after Fastp has completed for all reads.
 * - Medaka is enabled only after Porechop has completed for all reads.
 *
 * Uses Redux selectors and RTK Query mutations for state and API interactions.
 *
 * @component
 * @returns {JSX.Element} The rendered toolbar component for nanopore sequence editing.
 */
export function NanoEditToolbar() {
  const [medakaOpen, setMedakaOpen] = useState(false);
  const [runFastp] = useRunFastpMutation();
  const [runPorechop] = useRunPorechopMutation();
  const seqs = useAppSelector(selectNano) || [];
  const apiRef = useGridApiContext();
  const allIds = apiRef.current.getAllRowIds();
  const pid = selectProjectId();
  const isProjectOwner = selectIsProjectOwner();
  const pidRef = useRef(pid);
  useEffect(() => {
    pidRef.current = pid;
  }, [pid]);

  //     const [disabled, setDisabled]=useState({fastp: true, porechop:  true, medaka: true})

  // useEffect(()=>{
  //     if (selectedRows.size>0){
  //         setDisabled({...disabled, fastp:false})

  //     }else{
  //         setDisabled({fastp:true, porechop:true, medaka:true})
  //     }
  // })

  const allFastp = seqs?.every((item) => item.fastp_result);
  const allPorechop = seqs?.every((item) => item.porechop_result);
  const allMedaka = seqs?.every((item) => item.medaka_result);
  //const canMedaka = seqs?.length > 0;
  const canMedaka = allPorechop && !allMedaka;

  const handleFastp = () => {
    runFastp({ pid: pidRef.current, nanopore_sequence_id: allIds });
  };
  const handlePorechop = () => {
    runPorechop({ pid: pidRef.current, nanopore_sequence_id: allIds });
  };

  //  const buttonProps={
  //         allRanProps:{
  //             disabled:true,
  //             color:'success',
  //             startIcon:<Check/>
  //         },
  //         standardProps:{
  //             disabled:false,
  //             onClick:handleFastp

  //         }
  //     }
  if (!isProjectOwner) return;
  return (
    <GridToolbarContainer
      sx={{
        fontFamily: "poppins",
        position: "relative",
        borderBottom: "1px solid",
        borderColor: "divider",
        justifyContent: "end",
        px: 1,

        gap: 0,
      }}
    >
      <Stack columnGap={1} sx={{ justifyContent: "end", py: 1 }}>
        {/* <Typography variant="body2">Run tools for ALL reads:</Typography> */}

        {/* <AlertSnackbar severity={severity} open={open} setOpen={setOpen} key={key}></AlertSnackbar> */}
        <Stack
          direction={"row"}
          gap={1}
          alignItems={"center"}
          justifyContent={"end"}
        >
          {/* <Typography variant="body2">Run:</Typography> */}
          {/* <Fastp handleFastp={handleFastp} selectedId={selectedId} selected={selected} projectData={projectData}/> */}

          <Box>
            <ButtonTooltip
              onClick={handleFastp}
              buttonProps={{
                // startIcon:<FilterAlt/>,
                disabled: allFastp,
                variant: "contained",
                size: "small",
                sx: {
                  backgroundColor: allFastp ? "grey" : blue,
                },
              }}
            >
              Fastp All
            </ButtonTooltip>
            {/* <ButtonTooltip
                    selected={showSelectionOptions}
                    clickHandler={handleFastp}
                    icon={<FilterAlt/>}
                    >
                        Fastp
                    </ButtonTooltip> */}

            {/* <Button 
                onTouchStart={handlePopper}
                ref={fastpRef}
                onClick={handleFastp} 
                variant="contained"
                size="small"
                startIcon={<FilterAlt/>}
                >
                    Fastp
                </Button> */}
          </Box>

          <Box>
            <ButtonTooltip
              enableConditions
              variant="contained"
              conditionTest={allFastp}
              onClick={handlePorechop}
              buttonProps={{
                // startIcon:<PorechopIcon/>,
                size: "small",
                sx: {
                  backgroundColor: allFastp && !allPorechop ? blue : "grey",
                },
              }}
              tooltipProps={{
                title: "Complete Fastp before running Porechop",
              }}
            >
              Porechop All
            </ButtonTooltip>
            {/* <Button 
              
                onClick={handlePorechop} 
                variant="contained"
                size="small"
                // disabled={!showSelectionOptions}
                startIcon={<PorechopIcon sx={{color:'inherit'}}/>}
                >
                   Porechop
                </Button>*/}
          </Box>
          <Box>
            <ButtonTooltip
              enableConditions
              variant="contained"
              conditionTest={canMedaka}
              onClick={() => setMedakaOpen(true)}
              buttonProps={{
                // startIcon:<MedakaIcon/>,
                size: "small",
                sx: {
                  backgroundColor: allPorechop && !allMedaka ? blue : canMedaka && !allMedaka ? "gold" : "grey",
                },
              }}
              tooltipProps={{
                title: "Complete Porechop before running Medaka",
              }}
            >
              Medaka All
            </ButtonTooltip>

            {/* <Button 
                onClick={handleMedaka} 
                variant="contained"
                size="small"
                // disabled={!showSelectionOptions}
                startIcon={<MedakaIcon sx={{color:'inherit'}}/>}
                >
                    Medaka
                    </Button> */}
          </Box>
          <MedakaOptionsDialog open={medakaOpen} handleClose={() => setMedakaOpen(false)} pidRef={pidRef} nanoporeId={allIds} />
        </Stack>
      </Stack>
      {/* <NanoToolbarFilter/> */}
    </GridToolbarContainer>
  );
}
