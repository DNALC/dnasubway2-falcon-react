import { Box, Button, createTheme, Stack, TextField, ThemeProvider, Typography } from "@mui/material";
import React, { Fragment } from "react";
import { Link } from "react-router-dom";
import paths from 'routes/paths';
import { postData } from "./FetchData";
import { backgroundGrey, darkBlue } from "./BlueLine/components/Colors";
import AppBarMui from "./BlueLine/AppBar";
import { Icon } from "./Icons";


export default function ForgotPassword(){
    
    const theme=createTheme({
        typography:{
            button:{
                fontFamily:'poppins'
            }
        },
        components:{
            MuiButton:{
                styleOverrides:{
                    root:{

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
                        background:'white'
                    }
                }
            }
        }
    })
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
        <Fragment>
<AppBarMui></AppBarMui>
       
        <Stack padding={2} sx={{ height:'100%'}}>

       
    <Stack gap={2} component={'form'} noValidate onSubmit={handleSubmit} sx={{ padding:1, maxWidth:'600px', minWidth:'200px',mx:'auto', width:'100%' }}>
        <Stack gap={1}>
        <Typography fontFamily={'poppins'} textAlign={{md:'left'}} fontWeight={'600'} variant="h5" >
        Forgot Password
        </Typography>
        <Typography variant='p'>
         Enter your email to recover your password.
        </Typography>
        </Stack> 
        <ThemeProvider theme={theme}>
        <TextField type='email' id='email' name='email' label='Email' />
        </ThemeProvider>
        <Stack rowGap={2} sx={{justifyContent:'space-between', alignItems:'end'}}>
        <Box>
           <Button variant={'contained'} type="submit"
           endIcon={<Icon icon="next"></Icon>}
           >
            Recover Password
            </Button> 
        </Box>
        
       <Box>
        <Button
      
        size="medium"
            as={Link}
            to={paths.signIn}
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