import React from "react";
//import AppBarMui from "../BlueLine/AppBar";
//import { useLoaderData } from "react-router-dom";
import { Outlet } from "react-router-dom";
import { createTheme, ThemeProvider } from "@mui/material";
import { darkBlue } from "../BlueLine/components/Colors";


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

export function CreateMain(){

    return(

        <div style={{minHeight:'100dvh', fontFamily:'poppins',display:'inline-flex',  flexDirection:'column', width:'100%'}}>
    <ThemeProvider theme={mainTheme}>
    {/* <AppBarMui></AppBarMui> */}
    <Outlet/>
    </ThemeProvider>
    </div>
    )
    

}
