import { Check, FilterAlt } from "@mui/icons-material";
import { Box, Button, buttonClasses, iconButtonClasses, outlinedInputClasses, Stack, Tooltip, Typography } from "@mui/material";

import { GridToolbarContainer, GridToolbarQuickFilter, selectedGridRowsCountSelector, selectedGridRowsSelector, useGridApiContext, useGridSelector } from "@mui/x-data-grid-pro";
import { postData } from "components/pages/FetchData";
import React, { Fragment, useEffect, useRef, useState } from "react";
import AlertSnackbar from "../../components/AlertSnackbar";
import { NanoToolbarFilter } from "./NanoToolbarFilter";
import { darkBlue } from "../../components/Colors";
import { MedakaIcon, PorechopIcon } from "./NanoEdit";


function Medaka(props){
    return(
        <Box>
            <Button
            variant='contained'
            sx={{boxShadow:'none'}}
            
            >
                Build Consensus
            </Button>
        </Box>
    )

}
function Porechop(props){
    return(
        <Box>
            <Button>
                Remove Adapters
            </Button>
        </Box>
    )


}  

function Fastp(props){
    const { selected, selectedId, projectData, handleFastp}=props;
     const allSelectedRun = selected && selected.length > 0
    ? selected.every(id => {
      const selection = projectData?.project?.nanopore_sequences.find(itm => itm.nanopore_sequence_id === id);
      return selection?.fastp_run ?? false;
    })
    : false;
    const allSelectedDone = selected && selected.length > 0
    ? selected.every(id => {
      const selection = projectData?.project?.nanopore_sequences.find(itm => itm.nanopore_sequence_id === id);
      return selection?.fastp_result ?? false;
    })
    : false;
    const selectedData = projectData?.project?.nanopore_sequences.find((itm) => itm.nanopore_sequence_id == selectedId);
    

    return(
        <Box>
              <Button
               onClick={handleFastp} 
                >
                Fastp
                </Button>
              
        </Box>
    )


}

function ButtonTooltip(props){
    const {selected, clickHandler, icon, children}=props
 const [open, setOpen]=useState(false);
const [loading, setLoading]=useState(false)

 useEffect(()=>{
    if (selected){
        setOpen(false)
    }
    const timeout=setTimeout(()=>{
        setLoading(false);
    
    }, 2000); 
  
    return () => clearTimeout(timeout)
//add loading to button after MUI update
   
 }, [loading, setLoading])
 const handleClose=()=>{
    setOpen(false);
 }
 const handleOpen=()=>{
    setOpen(true);
 }
const handleClick=()=>{
    clickHandler();
    setLoading(true);
   

}

 return(
    <Tooltip title='Select Sequences to run' arrow open={open} onClose={handleClose} onOpen={handleOpen} >
       <Button
       
       onClick={selected?handleClick:handleOpen} 
       variant="contained"
       size="small"
       startIcon={icon}
       >
            {children}
       </Button>
    </Tooltip>
 )
    
}
export function NanoEditToolbar(props){
    const { projectData}=props

    const apiRef = useGridApiContext();
    const selectedRows = useGridSelector(apiRef, selectedGridRowsSelector);
    const selectionCount = selectedRows.size;
    const showSelectionOptions = selectionCount > 0;
     const selected= Array.from(selectedRows.keys())
    const selectedId = selected && selected.length === 1 ? selected[0] : undefined;
   

//     const [disabled, setDisabled]=useState({fastp: true, porechop:  true, medaka: true})

// useEffect(()=>{
//     if (selectedRows.size>0){
//         setDisabled({...disabled, fastp:false})
        
//     }else{
//         setDisabled({fastp:true, porechop:true, medaka:true})
//     }

// })


const handleFastp=()=>{
  
         postData("run_fastp", {"pid": projectData.project.id, "nanopore_sequence_id":selectedId ? selectedId : selected })
      
    
}
const handlePorechop =()=>{   
    
    postData("run_porechop", {"pid": projectData.project.id, "nanopore_sequence_id":selectedId ? selectedId : selected })   

} 

const handleMedaka=()=>{
    postData("run_medaka", {"pid": projectData.project.id, "nanopore_sequence_id":selectedId ? selectedId : selected })
    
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
      
        px: 1,
        
        gap: 0,
    }}
    >
        <Fragment>
            <Stack direction={{ md:'row',lg:'row', xl:'row'}} columnGap={1} sx={{width:'100%',justifyContent:'space-between', pb:.5}}>

            <GridToolbarQuickFilter
                    variant="outlined"
                    fontFamily='poppins'
                    size='small'

                    // sx={{
                    //     width: '100%',
                    //     maxWidth: 300,
                    //     pb: .25,
                    //     [`& .${iconButtonClasses.root}`]: {
                    //       mr: -0.5,
                    //     },
                    //     [`& .${outlinedInputClasses.root}`]: {
                    //       px: 1,
                    //     },
                    //     [`& .${outlinedInputClasses.notchedOutline}`]: {
                    //       display: 'none',
                    //     },
                    //     [`& .${outlinedInputClasses.root}.Mui-focused .${outlinedInputClasses.notchedOutline}`]:
                    //       {
                    //         display: 'block',
                    //       },
                    //   }}
                    />
            {/* <AlertSnackbar severity={severity} open={open} setOpen={setOpen} key={key}></AlertSnackbar> */}
            <Stack direction={'row'} gap={1}  alignItems={'center'} justifyContent={'end'}>
                {/* <Typography variant="body2">Run:</Typography> */}
              {/* <Fastp handleFastp={handleFastp} selectedId={selectedId} selected={selected} projectData={projectData}/> */}
               
             
                  
                
                <Box>
                    <ButtonTooltip
                    selected={showSelectionOptions}
                    clickHandler={handleFastp}
                    icon={<FilterAlt/>}
                    >
                        Fastp
                    </ButtonTooltip>
              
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
                    selected={showSelectionOptions}
                    clickHandler={handlePorechop}
                    icon={<PorechopIcon/>}
                    >
                        Porechop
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
                    selected={showSelectionOptions}
                    clickHandler={handleMedaka}
                    icon={<MedakaIcon/>}
                    >
                        Medaka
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
        </Fragment>

    </GridToolbarContainer>
)
}