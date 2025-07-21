import { Box, Button, createTheme, FormHelperText, Stack, TextField, ThemeProvider, Typography } from "@mui/material";
import React, { Fragment } from "react";
import { Link, useNavigate } from "react-router-dom";
import paths from 'routes/paths';
import { useForgotPasswordMutation } from "features/api/profileSlice.ts";
import { backgroundGrey, darkBlue, offWhite } from "./BlueLine/components/Colors";
import AppBarMui from "./BlueLine/AppBar";
import { Icon } from "./Icons";


export default function ForgotPassword(){
  const [forgotPassword, {...forgotOther}] = useForgotPasswordMutation();
 const navigate=useNavigate();
      const handleSubmit = async (e) => {
          e.preventDefault();
          const formData = new FormData(e.target);
          const formDataObj = Object.fromEntries(formData);
          if (!e.target.checkValidity()) {
              e.target.reportValidity();
              return;
          }
          try {
            let resp;
            resp= await forgotPassword(formDataObj).unwrap();
          } catch (err) {
            console.error(err);
            return;
          }
         
        }
    return(
        <Fragment>
<AppBarMui></AppBarMui>
       
        <Stack padding={2} sx={{ height:'100%'}}>

       
    <Stack gap={2} component={'form'} noValidate onSubmit={handleSubmit} sx={{ padding:1, maxWidth:'600px', minWidth:'200px',mx:'auto', width:'100%', backgroundColor:offWhite, borderRadius:2, p:2 }}>
        <Stack gap={1}>
        <Typography fontFamily={'poppins'} textAlign={{md:'left'}} fontWeight={'600'} variant="h5" >
        Forgot Password
        </Typography>
        <Typography variant='p'>
         Submit your email to receive a password reset link.
        </Typography>
        
        </Stack> 
        {/* <ThemeProvider theme={theme}> */}
        <TextField type='email' id='email' name='email' label='Email' />
        {/* </ThemeProvider> */}
        <Stack rowGap={2} direction={'row-reverse'} sx={{justifyContent:'space-between', alignItems:'center', }}>
        <Box>
           <Button variant={'contained'} type="submit"
           endIcon={<Icon icon="next"></Icon>}
           >
            Submit
            </Button> 
        </Box>
        
       <Box>
        <Button
      
        size="medium"
           onClick={()=>navigate(paths.signIn)}
            >
                Return to Sign In
            </Button>
       </Box>
       </Stack>
            
            
           
  </Stack> 
  </Stack>
  
  </Fragment>
    )

}
