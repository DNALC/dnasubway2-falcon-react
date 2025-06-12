import { Box, Button,  Dialog, DialogActions, DialogContent, DialogTitle, FormHelperText, IconButton, Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import React, { useState } from "react";
import { blue } from "../../components/Colors";
import { fixup, postData } from "../../../FetchData";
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

export default function NanoPorechop({projectData, selected}){
    const selectedId = selected && selected.length === 1 ? selected[0] : undefined;

    const allSelectedRun = selected && selected.length > 0
      ? selected.every(id => {
        const selection = projectData?.project?.nanopore_sequences.find(itm => itm.nanopore_sequence_id === id);
        return selection?.porechop_run ?? false;
      })
      : false;
    const allSelectedDone = selected && selected.length > 0
      ? selected.every(id => {
        const selection = projectData?.project?.nanopore_sequences.find(itm => itm.nanopore_sequence_id === id);
        return selection?.porechop_result ?? false;
      })
      : false;
    const allHaveFastp = selected && selected.length > 0
      ? selected.every(id => {
        const selection = projectData?.project?.nanopore_sequences.find(itm => itm.nanopore_sequence_id === id);
        return selection?.fastp_result ?? false;
      })
      : false;
    const theme=useTheme();
    const [open, setOpen] = useState(false);
    const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
    const handleClickOpen = () => {
      setOpen(true);
      waitForElm("iframe[title='porechop-iframe']").then((elm) => {
        elm.addEventListener("load", (ev) => {
            const body = ev.target.contentDocument.querySelector("body");
            body.style.color = "white";
            body.style.backgroundColor = "#333";
            const greens = ev.target.contentDocument.querySelectorAll(".ansi32");
            const reds = ev.target.contentDocument.querySelectorAll(".ansi31");
            greens.forEach((green) => green.style.color = "lightgreen");
            reds.forEach((red) => red.style.color = "lightcoral");
            const preElement = ev.target.contentDocument.querySelector("pre");
            if (preElement) {
                preElement.childNodes.forEach((node) => {
                if (node.nodeType === Node.TEXT_NODE) {
                    // Split the text content by new lines, filter out lines with %, and join them back
                    const filteredText = node.nodeValue
                        .split("\n")
                        .filter((line) => !line.includes("%"))
                        .map((line) => line.replace("/var/www/vhosts/dnasubway2-django/", ""))
                        .join("\n");

                        node.nodeValue = filteredText; // Replace text node content with filtered text
                    }
                });
            }
        });
      });
    };
    const handleClose = () => {
      setOpen(false);
    };
  const currentSequence=projectData?.project?.nanopore_sequences?.find((item)=>item.nanopore_sequence_id===selectedId);
    return(
<Box>
    {(!currentSequence?.porechop_run || selectedId === undefined) &&
    <Button
    variant='contained'
    onClick={() => postData("run_porechop", {"pid": projectData.project.id, "nanopore_sequence_id": selectedId ? selectedId : selected})}
    sx={{bgcolor:blue}}
    disabled={selected.length === 0 || !allHaveFastp || allSelectedRun ?true:false}
    >
    {allSelectedDone && "View Porechop"}
    {allSelectedRun && !allSelectedDone && "Running..."}
    {!allSelectedRun && "Run Porechop"}
    </Button>}
    {selectedId === undefined && allSelectedDone && <FormHelperText>Select a single sample above to view results</FormHelperText>}
    {currentSequence?.porechop_run && currentSequence.porechop_result &&
     <React.Fragment>
     <Button
     variant='contained'
     sx={{}}
     onClick={handleClickOpen}
     >
       View Porechop
     </Button>
     <Dialog
      closeAfterTransition={false}
    maxWidth='lg'
    fullWidth
     fullScreen={fullScreen}
     open={open}
     onClose={handleClose}
     aria-labelledby='porechop-dialog'
    >

 <DialogTitle justifyItems={'space-between'}>
    <Stack direction={'row'} justifyContent={'space-between'} alignContent={'center'}>
    <Typography textAlign={'center'} variant='h5'>Porechop Results{currentSequence && " for " + currentSequence.name}  </Typography>
    <IconButton
aria-label='close'
            onClick={handleClose}
            >
<Close></Close>
            </IconButton>
            </Stack>
 </DialogTitle>
 <DialogContent sx={{height:'100vh', p:.5}} id='porechop-dialog'>
 <iframe width='100%' height='100%' title='porechop-iframe'src={fixup(currentSequence.porechop_result.html_file)}></iframe>
  
 </DialogContent>
 
     </Dialog>
     </React.Fragment>
    }
    {currentSequence && currentSequence?.porechop_run && !currentSequence.porechop_result &&
         <Button 
         disabled
         variant="contained"
         >
           Running...
         </Button>
    }
</Box>
    );
}
