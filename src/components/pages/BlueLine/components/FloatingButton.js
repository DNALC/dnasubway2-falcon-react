import { MenuOpen, Visibility } from "@mui/icons-material";
import { Fab } from "@mui/material";
import React from "react";
import { blue } from "./Colors";

export default function FloatingButton(){

    <Fab color={blue} size='large' sx={{ position: 'absolute',
        bottom: 16,
        right: 16,}}>
        <MenuOpen/>
    </Fab>

}