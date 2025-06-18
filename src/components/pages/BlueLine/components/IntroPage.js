import { ArrowForwardIos, Circle } from '@mui/icons-material';
import { Box, Button, ButtonBase, createTheme, Divider, FormControl, FormControlLabel, FormLabel, Input, Radio, RadioGroup, Stack, TextField, ThemeProvider, Typography} from '@mui/material';
import Flex from 'components/common/Flex';
import React, { useEffect, useState } from 'react';
import {  ButtonGroup, Card, Col, Form, Nav, NavItem, Row, Tab, TabContainer, Tabs } from 'react-bootstrap';
import img from 'assets/img/illustrations/authentication-corner.png';
import { blue, darkBlue, medGrey, offWhite } from './Colors';
import { getData, postData } from "../../FetchData";
import SelectLabel from './SelectLabel';
import { Icon } from 'components/pages/Icons';
import { useCreateProjectMutation } from 'features/api/apiSlice.ts';
import { useNavigate } from 'react-router-dom';
const theme = createTheme({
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
                        color:darkBlue,
                       
                       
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
                        fontSize:'16px',
                        background:offWhite,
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
        },
    }

    }})
    async function createProject() {
      const title = document.getElementById("title")?.value;
      const description = document.getElementById("description")?.value;
      const sequencing_type = document.querySelector('input[name="sequencing-type-group"]:checked')?.value;
      const data = {
          "title": title,
          "description": description,
          "sequencing_type": sequencing_type
      };
      
      const response = await postData('project', data);
      if (response && "error" in response) {
          alert(response["error"]);
          return;
      }
      if (response && "status" in response && response["status"] === "error") {
          alert(`Error: ${"message" in data ? data.message : "unknown error"}`)
          return;
      }
      console.log(response);
  }
function TypeRadio(){
    const [value, setValue] = React.useState('sanger');

    const handleChange = (event) => {
      setValue(event.target.value);
    };
    return(
    <FormControl>
        <RadioGroup
        row
        id='seqType'
        aria-labelledby='sequencing-type-label'
        name='sequencing-type-group'
        value={value}
        onChange={handleChange}
        sx={{
          justifyContent:'space-around'
        }}
        >
        <FormControlLabel label={<Typography fontFamily={'poppins'}>Sanger Sequencing</Typography>} value='sanger' control={<Radio sx={{
          
          paddingY:0,
          
          '&.Mui-checked': {
            
          },}}/>}  ></FormControlLabel>
        <FormControlLabel label={<Typography fontFamily={'poppins'}>Nanopore Sequencing</Typography>} value='nanopore' control={<Radio sx={{
      
   
          '&.Mui-checked': {
     
          },}}/>}></FormControlLabel>    
        </RadioGroup>
    </FormControl>)
}
const IntroPage = () => {
 const navigate=useNavigate()
    const [create, {...createOther}]=useCreateProjectMutation();
  const handleCreate=async ()=>{
       const title = document.getElementById("title")?.value;
      const description = document.getElementById("description")?.value;
      const sequencing_type = document.querySelector('input[name="sequencing-type-group"]:checked')?.value;
      const data = {
          "title": title,
          "description": description,
          "sequencing_type": sequencing_type
      };
      let resp
      try{
        resp=await create(data).unwrap();
        navigate(resp.redirect);
        
        console.log(resp)

        
      }catch(err){
        console.error(err)
      }

  }
return(
  <div style={{margin:'auto', height:{sm:'100%', md:''}}}>
<Stack direction='column' bgcolor={medGrey}  color={darkBlue} gap={2}  textAlign={{md:'left', sm:'center', xs:'center'}}> 

  
   
    
{/*   
    <Typography  fontFamily='poppins'  variant={'h6'} sx={{ py:1}}>
       Start a new project</Typography> */}
       <Stack gap={2}>
        <Typography variant='h6'>Create Project</Typography>
        <ThemeProvider theme={theme}>
        <TextField autoFocus id='title' name='title' label='Project Title' ></TextField>
        <TextField multiline minRows={2} id='description' name='description' label='Description (optional)'></TextField>
       
        </ThemeProvider>
       
       </Stack>
        {/* <TextField id="title" required label="Project Title" variant="filled" sx={{backgroundColor:'white', borderRadius:1, fontFamily:'poppins'}}></TextField> */}
        <TypeRadio></TypeRadio>
       
    
   
</Stack>
 <Box mt={2}>
 <Button endIcon={<Icon icon='next'/>}
 fullWidth
 size='medium' 
 variant='contained'
 sx={{mb:2, backgroundColor:darkBlue,boxShadow:'none', color:offWhite, textTransform:'none',  fontFamily:'poppins'}} 
 onClick={()=>handleCreate()}>Start Project</Button>
        </Box>   
        </div>
);  
}

export default IntroPage
