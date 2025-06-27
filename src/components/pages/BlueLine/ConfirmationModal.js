import { Button, Dialog, DialogActions, DialogContent, Typography } from "@mui/material";
import { useGridApiContext } from "@mui/x-data-grid-pro";
import React, { Fragment } from "react";


export default function ConfirmationModal(props){
const {message,open, onClose,handleCancel, handleConfirm,id,confirmLabel='Confirm', ...other}=props;


    return(
        <Fragment>
        <Dialog
        closeAfterTransition={false}
        open={open}
        aria-labelledby="dialog-message"
        maxWidth='xs'
        {...other}
        >
           <DialogContent id='dialog-message'>
            {message}
           </DialogContent>
           <DialogActions>
            <Button onClick={handleCancel}>Cancel</Button>
            <Button variant='contained' onClick={handleConfirm}>{confirmLabel}</Button>
           </DialogActions>
            
        </Dialog>
        </Fragment>
    )
};

