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
export function UserDashDefault(){

    //const [projects, setProjects, publicData, setPublicData]=useOutletContext(); 
   //const navigate = useNavigate(); 
 
return(
    <Stack sx={{backgroundColor:medGrey, flexGrow:1}}>
      <UserDashLayout></UserDashLayout>
        {/* <div> */}

   
   {/* <Stack direction='row' sx={{width:'100%', justifyContent:'end'}}>
    <Typography variant='h5' px={1}>Dashboard</Typography>
    <Box>
      <Button variant="contained">Create New</Button>
    </Box>
   </Stack> */}
    {/* <Stack display='flex' p={2} gap={2} direction={{md:'column', lg:'row'}} height={'100%'} maxWidth={'100dvw'} >
   
    <Stack direction={'column'} sx={{p:1, borderRadius:2,backgroundColor:'white',flex:1, maxWidth:{md:'100%', lg:'50%'}}}>
      <Stack direction={'row'} sx={{alignItems:'center', justifyContent:'space-between'}}>
      <Link
       component={RouterLink}
       to='/dashboard/projects'
       underline="hover"
       >
      <Typography variant="h6" sx={{px:2, py:1, fontWeight:600}}>Projects</Typography>
      </Link>
      <Box>
      <Button 
      size="small"
      variant="contained"
      startIcon={<Add></Add>}
      onClick={() => navigate('/create/blue')}
      > 
          New Project
      </Button>
      </Box>
    
      
      </Stack>
       <div style={{width:'100%', height:'400px'}}>
      <DataGridMain projects={projects} pagination={true} listView={true}></DataGridMain>
      </div>
    </Stack> 
    <Stack direction='column' sx={{p:1, borderRadius:2,  backgroundColor:'white', flex:1, maxWidth:{md:'100%', lg:'50%'}}}>
      <Typography variant="h6" sx={{px:2, py:1, fontWeight:600}}>Sequences</Typography>
      <DataGridMainSeq data={publicData}></DataGridMainSeq>
    </Stack>
    </Stack> 
    {/* <UserDashTabs projects={projects}></UserDashTabs> */}
  
{/* </div> */}
     
     </Stack>
)
}
