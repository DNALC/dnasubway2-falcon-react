import React from "react";
import SelectLabel from "./SelectLabel";
import { Stack, TextField, Typography } from "@mui/material";

export default function AddNewSequence(){
    //sanger or nano
    //title, description, collected by, collection date, format, sample origin, biological classification
    //nanopore: flow cell type, flow cell id, softwareversion, basecalling model/version, library prep
return(

    <Stack>
        <Typography>Add a New Sequence</Typography>
        <Stack>
         <SelectLabel>Title </SelectLabel>
         <TextField></TextField>
         </Stack>
    </Stack>
)



}