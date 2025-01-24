import React, { Fragment, useContext } from "react";
import { ProjectDataContext, ProjectDataContextProvider } from "./Starter";
import AppBarMui from "./AppBar";
import VerticalLinearStepper from "./components/VertStepper";
import { CircularProgress, Stack, Typography } from "@mui/material";


export function LoadingBox(){
  return(
    
     <Stack sx={{backgroundColor:'white',margin:'auto', borderRadius:2, height:'80px', width:'60%', minWidth:'300px', justifyContent:'center'}}>
        <Stack direction={'row'} gap={2} sx={{justifyContent:'center', alignItems:'center'}}>
          <CircularProgress size={20}></CircularProgress>
          <Typography variant={'subtitle1'} fontFamily={'poppins'}>Loading data</Typography>
        </Stack>
        
      </Stack>
    
  )
 
}
export function BlueLineMain(){
    const {projectData, loading}=useContext(ProjectDataContext)
    return(
      
           <Fragment>
        
        {loading ?
        <div style={{alignContent:'center', width:'100%', height:'100dvh'}}>
          <LoadingBox></LoadingBox>
              </div>
             : 
             projectData && projectData.error ?
             <div>Error: {projectData.error}</div>
              :
              projectData && "status" in projectData && projectData.status === "error" ?
         <div>Error: {"message" in projectData ? projectData.message : "unknown error"}</div>
                :
                <div style={{margin:'auto', marginTop:2}}>
                <div className='justify-content-center' style={{display:'flex', justifyContent:'center', }}> 
                <VerticalLinearStepper/>
            </div > 
            </div>
        }
    

      
        </Fragment> 
       
        
    )
}