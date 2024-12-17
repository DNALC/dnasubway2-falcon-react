import { InfoOutlined } from "@mui/icons-material";
import { FormHelperText, Stack } from "@mui/material";
import React from "react";



export default function InfoAlert({children}){
    return(
        <Stack  direction='row' gap={1} my={1} alignItems={'start'}>
            <InfoOutlined sx={{fill:'rgb(94, 110, 130)'}}></InfoOutlined>
            <FormHelperText sx={{fontFamily:'poppins', fontSize:'.85em', mt:0, fontWeight:'500'}}>{children}</FormHelperText>
        </Stack>
    )
}