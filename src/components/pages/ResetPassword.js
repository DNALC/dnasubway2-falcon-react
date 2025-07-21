import { Box, Button, debounce, Stack, TextField, Typography } from "@mui/material";
import { Fragment, useEffect, useState } from "react";
import AppBarMui from "./BlueLine/AppBar";
import { useNavigate, useParams } from "react-router-dom";
import { offWhite } from "./BlueLine/components/Colors";
import { useResetPasswordInfoQuery } from "features/api/apiSlice.ts";
import { KeyboardArrowRight } from "@mui/icons-material";

export default function ResetPassword() {
    const {token} = useParams();  
    const navigate=useNavigate();
    const {data, isError, isSuccess, error}=useResetPasswordInfoQuery({token});
    const [confirmMatch, setConfirmMatch] = useState(false);
    const [passwords, setPasswords]=useState({
        resetPassword:'',
        confirmPassword:''
    });
    // console.log(token, data, error)  ;

const validatePasswordsMatch = () => {
   
    setConfirmMatch((passwords.confirmPassword.length>0)&&(passwords.resetPassword !== passwords.confirmPassword));
        return;
    };
    // token_user({token})
const debounceValidate=debounce(()=>{

    validatePasswordsMatch();
}, 500);
useEffect(()=>{
    debounceValidate(); 
},[passwords.resetPassword, passwords.confirmPassword]);
const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswords((prev) => ({
        ...prev,
        [name]: value
    }));
   
};
  console.log(passwords);
return(
    <Fragment>
        <AppBarMui/>

        <Stack sx={{ padding:2, maxWidth:'600px', minWidth:'200px',mx:'auto',mt:2, width:'100%', backgroundColor:offWhite, borderRadius:2, p:2 }}>
          {isSuccess?
                <Stack gap={2} component={'form'} noValidate onSubmit={()=>{}}>
              

            <Typography variant='body1'>
                {data?.email} - {data?.username}
            </Typography>
            <Stack rowGap={2} sx={{maxWidth:'500px', margin:'auto'}}>
                <Typography variant="h6">Reset Password</Typography>
                <p>Enter your new password below.</p>
            </Stack>
            <input readOnly type="email" name="username" autoComplete="username" value={data?.email||''} style={{display:'none'}} />
            {/* Form for resetting password will go here */}
           <TextField error={confirmMatch} value={passwords.resetPassword} onChange={handlePasswordChange} type='password' id='resetPassword' name='resetPassword' label='New Password' autoComplete="new-password" />
           <TextField 
           error={confirmMatch} 
           value={passwords.confirmPassword} 
           helperText={confirmMatch ? 'Passwords do not match' : ''}
           onChange={handlePasswordChange} 
           type='password' 
           id='confirmPassword' 
           name='confirmPassword' 
           label='Confirm New Password' 
           autoComplete="new-password" />
           
           <Box>
           <Button variant="contained" type="submit" color="primary">
                Submit
            </Button>
            </Box>
            </Stack>:
            isError?
            <Stack>
                <Typography>
            Your request has expired or is invalid.

                </Typography>
                <Box>

                
                <Button
                endIcon={<KeyboardArrowRight />}
                onClick={() => navigate('/forgot')}
                >
                    Request a new password reset link
                </Button>
                </Box>
            </Stack>:
            <Stack>
                <Typography>
                    Loading...
                </Typography>
            </Stack>
            }
        </Stack>
    </Fragment>
)
}