import React from "react";
import { Box, Button, createTheme, Stack, TextField, ThemeProvider, Typography } from "@mui/material";
import Logo from "components/common/Logo";
import { motion } from "framer-motion";
import { darkBlue, offWhite } from "./BlueLine/components/Colors";
import { Link, useNavigate } from "react-router-dom";
import paths from 'routes/paths';
import { useSignInMutation } from "features/api/profileSlice.ts";
import { api } from "features/api/apiSlice.ts";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";

const theme=createTheme({
    components:{
        MuiButton:{
            defaultProps:{
                variant:'contained'
            },
            styleOverrides:{
              contained:{
                backgroundColor:darkBlue,
              },
              outlined:{
                borderColor:darkBlue,
                color:darkBlue
              },
                root:{
                    boxShadow:'none',
                    fontFamily:'poppins',
                    textTransform:'none',
                 
                    fontSize:'16px'
                }
            }
        },
        MuiMenuItem:{
          styleOverrides:{
            root:{
              fontFamily:'poppins'
            }
          }
        },
        MuiTextField:{
            defaultProps:{
                fullWidth:true, 
                variant:'outlined',
               
                slotProps:{
                  select:{
                    MenuProps:{
                      sx:{
                        maxHeight:'50vh'
                      }
                    }
                  },
                    inputLabel:{
                        variant:'filled',
                        shrink:true,
                        sx:{
                            fontFamily:'poppins',
                            fontSize:'18px',
                           
                           
                            mb:'2px'
                        }
                    },
                    htmlInput:{
                        sx:{
                          paddingTop:'26px',
                          paddingBottom:'8px',
                          className:'form-control',
                          fontSize:'16px'
                        }
                    },
                    input:{
                        label:'',
                      
                        sx:{
                            fontFamily:'poppins',
                            fontSize:'16px'
                        }
                    },
                    formHelperText:{
                        sx:{
                            mx:'2px'
                        }
                    }
                }
            },
            styleOverrides:{
                root:{
                    
                }
            }
        }
    }
})

export default function SignIn(){
const [signIn, {...other}]=useSignInMutation()
const navigate=useNavigate();
const dispatch=useAppDispatch()
    const handleSubmit = (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const formDataObj = Object.fromEntries(formData);
      if (!e.target.checkValidity()) {
          e.target.reportValidity();
          return;
      }
      signIn(formDataObj)
      .unwrap()
        .then((payload)=>dispatch(api.endpoints.getProfile.initiate()))
        .then(() => navigate('/dashboard'))
        .catch((error)=>dispatch(showSnackbar(error?.data?.error||'An unknown error has occurred.', 'error')))
    }
    return(
        <Stack direction="row" width={'100%'}  height={'100dvh'} margin='auto' bgcolor={darkBlue}>
                    <Stack className=" text-white"   px={8} py={6} height='100%' justifyContent={'start'} textAlign='start' sx={{display:{xs:'none', sm:'none', md:'flex'}}} margin={'auto'} width={'80%'}>
                        <Box paddingY={8} flexGrow={1}><Logo ></Logo></Box>
                    <Box flexGrow={1}>
                        <motion.h1
                    style={{maxWidth:'450px'}}
                        className=" text-white"
                        >
                                Sign in to your account
                        </motion.h1>
                        {/* <motion.h6 className='lead fw-light text-white' style={{lineHeight: '40px', maxWidth:'400px'}}>
                        Lorem ipsum     
                        </motion.h6> */}
                    </Box>
                    <Box display='flex' flexGrow={1} alignItems={'end'}>
                        <p>Don't have an account? <Link style={{color:'white', textDecoration:'underline'}} to={paths.createAccount}>Create account</Link>  </p>
                    </Box>
                    </Stack>
                    <Box py={2} px={4} display='flex' m={{sm:2, md:4}} borderRadius={4} flexDirection={'column'} bgcolor={offWhite} width={'100%'}  justifyContent={'center'}>
                    
                    <ThemeProvider theme={theme}>
                      <Stack gap={2} component={'form'} noValidate onSubmit={handleSubmit} sx={{width:'100%', maxWidth:'600px', margin:'auto'}}>
                        <Box>
                        <Typography fontFamily={'poppins'} textAlign={'left'} fontWeight={'600'} variant="h5" >
                       Sign In
                    </Typography>
                    <Typography variant='p'>
                      Welcome back! Sign in with your email to get started.
                    </Typography>
                    </Box>
                        <TextField type='email' id='email' name='email' required label='Email' />

                 
                        <TextField id='password' type='password' name='password' required label='Password' />
                        <Button variant={'contained'} type="submit">
                          Sign In
                        </Button>
                        {/* <Typography py={2} variant="p">
                            Forgot password?
                        </Typography> */}
                      </Stack>
                   
                      


                    </ThemeProvider>
                    
                    </Box>
                </Stack>

    )
}


