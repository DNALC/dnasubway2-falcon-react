import { Box, Stack, Typography } from "@mui/material";
import React from "react";

export default function VerifyEmail(){
    const email='email@example.com'
    return(
        <Stack>
            <Stack sx={{p:2, m:'auto'}}>
                <Typography variant="body2">
                    Thank you for creating a DNA Subway account! A verification email had been sent to {email}. Please verify your email address to complete your account setup.
                </Typography>
            </Stack>
        </Stack>
    )
}