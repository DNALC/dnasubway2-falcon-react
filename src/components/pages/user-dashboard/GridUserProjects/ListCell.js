//import { Person, Public } from "@mui/icons-material";
//import { ButtonBase } from "@mui/material";
import { Box, IconButton, Link, Stack, Typography } from "@mui/material";
//import { gridColumnVisibilityModelSelector, gridDensitySelector, useGridApiContext, useGridSelector } from "@mui/x-data-grid-pro";
import { GridMoreVertIcon } from "@mui/x-data-grid-pro";
import React from "react";
import { ProjectIcon } from "./ProjectIcon";
import { formatDate } from "./DateFormatter";
function Card(props){
    const {children, ...other}=props;
    return(
        <Stack
        direction={'row'}
        gap={2}
        sx={{
            justifyContent:'space-between',
            alignItems: 'center',
            width: '100%',
            height: '100%',
            ...(other.sx || {}),
          }}
          {...other}>
            {children}
          </Stack>
    )
}
function CardTitle(props){
    const { children, params, ...other } = props;
    return(
      <Box>

      
       <Link 
         href={`../pages/starter${params.row.id ? "?pid=" + params.row.id : ""}`}
         style={{
           textDecoration: "underline",
           color: "inherit",
           width: "100%",
           display: "block",
           fontWeight:'500',
           fontFamily:'poppins',
         }}
        {...other}>
      

            {children}
        
        </Link>
       </Box>
    );
  
}
function CardContent(props) {
    const { children, ...other } = props;
    return (
      <Stack gap={0.25} sx={{ flexGrow: 1, paddingLeft:1,  ...(other.sx || {}) }} {...other}>
        {children}
      </Stack>
    );
  }
function CardDetailList(props) {
    const { children, ...other } = props;
    return (
      <Stack direction={{xs:'column', sm:'row'}} flexWrap="wrap" columnGap={1} {...other}>
        {children}
      </Stack>
    );
  }
  
function CardDetail(props) {
    const { children, ...other } = props;
    return (
      <Typography variant="caption" textOverflow={'ellipsis'} width={'100%'} fontFamily={'poppins'}{...other}>
        {children}
      </Typography>
    );
  }
 
  /*function CardIcon(props){
    const { children, ...other } = props;
    return(
      <Box>
        <ProjectIcon {...other}>{children}</ProjectIcon>
      </Box>
    )
  }*/

export default function ListCell(props){
    const { onOpenActions, ...params } = props;
    //const apiRef = useGridApiContext();
    //const density = useGridSelector(apiRef, gridDensitySelector);
    /*const columnVisibilityModel = useGridSelector(
        apiRef,
        gridColumnVisibilityModelSelector,
      );*/
    //const showDate=columnVisibilityModel.created_date !== false;
    //const showDescription=columnVisibilityModel.description !== false;
    //const showType= columnVisibilityModel.type !== false;



    return(
        <Card>
         <Stack 
         direction={'row'}
         gap={1.5}
         alignItems="center"
        
         >
          <ProjectIcon type={params.row.type} seqType={params.row.seqType}></ProjectIcon>
       
            <CardContent > 
               <CardTitle params={params}>{params.row.title}</CardTitle>
                    
        
               
               <CardDetailList>
                
                <CardDetail>Created {formatDate(params.row.date)}</CardDetail>
             
                           
                <CardDetail>{params.row.description}</CardDetail>
              
               </CardDetailList>

            </CardContent>  
             </Stack>
             <Box>
            <IconButton
            aria-label="More options"
            onClick={(event)=>{
                event.stopPropagation();
                onOpenActions();
            }}
            sx={{ mr: -0.75 }}
            >
                <GridMoreVertIcon fontSize="small"/>
            </IconButton>
          </Box>
        </Card>
    )
}
