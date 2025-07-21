import { Button,Box,  Stack, TextareaAutosize, TextField } from "@mui/material";
import Flex from "components/common/Flex";
import React, { useContext, useState }  from "react"
import { Card, Row, Col, Form, useAccordionButton, AccordionContext, Accordion, AccordionCollapse } from "react-bootstrap"
import { blue } from "./Colors";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";
import { selectProjectId } from "features/api/apiSlice.ts";
import { usePasteFileMutation } from "features/api/blueSlice.ts";


const PasteFiles = ({projectData}) => {
  const [fastaContent, setFastaContent] = useState("");
const pid=selectProjectId();
  const [pasteFile, {...pasteOther}] = usePasteFileMutation();
  const dispatch=useAppDispatch();
  const handleSubmit = async () => {
    try {
      const data = await pasteFile({pid: pid, fasta_content: fastaContent}).unwrap();
      if (data?.status === "success") {
        setFastaContent("");
        dispatch(showSnackbar("Your entered sequences have been uploaded.", 'success'));
      } else {
        dispatch(showSnackbar("Failed to upload pasted sequences."));
      }
    } catch (err) {
      dispatch(showSnackbar("Failed to upload pasted sequences."));
    }
  };

  return (

         
<Stack direction={'column'} pt={2}>
            <TextareaAutosize
            minRows={5}
            maxRows={5}
            placeholder='Paste sequence here in FASTA format'
            aria-label='paste text'
            value={fastaContent}
            onChange={(e) => setFastaContent(e.target.value)}
            label="Paste Sequence"
            sx={{width:'100%'}}
            >
            
                </TextareaAutosize>        

    <Box sx={{mt: 2, display:'flex', justifyContent:'end'}}>
                   <Button
                    onClick={handleSubmit}
                    className="align-content-center " 
                    component="label"
                    role={undefined}
                    
                    sx={{WebkitTextFillColor:blue, borderColor:blue
                        
                    }}
                   
                    >Submit</Button>
    </Box>
            
                   </Stack>
        
      

    );
};

export default PasteFiles
