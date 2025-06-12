import { Close, Notes, SsidChart } from "@mui/icons-material";
import { Box, Dialog, IconButton, Stack, styled, ToggleButtonGroup, ToggleButton, Typography, FormHelperText, Button, DialogActions } from "@mui/material";
//import { toggleButtonGroupClasses } from "@mui/material";
import { DrawerHeader } from "components/pages/user-dashboard/GridUserProjects/ProjectDrawer";
import React, { Fragment, useContext, useState } from "react";
import { ProjectDataContext } from "../../Starter";
import ABIViewer from "../../components/ABIViewer";
import { blue } from "../../components/Colors";
import { Icon } from "components/pages/Icons";
import { sequences } from "features/api/apiSlice.ts";


export function ViewSeqsOverlay(props){
    const { params, selectedId, onClose, isBelowMd, ...other } = props;
    //const seqName=params?.row?.name


    return(
        <ViewSeqsOverlayContainer
        fullScreen={isBelowMd}
        onClose={onClose}
        {...other}
        >
                <DrawerHeader>
                    <Stack direction={'row'} justifyContent={'space-between'} width={'100%'}>

                        <Typography textOverflow={'ellipsis'} alignContent={'center'} id='dialog-title'>View Sequence</Typography>
                        <IconButton onClick={onClose} aria-label="close"><Close></Close></IconButton>


                    </Stack>
                </DrawerHeader>
                <OverlayContent selectedId={selectedId}></OverlayContent>
                <DialogActions>

                <Button variant='outlined' onClick={onClose} sx={{m:2}}>Close</Button>

                </DialogActions>
        </ViewSeqsOverlayContainer>
    )
}
const StyledToggleButtonGroup=styled(ToggleButtonGroup)(({theme})=>({
    [`& .MuiToggleButtonGroup-grouped`]:{
        backgroundColor:'white',
        color:blue,
        py:0,
        
      
    },[`& .MuiToggleButtonGroup-selected`]:{
            color:blue
        }
})

)
function OverlayContent(props){
    const seqs=sequences();
    const {selectedId}=props
    const selectedData = selectedId ? seqs?.find((itm) => itm.file_id === selectedId):seqs[0]
    const newArray=selectedData ? Array.from(selectedData?.sequence): [];
    const hasTrace=selectedData?.trace_file_path ? true : false
    const [viewAbi, setViewAbi]=useState(false) 
    

    return(
        <Fragment>
            <Stack sx={{p:2, overflow:'hidden', flexGrow:1}} gap={2}>
                <Stack direction={'row'} sx={{justifyContent:'space-between', flexWrap:'wrap', alignItems:'center' }}>
                <Stack sx={{alignContent:'center'}}>
                      <Typography variant="subtitle1" width='100%' sx={{wordBreak:'break-all', flexWrap:'wrap'}}>{selectedData?.display_name}</Typography>
                </Stack>
                <Stack >
                   <StyledToggleButtonGroup
                   size='small'
                   value={viewAbi}
                   exclusive
                   onChange={(e, val)=> {if (val !== null){ setViewAbi(val)}}}
                   aria-label='View Toggle'
                  
                   >
                    <ToggleButton value={false} aria-label='Text View' ><Notes fontSize="small" sx={{mr:1}}/> Text View</ToggleButton>
                    <ToggleButton value={true} disabled={!hasTrace} aria-label='ABI View'><SsidChart fontSize="small" sx={{mr:1}}/> ABI View</ToggleButton>

                   </StyledToggleButtonGroup>
                   {!hasTrace &&
                   <FormHelperText>*ABI unavailable</FormHelperText>
                   }
                    
                </Stack>
              </Stack>
        {viewAbi ?
              <ABIViewer selectedData={selectedData} show_trimmed={selectedData?.trim_start  || selectedData?.trim_end}></ABIViewer>
              :
              <TextViewer selectedData={selectedData} newArray={newArray}></TextViewer>

        }
        </Stack>
       </Fragment>
    )
   
}
function TextViewer(props){
    const {selectedData, newArray}=props
    return(
        <Box display='flex' flexWrap={'wrap'} overflow={'auto'} >
           
             { selectedData ? newArray.map((element, id)=>
             <Typography px={0.25} fontFamily={'"Courier", monospace'}  key={id} color={element==='A'?'green':element==='T'?'red':element==='C'?'blue':element==='G'?'black':'dimgrey'}>
              {element}
              </Typography>
             ):[]}
          </Box>
    )
}
function ViewSeqsOverlayContainer(props){
    //container
//const { children, anchor, width = 320, ...other } = props;
const { children, anchor, ...other } = props;
return(
    <Dialog
    {...other}
     closeAfterTransition={false}
     aria-labelledby="dialog-title"
    maxWidth='lg'
    fullWidth
    slotProps={{
        paper:{
            sx:{
           
            fontFamily:'poppins',
            minHeight:'500px',
            overflow:'hidden'
            }
        }}}
    >
        {children}
    </Dialog>
)

}
