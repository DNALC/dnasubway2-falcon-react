import { InfoOutlined } from "@mui/icons-material";
import { FormHelperText, Stack } from "@mui/material";
import { Icon } from "components/pages/Icons";
import React from "react";
import { textSecondary } from "./Colors";



export default function InfoAlert({children}){
    return(
        <Stack  direction='row' gap={1} my={1} alignItems={'center'}>
            {/* <InfoOutlined sx={{fill:'rgb(94, 110, 130)'}}></InfoOutlined> */}
            <Icon icon={'info'} color={'action'}></Icon>
            <FormHelperText sx={{fontFamily:'poppins', fontSize:'.85em', mt:0, fontWeight:'500', color:textSecondary}}>{children}</FormHelperText>
        </Stack>
    )
}