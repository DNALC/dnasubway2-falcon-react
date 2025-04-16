import { useGridApiRef } from "@mui/x-data-grid-pro";
import { ProjectDataContext } from "components/pages/BlueLine/Starter";
import React, { useContext } from "react";

export function SeqSmallGrid(){
    const {projectData}=useContext(ProjectDataContext)

    const apiRef=useGridApiRef();
    
}