import { Box, Button, Stack, TextField, Typography } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import paths from 'routes/paths';
import { postData } from "./FetchData";


export default function ForgotPassword(){
      const handleSubmit = (e) => {
          e.preventDefault();
          const formData = new FormData(e.target);
          const formDataObj = Object.fromEntries(formData);
          if (!e.target.checkValidity()) {
              e.target.reportValidity();
              return;
          }
          postData("forgot", formDataObj);
        }
    return(
    <Stack gap={2} component={'form'} noValidate onSubmit={handleSubmit}>
        <Box>
        <Typography fontFamily={'poppins'} textAlign={{sm:'center', md:'left'}} fontWeight={'600'} variant="h5" >
        Forgot Password
        </Typography>
        <Typography variant='p'>
         Enter your email to recover your password.
        </Typography>
        </Box>
        <TextField type='email' id='email' name='email' label='Email' />
        <Button variant={'contained'} type="submit">
            Recover Password
        </Button>
        <Typography py={2} variant="p">
            <Link to={paths.signIn}></Link>
            Return to Sign In
        </Typography>
  </Stack>
    )

}