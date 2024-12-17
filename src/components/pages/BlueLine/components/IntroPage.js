import { ArrowForwardIos, Circle } from '@mui/icons-material';
import { Box, Button, ButtonBase, createTheme, Divider, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, Stack, TextField, Typography} from '@mui/material';
import Flex from 'components/common/Flex';
import React, { useEffect, useState } from 'react';
import {  ButtonGroup, Card, Col, Form, Nav, NavItem, Row, Tab, TabContainer, Tabs } from 'react-bootstrap';
import img from 'assets/img/illustrations/authentication-corner.png';
import { blue } from './Colors';
import { getData, postData } from "./FetchData.tsx";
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
          color: 'white',
          paddingY:0,
          
          '&.Mui-checked': {
            color: 'white',
          },}}/>}  ></FormControlLabel>
        <FormControlLabel label={<Typography fontFamily={'poppins'}>Nanopore Sequencing</Typography>} value='nanopore' control={<Radio sx={{
          color: 'white',
   
          '&.Mui-checked': {
            color: 'white',
          },}}/>}></FormControlLabel>    
        </RadioGroup>
    </FormControl>)
}
const IntroPage = ({matches}) => {
 
    
  
return(
  <div style={{margin:'auto', height:{sm:'100%', md:''}}}>
<Stack direction='column' bgcolor={blue}  color='white' gap={2}  textAlign={{md:'left', sm:'center', xs:'center'}}> 

  
   
    
  
    <Typography  fontFamily='poppins'  variant={matches?'h6':'h4'} sx={{color:'white', py:1}}>
       Title your project & select a sequencing type to get started</Typography>
        <TextField id="title" required label="Project Title" variant="filled" sx={{backgroundColor:'white', borderRadius:1, fontFamily:'poppins'}}></TextField>
        <TextField id="description" multiline rows={2}label="Project Description" variant="filled"  sx={{backgroundColor:'white', borderRadius:1,fontFamily:'poppins' }}></TextField>
        <TypeRadio></TypeRadio>
       
    
   
</Stack>
 <Box mt={2}>
 <Button endIcon={<ArrowForwardIos></ArrowForwardIos>}
 fullWidth
 size='medium' 
 variant='contained'
 sx={{mb:2, backgroundColor:'white',boxShadow:'none', color:blue, textTransform:'none',  fontFamily:'poppins'}} 
 onClick={createProject}>Start Project</Button>
        </Box>   
        </div>
);  
}

export default IntroPage
