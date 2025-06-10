import { Check, FilterAlt } from "@mui/icons-material";
import { Box, Button, buttonClasses, iconButtonClasses, outlinedInputClasses, Stack, Tooltip, Typography } from "@mui/material";

import { GridToolbarContainer, GridToolbarQuickFilter, selectedGridRowsCountSelector, selectedGridRowsSelector, useGridApiContext, useGridSelector } from "@mui/x-data-grid-pro";
import { postData } from "components/pages/FetchData";
import React, { Fragment, useEffect, useRef, useState } from "react";
import AlertSnackbar from "../../components/AlertSnackbar";
import { NanoToolbarFilter } from "./NanoToolbarFilter";
import { blue, darkBlue } from "../../components/Colors";
import { MedakaIcon, PorechopIcon } from "./NanoEdit";
import { ButtonTooltip } from "components/pages/ButtonTooltip";
import { useAppSelector } from "app/hooks.ts";
import { selectNano, selectProjectId } from "features/api/apiSlice.ts";
import { useRunFastpMutation, useRunMedakaMutation, useRunPorechopMutation } from "features/api/blueSlice.ts";


// function Medaka(props){
//     return(
//         <Box>
//             <Button
//             variant='contained'
//             sx={{boxShadow:'none'}}
            
//             >
//                 Build Consensus
//             </Button>
//         </Box>
//     )

// }
// function Porechop(props){
//     return(
//         <Box>
//             <Button>
//                 Remove Adapters
//             </Button>
//         </Box>
//     )


// }  

// function Fastp(props){
//     const { selected, selectedId, projectData, handleFastp}=props;
//      const allSelectedRun = selected && selected.length > 0
//     ? selected.every(id => {
//       const selection = seqs.find(itm => itm.nanopore_sequence_id === id);
//       return selection?.fastp_run ?? false;
//     })
//     : false;
//     const allSelectedDone = selected && selected.length > 0
//     ? selected.every(id => {
//       const selection = projectData?.project?.nanopore_sequences.find(itm => itm.nanopore_sequence_id === id);
//       return selection?.fastp_result ?? false;
//     })
//     : false;
//     const selectedData = projectData?.project?.nanopore_sequences.find((itm) => itm.nanopore_sequence_id == selectedId);
    

//     return(
//         <Box>
//               <Button
//                onClick={handleFastp} 
//                 >
//                 Fastp
//                 </Button>
              
//         </Box>
//     )


// }

// export function ButtonTooltip(props){
//     const {selected, clickHandler, icon, children}=props
//  const [open, setOpen]=useState(false);
// const [loading, setLoading]=useState(false)

//  useEffect(()=>{
//     if (selected){
//         setOpen(false)
//     }
//     const timeout=setTimeout(()=>{
//         setLoading(false);
    
//     }, 2000); 
  
//     return () => clearTimeout(timeout)
// //add loading to button after MUI update
   
//  }, [loading, setLoading])
//  const handleClose=()=>{
//     setOpen(false);
//  }
//  const handleOpen=()=>{
//     setOpen(true);
//  }
// const handleClick=()=>{
//     clickHandler();
//     setLoading(true);
   

// }

//  return(
//     <Tooltip 
//     title='Select Sequences to run' 
//     arrow 
//     disableHoverListener 
//     disableFocusListener 
//     disableTouchListener 
//     open={open} onClose={handleClose} onOpen={handleOpen} >
//        <Button
       
//        onClick={selected?handleClick:handleOpen} 
//        variant="contained"
//        size="small"
//        startIcon={icon}
//        >
//             {children}
//        </Button>
//     </Tooltip>
//  )
    
// }
export function NanoEditToolbar(){
   
        const [runFastp, {...fastpOther}]=useRunFastpMutation();
        const [runPorechop, {...porechopOther}]=useRunPorechopMutation();
        const [runMedaka, {...medakaOther}]=useRunMedakaMutation();
    const seqs=useAppSelector(selectNano)||[];
    const apiRef = useGridApiContext();
    const selectedRows = useGridSelector(apiRef, selectedGridRowsSelector);
    const selectionCount = selectedRows.size;
    const showSelectionOptions = selectionCount > 0;
    const selected= Array.from(selectedRows.keys())
    const selectedId = selected && selected.length === 1 ? selected[0] : undefined;
    const allIds=apiRef.current.getAllRowIds();
    const [allRows, setAllRows]=useState(true);
    const pid=selectProjectId();
    const pidRef=useRef(pid);
    useEffect(()=>{
        pidRef.current=pid
    },[pid])

//     const [disabled, setDisabled]=useState({fastp: true, porechop:  true, medaka: true})

// useEffect(()=>{
//     if (selectedRows.size>0){
//         setDisabled({...disabled, fastp:false})
        
//     }else{
//         setDisabled({fastp:true, porechop:true, medaka:true})
//     }
// })

const allFastp=seqs?.every((item)=>item.fastp_result)
const allPorechop=seqs?.every((item)=>item.porechop_result)
const allMedaka=seqs?.every((item)=>item.medaka_result)


const handleFastp=()=>{
  
         runFastp({"pid": pidRef.current, "nanopore_sequence_id":allIds })  
}
const handlePorechop =()=>{   
    
    runPorechop( {"pid": pidRef.current, "nanopore_sequence_id":allIds })   
} 

const handleMedaka=()=>{
    runMedaka( {"pid": pidRef.current, "nanopore_sequence_id":allIds })
    
}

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
return(
    <GridToolbarContainer
    sx={{
       
        fontFamily:'poppins',
        position: 'relative',
        borderBottom: '1px solid',
        borderColor: 'divider',
        justifyContent:'end',
        px: 1,
        
        gap: 0,
    }}
    >
        
            <Stack columnGap={1} sx={{justifyContent:'end', py:1}}>
                {/* <Typography variant="body2">Run tools for ALL reads:</Typography> */}

            {/* <AlertSnackbar severity={severity} open={open} setOpen={setOpen} key={key}></AlertSnackbar> */}
            <Stack direction={'row'} gap={1}  alignItems={'center'} justifyContent={'end'}>
                {/* <Typography variant="body2">Run:</Typography> */}
              {/* <Fastp handleFastp={handleFastp} selectedId={selectedId} selected={selected} projectData={projectData}/> */}
               
             
                  
                
                <Box>
                    <ButtonTooltip
                    onClick={handleFastp}
                    buttonProps={{
                        // startIcon:<FilterAlt/>,
                        size:'small',
                        sx:{
                            backgroundColor:allFastp?'grey':blue
                        }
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
                    conditionTest={allFastp}
                    onClick={handlePorechop}
                    buttonProps={{
                        // startIcon:<PorechopIcon/>,
                        size:'small',
                        sx:{
                            backgroundColor:(allFastp && !allPorechop)?blue:'grey'
                        }
                    }}
                    tooltipProps={{
                        title:'Complete Fastp before running Porechop'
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
                    conditionTest={allPorechop}
                    
                    onClick={handleMedaka}
                    buttonProps={{
                        // startIcon:<MedakaIcon/>,
                        size:'small',
                        sx:{
                            backgroundColor:(allPorechop & !allMedaka)?blue:'grey'
                        }
                    }}
                    
                    tooltipProps={{
                        title:'Complete Porechop before running Medaka'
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
)
}