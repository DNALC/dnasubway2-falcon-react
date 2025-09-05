import { Button, DialogContent, Typography } from "@mui/material";
import React, { Fragment } from "react";

export default function NanoUploadOverlay() {
  const [Open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  return (
    <Fragment>
      <Button onClick={handleOpen}>Upload From Device</Button>
    </Fragment>
  );
}

function OverlayContent() {
  return (
    <DialogContent>
      <Typography variant="h6">
        What type of upload would you like to perform?
      </Typography>
      <Button>Upload nested folders (fastq_pass)</Button>
      <Button>Upload multiple files (fastq)</Button>
    </DialogContent>
  );
}
