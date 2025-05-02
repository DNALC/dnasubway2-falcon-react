import { Box, Button, ButtonBase, Chip, createTheme, Divider, FormControl, IconButton, InputLabel, ListSubheader, MenuItem, OutlinedInput, Stack, TextField, ThemeProvider, ToggleButton, ToggleButtonGroup, Typography } from "@mui/material";
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import React, { useEffect, useState } from "react";
import { Card } from "react-bootstrap";
import MyDropzone from "../components/Dropzone";
import { getData, postData } from "../../FetchData";
import Select from 'react-select';
import { blue } from "../components/Colors";
import SelectSampleSet from "../components/SelectSampleSet";
import { Add, AddOutlined, FileDownloadDone, FileDownloadDoneOutlined, Remove } from "@mui/icons-material";
import NanoImport from "./NanoImport";
import { NanoEditDataGrid } from "./nano-edit/NanoEditDataGrid";
import { NanoViewGrid } from "./NanoViewGrid";
import { ButtonTooltip } from "components/pages/ButtonTooltip";
import { api, selectProjectId } from "features/api/apiSlice.ts";
import { apiBlueLine } from "features/api/blueSlice.ts";



const theme = createTheme({
    palette:{
      primary:{
        main:blue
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
      '&.Mui-selected':{
     
                 backgroundColor:blue,
                 WebkitTextFillColor:'white'
              
             },
       MuiToggleButton:{
           styleOverrides:{
               root:{
                   
                   marginRight: 8,
                   border:`solid 1px ${blue}`,
                   textTransform:'uppercase',
                   color:blue,
                   fontWeight:'500',
                   marginBottom:8,
                   paddingBottom:3,
                   paddingTop: 3,
                   WebkitTextFillColor:blue ,
                   '&:hover, &.Mui-selected, &.Mui-selected:hover':{
                 backgroundColor:blue,
                 WebkitTextFillColor:'white'
               }
               
 
               },
                
           }
       },
       MuiToggleButtonGroup:{
           styleOverrides:{
               root:{
                   borderLeftColor:blue,
                   borderBottomLeftRadius:4,
                   borderBottomRightRadius:4,
                   borderTopLeftRadius:4,
                   borderTopRightRadius:4,
                   borderWidth:4,
                  
                 
               },
               firstButton:{
                   borderLeftColor:blue,
                   borderBottomLeftRadius:4,
                   borderBottomRightRadius:4,
                   borderTopLeftRadius:4,
                   borderTopRightRadius:4,
               },
               lastButton:{
                   borderLeftColor:blue,
                   borderBottomLeftRadius:4,
                   borderBottomRightRadius:4,
                   borderTopLeftRadius:4,
                   borderTopRightRadius:4,
               },
               middleButton:{
                   borderLeftColor:blue,
                  borderBottomLeftRadius:4,
                  borderBottomRightRadius:4,
                  borderTopLeftRadius:4,
                  borderTopRightRadius:4,
 
               },
               
             
           },
       }
 
   }

  }) 
export default function NanoSelect(){


  return(
    <ThemeProvider theme={theme}>
    <Stack gap={2} py={2} >
      <Card style={{boxShadow:'none'}}>

     
      <NanoImport></NanoImport>
      <Divider>OR</Divider>
      <SelectSampleSet />
       </Card>
      <Card className='my-2 justify-content-start align-content-center text-start flex-fill' style={{boxShadow:'none' }}>
              <Card.Header className='flex-fill pb-0'>
 
              <div className='h5'>Current Files</div>
    
            
            
</Card.Header>
<Card.Body>
  <NanoViewGrid></NanoViewGrid>
          
            {/* {currentFiles && 
            
            <Expanding/>
            } */}
          
</Card.Body>
</Card>
{/* <NanoEditDataGrid projectData={projectData}/>  */}
        </Stack></ThemeProvider>
    )
}
