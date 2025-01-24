import React, { Fragment, useEffect, useState } from "react";
import DataGridMain from "../GridUserProjects/DataGridMain";
import { getData } from "../../FetchData";
import { Box } from "@mui/material";
import { useOutletContext } from "react-router-dom";

export function ProjectsMain(){
  const [projects, setProjects, publicData, setPublicData]=useOutletContext(); 

    return(
        <Fragment>
            <Box>
            <DataGridMain projects={projects} setProjects={setProjects}/>
            </Box>
        </Fragment>
    )
}