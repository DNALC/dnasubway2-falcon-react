import { Button, Stack, Typography } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import AppBarMui from "../BlueLine/AppBar";
import FooterContainer from "../BlueLine/Footer";
import { darkBlue } from "../BlueLine/components/Colors";
import { Icon } from "../Icons";

export default function VerifyCompleted(){
    return(
        <Stack>
            <AppBarMui></AppBarMui>
            <Stack sx={{ minHeight:'90dvh', py:2}}>
                <Stack gap={3} sx={{p:4, mx:'auto',my:4, background:'white', borderRadius:2}}>
                     <Typography variant="body1" color={darkBlue}>Your email has been verified.</Typography> 
                <Button
                LinkComponent={Link}
                to={'/dashboard'}
                variant="contained"
                endIcon={<Icon icon='next'></Icon>}
                >
                    Continue to Dashboard
                </Button>
                </Stack>
              
            </Stack>
            <FooterContainer/>
        </Stack>
    )
}