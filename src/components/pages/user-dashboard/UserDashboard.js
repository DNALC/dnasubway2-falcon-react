//import {  Button, Link, Stack, Typography } from "@mui/material";
import {  createTheme, ThemeProvider } from "@mui/material";
import React, { useEffect, useState } from "react";
//import UserProjects from "./UserProjects";
//import { Box, minHeight } from "@mui/system";
//import UserDrawer from "./UserDrawer";
//import Grid2 from "@mui/material/Grid2";
//import UserDashCreate from "./UserDashCreate";
//import UserDashInProgress from "./UserDashInProgress";

//import { Card } from "react-bootstrap";

//import UserDashTopBar from "./UserDashTopBar";
import { darkBlue, medGrey } from "../BlueLine/components/Colors";
//import UserDashTabs from "./UserDashTabs";
import AppBarMui from "../BlueLine/AppBar";
//import DataGridMain from "./GridUserProjects/DataGridMain";
//import { DataGridMainSeq } from "./GridUserSequences/DataGridMainSeq";
import { getData } from "../FetchData";
//import { UserDashDefault } from "./UserDashDefault";
import { Outlet } from "react-router-dom";
import { useGetUserProjectsQuery } from "features/api/apiSlice.ts";



export default function UserDashboard(){
  const [projects, setProjects] = useState(null);
  const [publicData, setPublicData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile]=useState(null);
  //const [user, setUser]=useState('');
  
  const mainTheme=createTheme({
    palette:{
      primary:{
        main:darkBlue
      }
    },
    typography:{
      fontFamily:'poppins',
      textTranform:'none',
      button:{
        textTransform:'none',
        fontFamily:'poppins'
      }
  
    },
    
    components:{
      
      MuiButton:{
        styleOverrides:{
          root:{
            boxShadow:'none'
  
  
          },
          contained:{
            "&:disabled":{
              color:'darkgrey'
            }
            
          },
          outlined:{
            color:darkBlue,
             borderColor:darkBlue,
            '&:disabled':{
              borderColor:'grey',
              color:'grey'
            }
          },
          disabled:{
            
            
          }
        }
      }
    }
  
  })
  const {data, refetch}=useGetUserProjectsQuery()
  
  console.log(data)
  useEffect(() => {
    const fetchData = async (data) => {
      const projects = await getData("user_projects");
      setProjects(projects);
      setLoading(false); 
    };
    fetchData();
  },[]);
  useEffect(() => {
    const fetchData = async () => {
      const profile = await getData("profile");
      setProfile(profile);
      // console.log(profile);
      const data = await getData("get_sequence_repository_datafiles", {"user_id": 3});
      setPublicData(data);
      setLoading(false); 
    };
    fetchData();
  },[]);

    return(
      <div style={{minHeight:'100dvh', backgroundColor:medGrey,  display:'inline-flex', flexDirection:'column', width:'100%'}}>
       
        <AppBarMui/>
      
       <ThemeProvider theme={mainTheme}>
        
       <Outlet context={[projects, setProjects, publicData, setPublicData, loading, setLoading, profile, setProfile]}  />
       {/* outlet leads to UserDashDefault.js and projects-page/ProjectsMain.js */}

        {/* <UserDashDefault projects={projects} publicData={publicData} profile={profile} mainTheme={mainTheme}/>
       */}
         
       </ThemeProvider>
        
{/* 
     <Stack direction='column' gap={{xs:2, sm:2, md:3}} px={{xs:1, sm:2, md:3}} justifyContent={'center'} >
      
   <UserDashCreate></UserDashCreate>
      
   
 <UserDashInProgress></UserDashInProgress>  
<Stack direction={{md:'row', sm:'column'}} gap={{xs:2, sm:2, md:3}}>
          
      

</Stack>
  </Stack> */}
            
        
        </div>
   
    )
}

