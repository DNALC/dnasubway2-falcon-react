import {  Stack, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import UserProjects from "./UserProjects";
import { Box } from "@mui/system";
import UserDrawer from "./UserDrawer";
import Grid2 from "@mui/material/Grid2";
import UserDashCreate from "./UserDashCreate";
import UserDashInProgress from "./UserDashInProgress";
import UserDashSequences from "./UserDashSequences";
import { Card } from "react-bootstrap";
import { getData } from "./FetchData.tsx";
import UserDashTopBar from "./UserDashTopBar";
import { darkBlue } from "./Colors";
import UserDashTabs from "./UserDashTabs";
import AppBarMui from "../AppBar";
export default function UserDashboard(){
  const [projects, setProjects] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile]=useState(null);
  const [user, setUser]=useState('');
  useEffect(() => {
    const fetchData = async (data) => {
      const projects = await getData("user_projects");
      setProjects(projects);
      setLoading(false); 
    };
    fetchData();
  },[]);
  useEffect(() => {
    const fetchData = async (data) => {
      const profile = await getData("profile");
      setProfile(profile);
      setLoading(false); 
      
    };
    fetchData();
  },[]);


    return(
      <div>
        <AppBarMui/>
      <Box display='flex' flexDirection={'column'} height={'100%'} width='100%'>
        {/* <UserDashTopBar></UserDashTopBar> */}
         <UserDashTabs projects={projects}></UserDashTabs>
         
        
{/* 
     <Stack direction='column' gap={{xs:2, sm:2, md:3}} px={{xs:1, sm:2, md:3}} justifyContent={'center'} >
      
   <UserDashCreate></UserDashCreate>
      
   
 <UserDashInProgress></UserDashInProgress>  
<Stack direction={{md:'row', sm:'column'}} gap={{xs:2, sm:2, md:3}}>
          
      
<UserDashSequences></UserDashSequences>
</Stack>
  </Stack> */}
            
        </Box> 
        </div>
   
    )
}

