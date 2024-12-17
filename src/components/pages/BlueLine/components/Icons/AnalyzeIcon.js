import React from "react";
import {ReactComponent as AIcon} from "./icons_Analyze.svg";
import { SvgIcon } from "@mui/material";
export default function AnalyzeIcon(props){
    return(
    <SvgIcon {...props} inheritViewBox sx={{}}>
        <AIcon />
    </SvgIcon>
    );
    }