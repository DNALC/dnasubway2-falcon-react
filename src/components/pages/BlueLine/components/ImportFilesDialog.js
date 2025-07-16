import { Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton } from "@mui/material";
//import { Stack, Typography } from "@mui/material";
import React, {  useState } from "react";
//import { Children, Fragment } from "react";
import SavedSequences from "./SavedSequences";
import { useLoaderData } from "react-router-dom";
import { Close } from "@mui/icons-material";
import { ButtonTooltip } from "components/pages/ButtonTooltip";
import { selectProjectId, selectProjectResult, useDuplicateFileMutation } from "features/api/apiSlice.ts";
import { useAppDispatch, useAppSelector } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";

export default function ImportFilesDialog(props){

    
    return(
       <DialogContainer {...props}/>
    
)}

function DialogContainer(props){
    //const {onClose, open, ...other}=props
    const { onClose } = props;
    const pid=selectProjectId();
    const uid=useAppSelector(selectProjectResult).data.user.uid
    const [duplicate, {...other}]=useDuplicateFileMutation();
    const dispatch=useAppDispatch();

    
    
    //const [selectionModel, setSelecteionModel]=useState([]);
    const [selectedIds, setSelectedIds]=useState([]);

      const handleDuplicateSequences = async() => {
        try{
            let resp
            resp=await duplicate({"datafile_id": selectedIds, "pid": pid}).unwrap();
            dispatch(showSnackbar('Saved sequence successfully added to project.', 'success'))

        }catch(err){
            console.error(err.data.error)
            dispatch(showSnackbar(err.data.error, 'error'))
            
        }
        };
    
   
   
    return(
        <Dialog
       {...props}
        closeAfterTransition={false}
        scroll="paper"
        fullWidth
         maxWidth='md'
         aria-labelledby="dialog-title"
        >
            <DialogTitle
            id='dialog-title'
            >
           
             Sequence Collection
               <IconButton
                aria-label='close'
                onClick={onClose}
                sx={{
                position: 'absolute',
                right: 8,
                top: 8,
                
                }}>
                    <Close></Close>
                </IconButton>
         
            </DialogTitle>
            <DialogContent>
            <DialogContentBox
            selectedIds={selectedIds}
            setSelectedIds={setSelectedIds}
            pid={pid}
            uid={uid}
            ></DialogContentBox>
            </DialogContent>
            <DialogActions
            sx={{px:2, py:1}}
            >
               
                <ButtonTooltip
                enableConditions
                conditionTest={selectedIds.length>0}
                onClick={handleDuplicateSequences}
                tooltipProps={{
                    title:'Select sequences to add to project'
                }}
                >
                    Add to Project
                </ButtonTooltip>
                <Button
                onClick={onClose}
                >Close</Button>
            </DialogActions>
        </Dialog>
    )
    
}
function DialogContentBox(props){
    return(
        
        <SavedSequences {...props}></SavedSequences>
    )

}
