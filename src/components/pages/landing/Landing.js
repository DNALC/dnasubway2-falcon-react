import React from 'react';

import AppBarMui from '../BlueLine/AppBar';
//import { motion, useInView, useMotionValue, useScroll, useTransform } from 'framer-motion';
import { darkBlue } from '../BlueLine/components/Colors';
import { createTheme, ThemeProvider } from '@mui/material';
//import { Outlet } from 'react-router-dom';
import { Hero } from './Hero';
import FooterContainer from '../BlueLine/Footer';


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
            backgroundColor:darkBlue,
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

export function Landing() {

  return (
    <div style={{minHeight:'100dvh', fontFamily:'poppins',display:'inline-flex',  flexDirection:'column', width:'100%'}}>
     {/* <NavbarTop/> */}
<ThemeProvider theme={mainTheme}>
     <AppBarMui/>
   


  <Hero></Hero>
<FooterContainer/>
     
</ThemeProvider>
   
    </div >
  );
};

