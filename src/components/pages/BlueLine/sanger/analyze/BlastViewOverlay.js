import { Close } from "@mui/icons-material";
//import { DialogActions } from "@mui/material";
import { Dialog, IconButton, Stack, Typography } from "@mui/material";
import { DrawerHeader } from "components/pages/user-dashboard/GridUserProjects/ProjectDrawer";
import React, { useContext } from "react";
import { ProjectDataContext } from "../../Starter";
import BlastData from "./BlastData";


function OverlayContainer(props){
    //const {children, anchor, width=320, onClose, ...other}=props;
    const {children, anchor, onClose, ...other}=props;
    return(
        <Dialog
        {...other}
         closeAfterTransition={false}
         aria-labelledby="dialog-title"
        onClose={onClose}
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
function OverlayContent(props){

    const {selectedId, onClose}=props;
    return(
       
            
            
                <BlastData  currentId={selectedId} handleParentModalClose={onClose}></BlastData>
             
        
    )
}

export function BlastViewOverlay(props){
    const { selectedId, onClose, ...other}=props;


    return(
        <OverlayContainer onClose={onClose} {...other}>
            <DrawerHeader>
                <Stack direction={'row'} sx={{ justifyContent:'space-between', width:'100%'}}>
                    <Typography variant="h6" id='dialog-title'>BLAST Results</Typography>
                    <IconButton aria-label='close' onClick={onClose}><Close/></IconButton>
                </Stack>

            </DrawerHeader>
            <OverlayContent selectedId={selectedId} onClose={onClose}></OverlayContent>
            
        </OverlayContainer>
        

    )
}
