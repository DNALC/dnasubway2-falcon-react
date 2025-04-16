import { Stack } from "@mui/material";
import { medGrey } from "components/pages/BlueLine/components/Colors";
import React from "react";

export default function OverviewStats(){
    return(
        <Stack direction={'row'} gap={1} flex={'auto'}>
            <StatContainer></StatContainer>
            <StatContainer></StatContainer>
            <StatContainer></StatContainer>
            <StatContainer></StatContainer>

        </Stack>
    )
}
function StatContainer(){
    return(
        <Stack 
        sx={{backgroundColor:medGrey,
            height:'100px',
            width:'200px',
            flex:'auto'
        }}
        
        >

        </Stack>
    )
}