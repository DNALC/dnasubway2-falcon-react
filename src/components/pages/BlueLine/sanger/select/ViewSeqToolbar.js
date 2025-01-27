import { Box, Button, Stack, styled, ToggleButton, toggleButtonClasses } from "@mui/material";
import { GridToolbarContainer, useGridApiContext } from "@mui/x-data-grid-pro";
import React, { Fragment, useState } from "react";
import { blue, white } from "../../components/Colors";

const StyledToggle=styled(ToggleButton)(({theme})=>({
    [`& .${toggleButtonClasses.selected}`]:{
        backgroundColor:blue,
        opacity:'100%'
    }
}));
export function ViewSeqToolbar(props){
    const {checkboxSelection, setCheckboxSelection}=props
    const apiRef=useGridApiContext();
    const selected=apiRef.current.getSelectedRows()
   
    const messages=['Enable', 'Disable']
    const newMap=new Map(
        [...selected].filter(([key, val])=>val )
    )
   const handleClick=()=>{

   }
    // console.log(newMap)
  
    return(
        <GridToolbarContainer
        sx={{
   
            fontFamily:'poppins',
            position: 'relative',
            borderBottom: '1px solid',
            borderColor: 'divider',
            px: 1,
            gap: 0,
        }}>
            <Fragment>
                <Stack sx={{p:2}}>
                    <Box>
                        {/* <ToggleButton
                        value='multi-select'
                        aria-label="toggle multi-select"
                        size="small"
                        selected={checkboxSelection}
                        onChange={()=>setCheckboxSelection((prevSelection)=>!prevSelection)}
                        sx={{
                           
                                backgroundColor:blue,
                                color:white,
                             
                            
                        }}
                        >
                            Multi-Select
                        </ToggleButton> */}
                         <Button
                    variant="outlined"
                    size="small"
                    onClick={()=>setCheckboxSelection(!checkboxSelection)}>
                        {checkboxSelection? 'Disable':'Enable'} Multi-Select
                    </Button>
                    </Box>
                   
                </Stack>
            </Fragment>

        </GridToolbarContainer>
        
    )

}