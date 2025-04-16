import { Stack, Typography } from "@mui/material";
import React from "react";
import { CreateProjectContainer } from "./CreateProjectContainer";

export function CreateBlue(){
    return(
        <CreateProjectContainer>
           <Stack>
            <Typography>Blue Line:</Typography>
            </Stack> 
        </CreateProjectContainer>
        
    )
}