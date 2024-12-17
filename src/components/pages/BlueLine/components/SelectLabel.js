import { FormHelperText, styled } from "@mui/material";
import React from "react";
const StyledSelectLabel=styled(FormHelperText)(({theme})=>({
    fontFamily:'poppins',
    color:'rgb(52, 64, 80)',
    fontWeight:'500',
    fontSize:'.9em'
}))
export default function SelectLabel({children}){
    return(
        <StyledSelectLabel>{children}</StyledSelectLabel>
    )
}