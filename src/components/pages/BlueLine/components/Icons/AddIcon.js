import React from "react";
import {ReactComponent as AIcon} from "./icons_Add-seq.svg";
import { SvgIcon } from "@mui/material";
export default function AddIcon(props){
    return(
    <SvgIcon {...props} inheritViewBox sx={{}}>
        <AIcon />
    </SvgIcon>
    );
    }