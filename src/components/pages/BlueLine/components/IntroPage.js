import { ArrowForwardIos, Circle } from '@mui/icons-material';
import { Box, Button, ButtonBase, createTheme, Divider, FormControl, FormControlLabel, FormLabel, Input, Radio, RadioGroup, Stack, TextField, Typography} from '@mui/material';
import Flex from 'components/common/Flex';
import React, { useEffect, useState } from 'react';
import {  ButtonGroup, Card, Col, Form, Nav, NavItem, Row, Tab, TabContainer, Tabs } from 'react-bootstrap';
import img from 'assets/img/illustrations/authentication-corner.png';
import { blue, darkBlue, medGrey, offWhite } from './Colors';
import { getData, postData } from "../../FetchData";
import SelectLabel from './SelectLabel';
const theme = createTheme({
    components:{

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
const IntroPage = ({matches}) => {
 
    
  
return(
  <div style={{margin:'auto', height:{sm:'100%', md:''}}}>
<Stack direction='column' bgcolor={medGrey}  color={darkBlue} gap={2}  textAlign={{md:'left', sm:'center', xs:'center'}}> 

  
   
    
{/*   
    <Typography  fontFamily='poppins'  variant={'h6'} sx={{ py:1}}>
       Start a new project</Typography> */}
       <Stack gap={.5}>
        <SelectLabel>Project Title</SelectLabel>
       
       <Input
       id="title"
       sx={{
       py:1,
        px:1,
        background:offWhite,
        

       }}
       autoFocus
       size='small'
       ></Input>
      
       </Stack>
       <Stack gap={.5}>
        <SelectLabel>Description (optional)</SelectLabel>
       
       <Input
       multiline
       rows={2}
       id="description"
       sx={{
       py:1,
        px:1,
        background:offWhite,
        

       }}
       
       size='small'
       ></Input>
       </Stack>
        {/* <TextField id="title" required label="Project Title" variant="filled" sx={{backgroundColor:'white', borderRadius:1, fontFamily:'poppins'}}></TextField> */}
        <TypeRadio></TypeRadio>
       
    
   
</Stack>
 <Box mt={2}>
 <Button endIcon={<ArrowForwardIos></ArrowForwardIos>}
 fullWidth
 size='medium' 
 variant='contained'
 sx={{mb:2, backgroundColor:darkBlue,boxShadow:'none', color:offWhite, textTransform:'none',  fontFamily:'poppins'}} 
 onClick={createProject}>Start Project</Button>
        </Box>   
        </div>
);  
}

export default IntroPage
