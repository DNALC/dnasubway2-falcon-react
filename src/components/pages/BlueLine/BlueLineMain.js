import React, { Fragment, useContext, useState } from "react";
import { ProjectDataContext, ProjectDataContextProvider } from "./Starter";
import AppBarMui from "./AppBar";
import VerticalLinearStepper from "./components/VertStepper";
import { Box, Button, CircularProgress, Divider, IconButton, Stack, Typography } from "@mui/material";
import { backgroundGrey, blue, darkBlue, offWhite } from "./components/Colors";
import { ProjectIcon } from "../user-dashboard/GridUserProjects/ProjectIcon";
import { Info, InfoOutlined } from "@mui/icons-material";
import { ProjectInfoDrawer } from "./ProjectInfoDrawer";
import { Icon } from "../Icons";


export function LoadingBox(){
  return(
    
     <Stack sx={{backgroundColor:'white',margin:'auto', borderRadius:2, height:'80px', width:'60%', minWidth:'300px', justifyContent:'center', my:2}}>
        <Stack direction={'row'} gap={2} sx={{justifyContent:'center', alignItems:'center'}}>
          <CircularProgress size={20}></CircularProgress>
          <Typography variant={'subtitle1'} fontFamily={'poppins'}>Loading data</Typography>
        </Stack>
        
      </Stack>
    
  )
 
}
export function BlueLineMain(){
    const {projectData, loading}=useContext(ProjectDataContext);
    const [open, setOpen]=useState(false);
    
    return(
      
        <Stack sx={{  height:'100%', minHeight:'90dvh'}}>
        
        {loading ?
        <div style={{alignContent:'center', width:'100%', height:'100%', margin:'auto', }}>
          <LoadingBox></LoadingBox>
              </div>
             : 
             projectData && projectData.error ?
             <div>Error: {projectData.error}</div>
              :
              projectData && "status" in projectData && projectData.status === "error" ?
         <div>Error: {"message" in projectData ? projectData.message : "unknown error"}</div>
                :
                <div>
                  
                  <Stack sx={{backgroundColor:offWhite, p:2, mb:2, alignItems:'center',}}>
                    <Stack sx={{ maxWidth:'1300px', width:'100%'}}>
                      <Stack direction='row' sx={{justifyContent:'center'}}>
                        <Stack gap={1} direction={'row'}>
                          {/* <Box width={'36px'} height={'36px'}> 
                        <ProjectIcon type={'Blue'} seqType={projectData?.project?.sequencing_type}></ProjectIcon>
                            
                          </Box> */}
                          <Button
                          disableFocusRipple
                          onClick={()=>setOpen(true)}
                          sx={{ '&.Mui-focusVisible':{
                                borderRadius:'2px',
                                outline:`2px solid ${blue}`, 
                                }}}
                          >

                         
                        <Typography variant="h5" fontWeight={500} lineHeight={1.5}>{projectData?.project?.title}</Typography>
                            </Button> 
                        
                        </Stack>
                      <Box>
                        {/* <ProjectIcon type={'Blue'} seqType={projectData?.project?.sequencing_type}></ProjectIcon> */}
                      </Box>
                      </Stack>
                    </Stack>
                    
                  </Stack>
                   <div style={{margin:'auto', paddingBottom:'16px'}}>
                  
                <div className='justify-content-center' style={{display:'flex', justifyContent:'center' }}> 
                <VerticalLinearStepper/>
            </div > 
            </div>
                </div>
               
        }
      <ProjectInfoDrawer open={open} setOpen={setOpen}></ProjectInfoDrawer>

      
        </Stack> 
       
        
    )
}