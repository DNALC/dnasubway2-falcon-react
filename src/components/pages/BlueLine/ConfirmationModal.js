import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  Typography,
} from "@mui/material";
import { useGridApiContext } from "@mui/x-data-grid-pro";
import React, { Fragment } from "react";

/**
 * ConfirmationModal is a reusable modal dialog component for confirming user actions.
 *
 * @component
 * @param {Object} props - Component props.
 * @param {string|React.ReactNode} props.message - The message to display in the modal.
 * @param {boolean} props.open - Controls whether the modal is open.
 * @param {function} props.onClose - Callback fired when the modal requests to be closed.
 * @param {function} props.handleCancel - Callback fired when the "Cancel" button is clicked.
 * @param {function} props.handleConfirm - Callback fired when the "Confirm" button is clicked.
 * @param {string} [props.id] - Optional id for the modal.
 * @param {string} [props.confirmLabel='Confirm'] - Label for the confirm button.
 * @param ...Object [props.other] - Additional props passed to the Dialog component.
 * @returns {React.ReactElement} The rendered confirmation modal dialog.
 */
export default function ConfirmationModal(props) {
  const {
    message,
    open,
    onClose,
    handleCancel,
    handleConfirm,
    id,
    confirmLabel = "Confirm",
    ...other
  } = props;

  return (
    <Fragment>
      <Dialog
        closeAfterTransition={false}
        open={open}
        aria-labelledby="dialog-message"
        maxWidth="xs"
        {...other}
      >
        <DialogContent id="dialog-message">{message}</DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleCancel} variant="text">
            Cancel
          </Button>
          <Button variant="contained" onClick={handleConfirm}>
            {confirmLabel}
          </Button>
        </DialogActions>
      </Dialog>
    </Fragment>
  );
}
