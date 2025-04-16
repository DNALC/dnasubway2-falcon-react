import { Button,Box,  Stack, TextareaAutosize, TextField } from "@mui/material";
import Flex from "components/common/Flex";
import React, { useContext, useState }  from "react"
import { Card, Row, Col, Form, useAccordionButton, AccordionContext, Accordion, AccordionCollapse } from "react-bootstrap"
import { blue } from "./Colors";
import { postData } from "../../FetchData";
import { ProjectDataContext } from "../Starter";


const PasteFiles = ({projectData}) => {
  const [fastaContent, setFastaContent] = useState("");
const {pid}=useContext(ProjectDataContext)
  const handleSubmit = async () => {
   
    const data = await postData("upload_fasta_content", {pid: pid, fasta_content: fastaContent})
    if (data && data.status === "sucess") {
        setFastaContent("");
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
