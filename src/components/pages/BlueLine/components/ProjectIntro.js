import { Box, Button, Container, Grid, Paper, RadioGroup, Stack, TextField, ThemeProvider, Typography, useMediaQuery, useTheme } from "@mui/material";
import Flex from "components/common/Flex";
import React, { useEffect, useState } from "react";
import IntroPage from "./IntroPage";
import { api } from 'features/api/apiSlice.ts';
import IntroComponent from "./IntroComponent";
import { ArrowBackIos, ArrowForwardIos } from "@mui/icons-material";
import { blue, medGrey, offWhite } from "./Colors";
import { useNavigate } from "react-router-dom";
import AppBarMui from "../AppBar";

function PageContent(){
  let navigate=useNavigate();
    const theme=useTheme();
    const matches=useMediaQuery(theme.breakpoints.down('sm'));
    return(
       
 <Box sx={{bgcolor:offWhite, display:'inline-flex', flexDirection:'column', minHeight:'100dvh', width:'100%' }}> 
     <ThemeProvider theme={theme}>
      <AppBarMui/>
            {/* <Typography variant='h4' fontFamily={'poppins'}>Next Stop:</Typography> */}
             <Box>
            <Button
          startIcon={<ArrowBackIos/>}
          size={'small'}
          sx={{
            m:{xs:2, sm:4},
            color:blue,
            textTransform:'none',
            fontFamily:'poppins',
            position:matches?'absolute':'relative',
            fontWeight:'500'

          }}
        onClick={()=>navigate('/dashboard')} >
          Back 
        </Button>
          </Box>
          <Stack sx={{height:'100%', width:'100%', alignItems:'center'}}>
            
       <Stack direction={{sm:'column', md:'row'}} maxWidth={'1300px'} width={'100%'}>
       
          
        <Stack direction={'column'} p={matches ? 2 :4} margin={{sm:'2',md:'auto'}} sx={{flex:1, width:{sm:'100%',md:'60%'}}}> 
     
        <Stack direction={'column'} gap={.5} mb={3} textAlign={{md:'left', sm:'center', xs:'center'}}>
            <Typography variant={matches?'h6':'h5'}sx={{ fontWeight:'bold', fontFamily:'poppins', color:blue}}>Blue Line:</Typography>
            <Typography variant={matches?'subtitle1':'h5'}sx={{ fontFamily:'poppins', color:blue}}>Determine Sequence Relationships</Typography>
            </Stack>
        
        <IntroComponent/> 
        </Stack>
       <Stack sx={{flex:1, backgroundColor:medGrey, maxWidth:{lg:'800px'}, p:matches ? 2 :4, maxHeight:'100%', m:{sm:0, md:'auto'}, borderRadius:{sm:0, md:4}, height:matches?'100%':'unset', flex:1}}>
        <IntroPage matches={matches}></IntroPage>
        
       </Stack>
        
        
        </Stack>
     
        </Stack> 
   </ThemeProvider>
    
    </Box>
    );
}
export default function ProjectIntro(){
  const profileState=api.endpoints.getProfile.useQueryState().isError
  const navigate = useNavigate();

  useEffect(() => {
    if (profileState) {
      navigate('/sign-in');
    }
  }, [profileState]);
  return(
     <div style={{display:'inline-flex', flexDirection:'column', minHeight:'100dvh', width:'100%'}}>
     <PageContent></PageContent>
     </div>
  );
}
