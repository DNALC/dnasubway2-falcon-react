

import { Stack } from "@mui/material";
import Logo from "components/common/Logo";
import React from "react";
import { darkBlue } from "./components/Colors";

export default function FooterContainer(){
    return(
        <Stack
        component='footer'
        role='contentinfo'
        sx={{width:'100%', background:darkBlue, p:4,justifyContent:'end'}}
        >
            <Logo type="footer"></Logo>
        </Stack>
    )
}
