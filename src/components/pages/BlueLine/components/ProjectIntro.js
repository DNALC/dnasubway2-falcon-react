import { Box, Button, Container, Grid, Paper, RadioGroup, Stack, TextField, ThemeProvider, Typography, useMediaQuery, useTheme } from "@mui/material";
import Flex from "components/common/Flex";
import React, { useEffect, useState } from "react";
import IntroPage from "./IntroPage";
import { getData, postData } from "./FetchData.tsx";
import IntroComponent from "./IntroComponent";
import { ArrowBackIos, ArrowForwardIos } from "@mui/icons-material";
import { blue } from "./Colors";
import { useNavigate } from "react-router-dom";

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

function PageContent(){
  let navigate=useNavigate();
    const theme=useTheme();
    const matches=useMediaQuery(theme.breakpoints.down('sm'));
    return(
       
 <Box justifySelf={"center"} justifyContent={'center'} height={'100dvh'} overflow={'hidden'} sx={{bgcolor:'white', display:'flex' }}> 
     <ThemeProvider theme={theme}>
      
            {/* <Typography variant='h4' fontFamily={'poppins'}>Next Stop:</Typography> */}
            
       <Stack direction={{sm:'column', md:'row'}} height={'100%'} width={'100%'} maxWidth={'1600px'}> 
            <Button
          startIcon={<ArrowBackIos/>}
          size={matches?'small':'large'}
          sx={{
            m:{xs:2, sm:4},
            color:blue,
            textTransform:'none',
            fontFamily:'poppins',
            position:'absolute',
            fontWeight:'500'

          }}
        onClick={()=>navigate(-1)} >
          Back 
        </Button>
        <Stack direction={'column'} p={matches ? 2 :4} margin={{sm:'2',md:'auto'}}> 
     
        <Stack direction={'column'} gap={.5} mb={3} textAlign={{md:'left', sm:'center', xs:'center'}}>
            <Typography variant={matches?'h5':'h3'}sx={{ fontWeight:'bold', fontFamily:'poppins', color:blue}}>Blue Line:</Typography>
            <Typography variant={matches?'h6':'h4'}sx={{ fontFamily:'poppins', color:blue}}>Determine Sequence Relationships</Typography>
            </Stack>
        
        <IntroComponent/> 
        </Stack>
       <Stack sx={{backgroundColor:blue, maxWidth:{lg:'800px'}, p:matches ? 2 :4, maxHeight:'100%', m:{sm:0, md:4}, borderRadius:{sm:0, md:4}, height:matches?'100%':'unset'}}>
        <IntroPage matches={matches}></IntroPage>
        
       </Stack>
        
        
        </Stack>
     
           
   </ThemeProvider>
    
    </Box>
    );
}
export default function(){
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
        const result = await getData("profile");
        setData(result);
        setLoading(false);
    })();
  }, []);
  if (loading) {
    return <div>Loading...</div>;
  }
  if (data && data.error) {
    if (data.error === "User not authenticated") {
        document.location.href = "/landing";
    }
    return <div>Error: {data.error}</div>;
  }
  if (data && "status" in data && data.status === "error") {
    return <div>Error: {"message" in data ? data.message : "unknown error"}</div>;
  }
  return(
     <div className='justify-content-center' style={{display:'flex', flexDirection:'column'}}>
	  {false && <p>{data.username}</p>}
     <PageContent></PageContent>
     </div>
  );
}
