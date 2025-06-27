import { Stack } from "@mui/material";
import React from "react";
import SequencesGrid from "./SequencesGrid";
import BaseCallingMain from "components/pages/base-calling/BaseCallingMain";


export default function SequencesMain(){
    return(
        <Stack>
            <SequencesGrid/>
            {/* <BaseCallingMain/> */}
        </Stack>
    )
}