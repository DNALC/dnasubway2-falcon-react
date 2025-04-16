import React from "react";

import AppBarMui from '../BlueLine/AppBar';
import { darkBlue } from '../BlueLine/components/Colors';
import { createTheme, ThemeProvider } from '@mui/material';
import { Outlet } from 'react-router-dom';
import { Section1 } from "./Section1";


 const mainTheme=createTheme({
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
  
  
          },
          contained:{
            "&:disabled":{
              color:'darkgrey'
            }
            
          },
          outlined:{
            color:darkBlue,
             borderColor:darkBlue,
            '&:disabled':{
              borderColor:'grey',
              color:'grey'
            }
          },
          disabled:{
            
            
          }
        }
      }
    }
  
  })

export function LandingNew() {

  return (
    <div style={{minHeight:'100dvh', backgroundColor:darkBlue, fontFamily:'poppins',display:'inline-flex',  flexDirection:'column', width:'100%'}}>
     {/* <NavbarTop/> */}

     <AppBarMui/>
   
<ThemeProvider theme={mainTheme}>

  <Section1></Section1>

      
</ThemeProvider>
   
    </div >
  );
};

