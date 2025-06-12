import React from "react";
//import { forwardRef, Fragment, useEffect, useState } from "react";
//import { Box, Button, createTheme, Link, ThemeProvider, Typography } from "@mui/material";
import { Stack } from "@mui/material";
//import UserDashTabs from "./UserDashTabs";
//import DataGridMain from "./GridUserProjects/DataGridMain";
//import { DataGridMainSeq } from "./GridUserSequences/DataGridMainSeq";
//import { useLoaderData, useNavigate, useOutletContext } from "react-router-dom";
//import { Link as RouterLink} from "react-router-dom";
//import { Add } from "@mui/icons-material";
import { medGrey } from "../BlueLine/components/Colors";
import UserDashLayout from "./UserDashLayout";
import { useGetProfileQuery, useGetUserProjectsQuery } from "features/api/apiSlice.ts";

export function UserDashDefault(){

    //const [projects, setProjects, publicData, setPublicData]=useOutletContext(); 
   //const navigate = useNavigate(); 
      const {profile}=useGetProfileQuery()
      const {userProjectsData}=useGetUserProjectsQuery()
      console.log(userProjectsData)
return(
    <Stack sx={{backgroundColor:medGrey, flexGrow:1}}>
    
      <UserDashLayout></UserDashLayout>
     
      
      

 
     
     </Stack>
)
}
