import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, FormHelperText, IconButton, Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import React, { useState } from "react";
import { postData, fixup } from "../../../FetchData";
import { blue } from "../../components/Colors.js";
import { Close } from "@mui/icons-material";

function waitForElm(selector) {
    return new Promise(resolve => {
        if (document.querySelector(selector)) {
            return resolve(document.querySelector(selector));
        }

        const observer = new MutationObserver(mutations => {
            if (document.querySelector(selector)) {
                observer.disconnect();
                resolve(document.querySelector(selector));
            }
        });

        // If you get "parameter 1 is not of type 'Node'" error, see https://stackoverflow.com/a/77855838/492336
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    });
}

export default function NanoFastp({projectData, selected}){
  const theme=useTheme();
  const [open, setOpen] = useState(false);
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const handleClickOpen = () => {
    setOpen(true);
    waitForElm("iframe[title='fastp-iframe']").then((elm) => {
        elm.addEventListener("load", (ev) => {
            const summary = ev.target.contentDocument.querySelector("div#summary");
            const tables = summary.querySelectorAll("table");
            tables.forEach((table) => table.style.maxWidth = "100%");
        }, {passive:true});
    });
  };
  const handleClose = () => {
    setOpen(false);
  };
  const selectedId = selected && selected.length === 1 ? selected[0] : undefined;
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
  {(!selectedData?.fastp_run || selectedId === undefined) &&
  <Button
  disabled={selected.length === 0 || (selectedId === undefined && allSelectedRun) ?true:false}
  onClick={() => postData("run_fastp", {"pid": projectData.project.id, "nanopore_sequence_id": selectedId ? selectedId : selected})}
  variant='contained'
  sx={{bgcolor:blue}}
  >
    {allSelectedDone && "View Fastp"}
    {allSelectedRun && !allSelectedDone && "Running..."}
    {!allSelectedRun && "Run Fastp"}
  </Button>
  } 
  {selectedId === undefined && allSelectedDone && <FormHelperText>Select a single sample above to view results</FormHelperText>}
   {selectedData?.fastp_run && selectedData.fastp_result &&
    <React.Fragment>
    <Button
    variant='contained'
    sx={{}}
    onClick={handleClickOpen}
    >
      View Fastp
    </Button>
    <Dialog
     closeAfterTransition={false}
   maxWidth='lg'
   fullWidth
    fullScreen={fullScreen}
    open={open}
    onClose={handleClose}
    aria-labelledby='fastp-dialog'
   >
 <DialogTitle justifyItems={'space-between'}>
    <Stack direction={'row'} justifyContent={'space-between'} alignContent={'center'}>
    <Typography textAlign={'center'} variant='h5'>Fastp Results{selectedData && " for " + selectedData.name}  </Typography>
    <IconButton
aria-label='close'
            onClick={handleClose}
            >
<Close></Close>
            </IconButton>
            </Stack>
 </DialogTitle>
<DialogContent sx={{height:'100dvh', p:.5, overflow:'hidden'}} id='fastp-dialog'>
<iframe width='100%' height='100%' title='fastp-iframe'src={fixup(selectedData.fastp_result.html_file)}></iframe>
  
</DialogContent>

    </Dialog>
    </React.Fragment>
    } 
  {selectedData && selectedData.fastp_run && !selectedData.fastp_result &&
   <Button 
   disabled
   variant="contained"
   >
     Running...
   </Button>
  }
  </Box>
)

}
