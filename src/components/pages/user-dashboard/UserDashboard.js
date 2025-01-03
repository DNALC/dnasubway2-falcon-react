import {  Stack, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import UserProjects from "./UserProjects";
import { Box } from "@mui/system";
import UserDrawer from "./UserDrawer";
import Grid2 from "@mui/material/Grid2";
import UserDashCreate from "./UserDashCreate";
import UserDashInProgress from "./UserDashInProgress";

import { Card } from "react-bootstrap";

import UserDashTopBar from "./UserDashTopBar";
import { darkBlue } from "../BlueLine/components/Colors";
import UserDashTabs from "./UserDashTabs";
import AppBarMui from "../BlueLine/AppBar";
import DataGridMain from "./GridUserProjects/DataGridMain";
import { DataGridMainSeq } from "./GridUserSequences/DataGridMainSeq";
import { getData } from "../BlueLine/components/FetchData.tsx";



export default function UserDashboard(){
  const [projects, setProjects] = useState(null);
  const [publicData, setPublicData] = useState(null);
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
  useEffect(() => {
    const fetchData = async () => {
      const data = await getData("get_public_datafiles", {"user_id": 3});
      setPublicData(data);
      setLoading(false); 
    };
    fetchData();
  },[]);


    return(
      <div>
        <AppBarMui/>
      <Box display='flex' flexDirection={'column'} height={'100%'} width='100%' >
        {/* <UserDashTopBar></UserDashTopBar> */}
         <UserDashTabs projects={projects}></UserDashTabs>
         <Box sx={{m:2,p:1, borderRadius:2,  backgroundColor:'white', display:'flex', flexDirection:'column'}}>
         <DataGridMain projects={projects}></DataGridMain>
        
       </Box> 
       <Box sx={{m:2,p:1, borderRadius:2,  backgroundColor:'white', display:'flex', flexDirection:'column'}}>
        <DataGridMainSeq data={publicData}></DataGridMainSeq>
       </Box>
       
        
{/* 
     <Stack direction='column' gap={{xs:2, sm:2, md:3}} px={{xs:1, sm:2, md:3}} justifyContent={'center'} >
      
   <UserDashCreate></UserDashCreate>
      
   
 <UserDashInProgress></UserDashInProgress>  
<Stack direction={{md:'row', sm:'column'}} gap={{xs:2, sm:2, md:3}}>
          
      

</Stack>
  </Stack> */}
            
        </Box> 
        </div>
   
    )
}

