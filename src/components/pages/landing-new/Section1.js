
import React, { useState, useEffect, Fragment } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useAppContext } from 'providers/AppProvider';
import bg1 from 'assets/img/minion_gif_08.gif';
import dashboardDark from 'assets/img/generic/dashboard-alt-dark.png';
import subwayMap from 'assets/img/SubwayMap.jpeg'
import whiteSubwayMap from 'assets/img/white-subway-map.jpeg'
import dashboard from 'assets/img/generic/dashboard-alt.jpg';
import Section from 'components/common/Section';
import { getData, postData } from "../FetchData";
import { Col, Row } from 'react-bootstrap';
import { Link, useNavigate, useRoutes } from 'react-router-dom';
import { Typewriter } from 'react-simple-typewriter';
import Background from 'components/common/Background';
import { Box, Button, createTheme, Divider, Popover, Stack, ThemeProvider, Typography, useMediaQuery, useTheme } from '@mui/material';

import { blue, darkBlue, grey, medGrey, offWhite } from '../BlueLine/components/Colors.js';
import { AddCircleOutline, Login, Logout } from '@mui/icons-material';
import { motion } from "framer-motion";
import { useGuestLoginMutation, useLogoutMutation } from 'features/api/profileSlice';

const Buttons=(props)=>{
  const navigate = useNavigate(); 
  const [guestLogin, {...loginOther}]=useGuestLoginMutation();
  const [logOut, {...logoutOther}]=useLogoutMutation();
  const {signedIn, data, setData, id, itemVariants, loading}=props
  if (!loading){
  if (signedIn){
    return(
      <Stack 
      // component={motion.div}
      // variants={itemVariants}
      direction={'row'} sx={{flexWrap:'wrap', py:2, gap:2, justifyContent:'center'}}>
             <Button
            onClick={() => { 
              logOut().unwrap()
              .then(setData(null))
              .catch((err)=>console.error(err))
              // postData("logout"); 
              // setData(null); 
            }}
            size='medium'
            variant='outlined'
            sx={{textTransform:'capitalize', backgroundColor:'white', color:'#0B1727', fontFamily:'poppins'}}
            >
            Sign Out of {data.username}
          </Button>
          <Button
          aria-describedby={id} 
          onClick={() => navigate('/create/blue')}
          size='medium'
          variant='outlined'
          sx={{textTransform:'capitalize', backgroundColor:'white', color:'#0B1727', fontFamily:'poppins'}}
          >
          Create New Project
        </Button>
        </Stack>
  )
  }else{

  
  return(
    <Stack 
    // component={motion.div}
    // variants={itemVariants}
    direction={'row'} sx={{flexWrap:'wrap', py:2, gap:2, justifyContent:'center'}}>
    <Button
    
    size='medium'
    variant='outlined'
    sx={{textTransform:'capitalize', backgroundColor:'white', color:'#0B1727', fontFamily:'poppins'}}
    onClick={() => navigate('/sign-in')}
    >
    Sign In
    
  </Button>
    <Button
      
      size='medium'
      variant='outlined'
      sx={{textTransform:'capitalize', backgroundColor:'white', color:'#0B1727', fontFamily:'poppins'}}
      onClick={() => navigate('/create-account')}
      >
      
      Create Account
    
    </Button>
    <Button
      onClick={() => postData("guest")}
      
      size='large'
      variant='contained'
      sx={{textTransform:'capitalize', backgroundColor:'white', color:'#0B1727', fontFamily:'poppins'}}
    >
      Continue as Guest
      
    </Button>
      </Stack>
      
  )}}
  
}

export function Section1(){
 const theme=useTheme();
 const smallScreen=useMediaQuery(theme.breakpoints.down('md'))
 const navigate = useNavigate(); 

  const [data, setData] = useState(null);
  const [signedIn, setSignedIn]=useState(false)

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
        const result = await getData("profile");
        setData(result);
        setLoading(false);
      
    })();
  }, []);
  useEffect(()=>{
    if (data?.username){
      setSignedIn(true)
    }else{
      setSignedIn(false)
    }
  }, [data])
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  const container=document.querySelector('main')
  const open = Boolean(anchorEl);
  const id = open ? 'create-popover' : undefined;
  const visible = { opacity: 1, y: 0, transition: { duration: 0.5 } };

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible
};
  return (
  
<Stack direction={'column'}   sx={{width:'100%', background:offWhite}}>
 <Box sx={{display:'flex',  
  backgroundImage:`linear-gradient(to left, ${offWhite}60, ${offWhite}60),url(${whiteSubwayMap})`,
   backgroundSize:'100dvw', backgroundRepeat:'no-repeat'
  }}>
      <Stack sx={{
       width:'100%'
       
       }} >
        <Stack
       direction={'column'} 
       sx={{p:{sm:8, xs:5}, minHeight:'465px', justifyContent:'center', textAlign:'center', alignItems:'center',
       background:`radial-gradient(ellipse at center, ${offWhite} 50%, transparent 100% )`
       
      }}

        >

       <Stack
        // component={motion.div}
        // initial="hidden"
        // animate="visible"
        // exit={{ opacity: 0, transition: { duration: 1 } }}
        // variants={{ visible: { transition: { staggerChildren: 0.3 } } }}
        // style={{fontFamily:'poppins'}}
        //  className='text-white'
       >
        <Box
        // component={motion.div}
        // variants={{
        //   hidden: { opacity: 0},
        //   visible
        // }}
        >
         <Typography variant='h4' sx={{fontFamily:'poppins'}} className='h4'>
            Explore DNA Sequences 
            <br/>
            With DNA Subway
            </Typography>
        </Box>
   
	  <Buttons signedIn={signedIn} data={data} setData={setData} id={id} itemVariants={itemVariants} loading={loading}></Buttons>
         
       </Stack>
       
          </Stack>
        </Stack>
        </Box>
        {/* <Divider sx={{borderColor:'white'}} /> */}
         <Stack 
         sx={{minHeight:'400px', background:medGrey}}
         >

         </Stack>
{/* <Box width={'100%'} maxHeight={'600px'}>
         <img src={bg1} style={{ width:"100%"}} alt='Nanopore Sequencing computer visual'></img>
          </Box> */}
          
          

    </Stack>
    
  
    

  );
};
