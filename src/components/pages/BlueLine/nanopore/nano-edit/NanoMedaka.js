import React, { useState, useEffect } from "react";
import { Box, Button,ButtonGroup,Dialog, DialogActions, DialogContent, DialogTitle, FormHelperText, IconButton,Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import { fixup, postData } from "../../../FetchData";
import { blue } from "../../components/Colors.js";
import { Close } from "@mui/icons-material";
import igv from "igv/dist/igv.esm.min.js";

async function loadIGV(medakaOutputDir) {
    const igvDiv = document.getElementById("igv-div");
    if (!medakaOutputDir || !igvDiv) {
        return;
    }
    const fullMedakaOutputDir = fixup(medakaOutputDir);
    const options = {
        reference: {
            "fastaURL": `${fullMedakaOutputDir}/poa.fasta`,
            "indexURL": `${fullMedakaOutputDir}/poa.fasta.fai`,
            "tracks": [
                {
                    
                    type: "alignment",
                    url: `${fullMedakaOutputDir}/subreads_to_spoa.bam`,
                    indexURL: `${fullMedakaOutputDir}/subreads_to_spoa.bam.bai`,
                    height: 500
                }
            ]
        },
        //minimumBases: 10
    };
    igvDiv.innerText = "";
    const browser = await igv.createBrowser(igvDiv, options);
    /*const searchInput = browser.$searchInput[0];
    searchInput.value = "amp:172";
    const searchIcon = searchInput.nextElementSibling;
    searchIcon.click();
    setTimeout(() => {
        browser.zoomIn();
        browser.zoomIn();
    }, 100);*/
}

export default function NanoMedaka({projectData, selected}){
    const selectedId = selected && selected.length === 1 ? selected[0] : undefined;
    const allSelectedRun = selected && selected.length > 0
      ? selected.every(id => {
        const selection = projectData?.project?.nanopore_sequences.find(itm => itm.nanopore_sequence_id === id);
        return selection?.medaka_run ?? false;
      })
      : false;
    const allSelectedDone = selected && selected.length > 0
      ? selected.every(id => {
        const selection = projectData?.project?.nanopore_sequences.find(itm => itm.nanopore_sequence_id === id);
        return selection?.medaka_result ?? false;
      })
      : false;
    const allHavePorechop = selected && selected.length > 0
      ? selected.every(id => {
        const selection = projectData?.project?.nanopore_sequences.find(itm => itm.nanopore_sequence_id === id);
        return selection?.porechop_result ?? false;
      })
      : false;
    const currentSequence=projectData?.project?.nanopore_sequences?.find((item)=>item.nanopore_sequence_id===selectedId)
    const theme=useTheme();
    const [open, setOpen] = useState(false);
    const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
    const handleClickOpen = () => {
      setOpen(true);
    };
    const handleClose = () => {
      setOpen(false);
    };
    useEffect(() => {
        setTimeout(() => loadIGV(currentSequence?.medaka_result?.medaka_output_dir), 500);
    }, [open]);
    return(
    <Box>
    {(!currentSequence?.medaka_run || selectedId === undefined) &&
        <Button
        variant='contained'
        onClick={() => postData("run_medaka", {"pid": projectData.project.id, "nanopore_sequence_id": selectedId ? selectedId : selected})}
        sx={{bgcolor:blue}}
        disabled={selected.length === 0 || !allHavePorechop || allSelectedRun ?true:false}
        >
        {allSelectedDone && "View alignment"}
        {allSelectedRun && !allSelectedDone && "Running..."}
        {!allSelectedRun && "Run Medaka"}
        </Button>
    }
    {selectedId === undefined && allSelectedDone && <FormHelperText>Select a single sample above to view results</FormHelperText>}
    {currentSequence?.medaka_run && currentSequence.medaka_result &&
        <React.Fragment>
            <Button
              variant='contained'
              sx={{}}
              onClick={handleClickOpen}
              >
            View Alignment
            </Button>
            <Dialog
             closeAfterTransition={false}
    maxWidth='lg'
    fullWidth
     fullScreen={fullScreen}
     open={open}
     onClose={handleClose}
     aria-labelledby='medaka-dialog'
    >

<DialogTitle justifyItems={'space-between'}>
    <Stack direction={'row'} justifyContent={'space-between'} alignContent={'center'}>
    <Typography textAlign={'center'} variant='h5'>Integrative Genomics Viewer{currentSequence && " for " + currentSequence.name}</Typography>
    <IconButton
aria-label='close'
            onClick={handleClose}
            >
<Close></Close>
            </IconButton>
            </Stack>
 </DialogTitle>
 <DialogContent sx={{height:'100vh', p:.5}} >
   <div id="igv-div"></div>
 
 </DialogContent>
 
     </Dialog>
        </React.Fragment>

    } {currentSequence && currentSequence?.medaka_run && !currentSequence.medaka_result &&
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
