import { Box, Button, Stack } from "@mui/material";
import { ToggleButton, styled, toggleButtonClasses } from "@mui/material";
import { GridToolbarContainer, useGridApiContext } from "@mui/x-data-grid-pro";
import React, { useState } from "react";
//import { useState } from "react";
//import { white } from "../../components/Colors";
import { blue } from "../../components/Colors";

/*const StyledToggle=styled(ToggleButton)(({theme})=>({
    [`& .${toggleButtonClasses.selected}`]:{
        backgroundColor:blue,
        opacity:'100%'
    }
}));*/
export function ViewSeqToolbar(props){
    const {checkboxSelection, setCheckboxSelection}=props
    const apiRef=useGridApiContext();
    const selected=apiRef.current.getSelectedRows()
   
    /*const messages=['Enable', 'Disable']
    const newMap=new Map(
        [...selected].filter(([key, val])=>val )
    )
   const handleClick=()=>{

   }*/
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
