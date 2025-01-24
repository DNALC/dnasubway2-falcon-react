import React, { forwardRef, Fragment, useEffect, useState } from "react";
import {  Box, Button, createTheme, Link, Stack, ThemeProvider, Typography } from "@mui/material";
import UserDashTabs from "./UserDashTabs";
import DataGridMain from "./GridUserProjects/DataGridMain";
import { DataGridMainSeq } from "./GridUserSequences/DataGridMainSeq";
import { useOutletContext } from "react-router-dom";
import {Link as RouterLink} from "react-router-dom";
export function UserDashDefault(){

    const [projects, setProjects, publicData, setPublicData]=useOutletContext(); 
  
  
return(
    <Fragment>
        <div>

   
   {/* <Stack direction='row' sx={{width:'100%', justifyContent:'end'}}>
    <Typography variant='h5' px={1}>Dashboard</Typography>
    <Box>
      <Button variant="contained">Create New</Button>
    </Box>
   </Stack> */}
    <Stack display='flex' m={2} gap={2} direction={{md:'column', lg:'row'}} height={'100%'} maxWidth={'100dvw'} >
   
    <Stack direction={'column'} sx={{p:1, borderRadius:2,backgroundColor:'white',flex:1, maxWidth:{md:'100%', lg:'50%'}}}>
      <Box>
      <Link
      component={RouterLink}
       to='/dashboard/projects'
       underline="hover"
       >
      <Typography variant="h6" sx={{px:2, py:1, fontWeight:600}}>Projects</Typography>
      </Link>
      </Box>
      <DataGridMain projects={projects}></DataGridMain>
    </Stack> 
    <Stack direction='column' sx={{p:1, borderRadius:2,  backgroundColor:'white', flex:1, maxWidth:{md:'100%', lg:'50%'}}}>
      <Typography variant="h6" sx={{px:2, py:1, fontWeight:600}}>Sequences</Typography>
      <DataGridMainSeq data={publicData}></DataGridMainSeq>
    </Stack>
    </Stack> 
    <UserDashTabs projects={projects}></UserDashTabs>
  
</div>
    
     </Fragment>
)
}