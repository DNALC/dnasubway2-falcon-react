import { Box, Button, Stack, Typography } from "@mui/material";
//import { Input } from "@mui/material";
//import { Fragment } from "react";
import React from "react";
import SelectLabel from "components/pages/BlueLine/components/SelectLabel";
import { Edit } from "@mui/icons-material";

// Sample ID (implicit)
// Creation date (implicit)
// Size (implicit)
// Import type (user uploaded, imported from BOLD...)
// Sample name (user provided, or provided by the source)
// Sample description (user provided, or provided by the source)
// Sample collected by 
// Sample collection date
// Sequence format (validated) fasta, abi, fastq.gz, 
// Geographical coordinates 
// Sample origin (eDNA, tissue)
// Biological classification 

function InputTextField(props){
const {label, children} = props;
return(
    <Stack>
        <SelectLabel>{label}</SelectLabel>
        <Typography>{children}</Typography>
    </Stack>
)

}
/*function InputSelectField(props){
    const {label} = props;

}

function InputDateField(props){

}*/

export function ViewSequencesMain({data}){
    
return(
    
      <Box sx={{ height:'100%', p:2, m:2, borderRadius:2, background:'white'}}>
        
        <Typography variant='h5'>View Sample</Typography>
        <Box>
            <Button variant='contained' startIcon={<Edit/>}>Edit</Button>
        </Box>
            <InputTextField label='Name'>Example Name</InputTextField>
            <InputTextField label='Description'>Example Description</InputTextField>
            <InputTextField label='Collected by'>Example Name</InputTextField>
            <InputTextField label='Notes'>Example Notes</InputTextField>
            
       <Stack>
        <SelectLabel>Sequencing Type</SelectLabel>
        {/* radio buttons */}
       </Stack>
       <Stack>
       
        <SelectLabel>Collection Date</SelectLabel>
        <Typography>Date</Typography>
       </Stack>
       

        <Typography>Location Information</Typography>
        <Stack>
        <SelectLabel>Latitude</SelectLabel>
        <Typography>Example Lat</Typography>
       </Stack>
       <Stack>
        <SelectLabel>Longitude</SelectLabel>
        <Typography>Example Long</Typography>
       </Stack>
      </Box>
   
)
}
