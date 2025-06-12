import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material";
import React from "react";

export default function WarningDialog(props){
    
    return(
        <DialogComponent {...props}></DialogComponent>
    )
}

function DialogComponent(props){
const {open, onClose, title, content, actionButtons, ...other}=props
    return(
        <Dialog
         closeAfterTransition={false}
        open={open}
        onClose={onClose}
        aria-labelledby="warning-dialog-title"
        aria-describedby="warning-dialog-title"
        >
            <DialogTitle id='warning-dialog-title'>
                {title}
            </DialogTitle>
            <DialogContent id='warning-dialog-content'>
                <DialogContentText>
                {content}
                </DialogContentText>
            </DialogContent>
            <DialogActions>
                {actionButtons}
                
            </DialogActions>
        </Dialog>
    )
}