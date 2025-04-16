import { Drawer, Stack, ThemeProvider, Typography, useMediaQuery } from "@mui/material";
import React, { Fragment, useContext } from "react";
import { DrawerHeader } from "../user-dashboard/GridUserProjects/ProjectDrawer";
import { ProjectDataContext, theme } from "./Starter";
import { formatDate } from "../user-dashboard/GridUserProjects/DateFormatter";
import { PROJECT_TYPE_ICON } from "../user-dashboard/GridUserProjects/ProjectIcon";

function InfoFormat(props){
    const {label, value, ...other}=props;
    return(
        <Stack>
        <Typography variant="body2" id='title' alignContent='center'>{label}</Typography>
        
        <Typography 
        fontWeight={500}  
        gutterBottom 
        variant="body2" 
        flexWrap={'wrap'} 
        sx={{paddingTop:'1px',
           

        }}
        {...other}
        >
            {value===""?"None":value}
        </Typography>
        
       
    </Stack>
    )
}

function DrawerContentProjects(props){
    const {project}=props;
   const projectTypes={
    "PHY":"Blue",
    "NGS":"Green",
    "UB":"Purple"
};
const typeMessage=PROJECT_TYPE_ICON[projectTypes[project.project_type]]
const typeValue=`${projectTypes[project.project_type]} Line: ${typeMessage.description}`

    return(
        <Fragment>
            <DrawerHeader>
                <Typography variant="h6">
                    Project Info
                </Typography>
            </DrawerHeader>
            <Stack gap={2} sx={{p:2}}>
              <InfoFormat label='Title' value={project.title}></InfoFormat>
              <InfoFormat label='Description' value={project.description}></InfoFormat>
              <InfoFormat label='Date' value={formatDate(project.created_date)}></InfoFormat>
              <InfoFormat label='Owner' value={project.username}></InfoFormat>
              <InfoFormat label='Project Type' value={typeValue}></InfoFormat>
              <InfoFormat label='Sequencing Type' value={project.sequencing_type} textTransform='capitalize'></InfoFormat>
             
            </Stack>
        </Fragment>
    )

}

export function ProjectInfoDrawer(props){
    const {open, setOpen}=props
    const {projectData}=useContext(ProjectDataContext)
    const wideScreen = useMediaQuery((theme) => theme.breakpoints.up('sm'));
    return(
        
        <Drawer
        anchor={wideScreen?"right":'bottom'}
        open={open}
        onClose={()=>setOpen(false)}
      
        
        PaperProps={{
            sx:{
                minWidth:'330px',
                maxWidth:wideScreen?'450px':'100%',
                minHeight:'50%'
            }
        }}

        >
            <DrawerContentProjects project={projectData?.project}/>
        </Drawer>
      
    )
}
