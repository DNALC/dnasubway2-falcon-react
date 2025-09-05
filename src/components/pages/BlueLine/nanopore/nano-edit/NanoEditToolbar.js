import { Check, FilterAlt } from "@mui/icons-material";
import {
  Box,
  Button,
  buttonClasses,
  iconButtonClasses,
  outlinedInputClasses,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  GridToolbarContainer,
  GridToolbarQuickFilter,
  gridRowSelectionCountSelector,
  gridRowSelectionIdsSelector,
  useGridApiContext,
  useGridSelector,
} from "@mui/x-data-grid-pro";
import React, { Fragment, useEffect, useRef, useState } from "react";
import AlertSnackbar from "../../components/AlertSnackbar";
import { NanoToolbarFilter } from "./NanoToolbarFilter";
import { blue, darkBlue } from "../../components/Colors";
import { MedakaIcon, PorechopIcon } from "./NanoEdit";
import { ButtonTooltip } from "components/pages/ButtonTooltip";
import { useAppSelector } from "app/hooks.ts";
import {
  selectNano,
  selectProjectId,
  selectIsProjectOwner,
} from "features/api/apiSlice.ts";
import {
  useRunFastpMutation,
  useRunMedakaMutation,
  useRunPorechopMutation,
} from "features/api/blueSlice.ts";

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
  const [runFastp, { ...fastpOther }] = useRunFastpMutation();
  const [runPorechop, { ...porechopOther }] = useRunPorechopMutation();
  const [runMedaka, { ...medakaOther }] = useRunMedakaMutation();
  const seqs = useAppSelector(selectNano) || [];
  const apiRef = useGridApiContext();
  const selectedRows = useGridSelector(apiRef, gridRowSelectionIdsSelector);
  const selectionCount = selectedRows.size;
  const showSelectionOptions = selectionCount > 0;
  const selected = Array.from(selectedRows.keys());
  const selectedId =
    selected && selected.length === 1 ? selected[0] : undefined;
  const allIds = apiRef.current.getAllRowIds();
  const [allRows, setAllRows] = useState(true);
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

  const handleFastp = () => {
    runFastp({ pid: pidRef.current, nanopore_sequence_id: allIds });
  };
  const handlePorechop = () => {
    runPorechop({ pid: pidRef.current, nanopore_sequence_id: allIds });
  };

  const handleMedaka = () => {
    runMedaka({ pid: pidRef.current, nanopore_sequence_id: allIds });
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
              conditionTest={allPorechop}
              onClick={handleMedaka}
              buttonProps={{
                // startIcon:<MedakaIcon/>,
                size: "small",
                sx: {
                  backgroundColor: allPorechop & !allMedaka ? blue : "grey",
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
        </Stack>
      </Stack>
      {/* <NanoToolbarFilter/> */}
    </GridToolbarContainer>
  );
}
