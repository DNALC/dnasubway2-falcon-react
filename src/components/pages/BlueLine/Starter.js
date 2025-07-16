import React, { useCallback, useEffect, useState, useRef, createContext } from "react";
import { isEqual } from 'lodash';

//import VerticalLinearStepper from './components/VertStepper';

//import Drawer from './components/Drawer';

import AppBarMui from "./AppBar";
//import { CircularProgress, Stack, Typography } from "@mui/material";
import { Button, createTheme, Stack, ThemeProvider, Typography } from "@mui/material";
import { blue, medGrey } from "./components/Colors";
//import AlertSnackbar from "./components/AlertSnackbar";
//import { LoadingBox } from "./BlueLineMain";
import { BlueLineMain, LoadingBox } from "./BlueLineMain";
import { useAppDispatch } from "app/hooks.ts";
import { api, useGetProjectQuery,} from "features/api/apiSlice.ts";
import FooterContainer from "./Footer";
import { useNavigate } from "react-router-dom";

//import { useLoaderData } from "react-router-dom";


export const theme = createTheme({
  palette:{
    primary:{
      main:blue
    }
  },
  typography:{
    fontFamily:'poppins',
    button:{
      textTransform:'none',
      fontFamily:'poppins'
    }

  }
})

export function SignedOutMessage(){
  const navigate=useNavigate();

  return(
    <Stack sx={{backgroundColor:'white',margin:'auto', p:2, borderRadius:2, height:'200px', width:'60%', minWidth:'300px', justifyContent:'center', my:2}}>
          <Stack gap={2} sx={{justifyContent:'center', alignItems:'center'}}>
          <Typography variant='h6' textAlign='center'>
            You have been signed out due to inactivity. 
          </Typography>
          <Button
          variant='contained'
          onClick={()=>navigate('/')}
          >Return to Home Page</Button>
          </Stack>
    </Stack>

  )
}
export function Starter() {
  const dispatch=useAppDispatch();
  const navigate=useNavigate();
useEffect(()=>{
dispatch(api.util.prefetch('getProject',undefined, {force:true}))
},[])
  const data=useGetProjectQuery();
  // useEffect(()=>{
  //   if (data.isError){
  //     navigate('/')
  //   }
  // },[data])

  return (
    <div style={{minHeight:'100dvh', backgroundColor:medGrey}}>
     

        <AppBarMui/>
        {data.data ?
        <BlueLineMain/>
        
        :
        data.isError?
            <div style={{alignContent:'center', width:'100%', height:'90dvh', margin:'auto', }}>
        <SignedOutMessage></SignedOutMessage>
          </div>
        :
            <div style={{alignContent:'center', width:'100%', height:'90dvh', margin:'auto', }}>
                  <LoadingBox></LoadingBox>
                      </div>
        }
          
          <FooterContainer/>
         {/*  
      <AppBarMui/>  
      <div style={{margin:'auto', marginTop:2}}>
    <div className='justify-content-center' style={{display:'flex', justifyContent:'center', }}> 
          <VerticalLinearStepper/>
    </div > 
        </div>*/}
        
        
</div>
  );
};


