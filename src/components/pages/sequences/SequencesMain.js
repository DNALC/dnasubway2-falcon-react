import { Box, createTheme, ThemeProvider } from "@mui/material";
//import { Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
//import { Fragment, useRef } from "react";
import AppBarMui from "../BlueLine/AppBar";
//import { CreateSequencesMain } from "./CreateSequences/CreateSequencesMain";
import { Outlet } from "react-router-dom";
import { getData } from "../FetchData";
import { darkBlue } from "../BlueLine/components/Colors";

const theme = createTheme({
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
                }
            }
        }
    }
  })
export function SequencesMain(){
    const [publicData, setPublicData] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchData = async () => {
      const data = await getData("get_sequence_repository_datafiles", {"user_id": 3});
      setPublicData(data);
      setLoading(false); 
    };
    fetchData();
  },[]);
  if (loading) {
    return;
  }
  console.log("Public data");
  console.log(publicData);
    
return(
   
        <Box minHeight={'100dvh'} height='100%'>
         <AppBarMui></AppBarMui>
         <ThemeProvider theme={theme}>
            <Box height={'100%'}>
            <Outlet data={publicData}/> 
            </Box>
         </ThemeProvider>
        
     
        </Box>
    
  
)
}
