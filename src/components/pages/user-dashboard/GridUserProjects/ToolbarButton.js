import { IconButton, Tooltip } from "@mui/material";
import React from "react";

export function ToolbarButton(props){
    const {className, children, label, ...other}= props;
    return <Tooltip title={label}><IconButton {...other}>{children}</IconButton></Tooltip>
}