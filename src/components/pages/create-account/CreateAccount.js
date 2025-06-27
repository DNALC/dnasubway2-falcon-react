import { Box, Stack } from "@mui/material";
//import { FormControl, InputLabel, OutlinedInput, FormHelperText, TextField, createTheme, ThemeProvider, InputBase, Input, Button, Container } from "@mui/material";
import React from "react";
//import {useRef, useState} from "react";

import { motion } from "framer-motion";
import Logo from "components/common/Logo";
//import { ArrowForward, ArrowForwardIos, ArrowRight } from "@mui/icons-material";
import CreateAccountForm from "./CreateAccountForm";
import { darkBlue, offWhite } from "../BlueLine/components/Colors";
import { Link } from "react-router-dom";
import paths from 'routes/paths';



  



export default function CreateAccount(){
  
    return(
   
        <Stack direction="row" width={'100%'}  height={'100dvh'} margin='auto' bgcolor={darkBlue}>
            <Stack className=" text-white pb-4"   px={8} height='100%' justifyContent={'start'} textAlign='start' sx={{display:{xs:'none', sm:'none', md:'flex'}}} margin={'auto'} width={'80%'}>
                <Box paddingY={8} flexGrow={1}><Logo ></Logo></Box>
               <Box flexGrow={1}>
                <motion.h1
               style={{maxWidth:'450px'}}
                className=" text-white pb-4"
                 >
                    Start your journey by creating an account
                </motion.h1>
                <motion.h6 className='lead fw-light text-white' style={{lineHeight: '40px', maxWidth:'400px'}}>
                    With your DNA Subway account, you will unlock a world of new and improved bioinformatics tools built for users of all skill levels.
                </motion.h6>
             </Box>
             <Box display='flex' flexGrow={1} alignItems={'end'}>
                <p>Already have an account? <Link style={{color:'white', textDecoration:'underline'}} to={paths.signIn}>Sign in</Link>  </p>
             </Box>
            </Stack>
          
              
            <Box py={2} px={4} display='flex' m={{xs:0, sm:0, md:4, lg:4, xl:4}} borderRadius={4} flexDirection={'column'} bgcolor={offWhite} width={'100%'} maxHeight={'100dvh'}  justifyContent={{xs:'', sm:'center'}}>
               <CreateAccountForm></CreateAccountForm> 
            
            </Box>
          
        </Stack>
      
    )
}
