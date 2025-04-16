import React from "react";
//import { Fragment, Suspense, useEffect, useState } from "react";
import DataGridMain from "../GridUserProjects/DataGridMain";
//import { getData } from "../../FetchData";
import { Box, Button, Stack } from "@mui/material";
//import { Typography } from "@mui/material";
//import { useLoaderData } from "react-router-dom";
import { useNavigate, useOutletContext } from "react-router-dom";
import { Add } from "@mui/icons-material";

export function ProjectsMain(){
  //const [projects, setProjects, publicData, setPublicData]=useOutletContext(); 
  const [projects, setProjects]=useOutletContext(); 
  const navigate = useNavigate(); 
  
    return(
        <Stack sx={{flexGrow:1}}>
            <Stack direction={"row"} sx={{px:4, py:3, justifyContent:'space-between'}}>
                {/* <Stack>
                    <Typography variant='h5' fontWeight={600}>Projects</Typography>
                    <Typography variant="subtitle2">Explore your DNA Subway projects</Typography>
          
                </Stack> */}
                <Box alignContent={'end'}>
                       <Button 
                          variant="contained"
                          startIcon={<Add></Add>}
                          size="small"
                          onClick={() => navigate('/create/blue')}
                          
                          > 
                              New Project
                          </Button>
                </Box>
            </Stack>
            <Box sx={{ backgroundColor:'white', px:3,py:1, flexGrow:1 }}>
                <Box>
                    <DataGridMain projects={projects} setProjects={setProjects} pagination={false}/>
                </Box>
            </Box>
        </Stack>
    )
}
