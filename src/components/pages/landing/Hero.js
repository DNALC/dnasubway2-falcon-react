import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useAppContext } from 'providers/AppProvider';
import bg1 from 'assets/img/minion_gif_08.gif';
import dashboardDark from 'assets/img/generic/dashboard-alt-dark.png';
import subwayMap from 'assets/img/SubwayMap.jpeg'
import dashboard from 'assets/img/generic/dashboard-alt.jpg';
import Section from 'components/common/Section';
import { getData, postData } from "../FetchData";
import { Col, Row } from 'react-bootstrap';
import { Link, useNavigate, useRoutes } from 'react-router-dom';
import { Typewriter } from 'react-simple-typewriter';
import Background from 'components/common/Background';
import { Box, Button, createTheme, Divider, Popover, Stack, ThemeProvider, Typography } from '@mui/material';
import { blue, darkBlue, grey } from '../BlueLine/components/Colors.js';
import { AddCircleOutline, Login, Logout } from '@mui/icons-material';
import { motion } from "framer-motion";
const theme=createTheme({
  palette:{
          primary:{
            main:darkBlue
          }
        },
        typography:{
          fontFamily:'poppins',
          textTranform:'none',
  
          button:{
            textTransform:'none',
            fontFamily:'poppins'
          }
      
        },
        components:{
      

      }
  
})

const Hero = () => {
 const navigate = useNavigate(); 

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
        const result = await getData("profile");
        setData(result);
        setLoading(false);
    })();
  }, []);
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
    // <Section
    //   className="py-0 overflow-hidden"
    //   // data-bs-theme="light"
     
    //   position="center bottom"
    //   overlay

    // >
    <ThemeProvider theme={theme}>
<Stack direction={'column'}   margin='auto' backgroundColor={darkBlue}>
 <Box sx={{display:'flex',  backgroundImage:`linear-gradient(to left, #0B172790, #0B1727),url(${subwayMap})`, backgroundSize:'100dvw', backgroundRepeat:'no-repeat'}}>
      <Stack sx={{ }} direction={'column'} p={{sm:8, xs:5}} maxWidth={'750px'}  justifyContent={'start'}>
        <motion.div
        
        initial="hidden"
        animate="visible"
        exit={{ opacity: 0, transition: { duration: 1 } }}
        variants={{ visible: { transition: { staggerChildren: 0.3 } } }}>

      
          <motion.h1 
           variants={{
            hidden: { opacity: 0},
            visible
          }}
          className=" text-white pb-4"
          style={{}}>
            
            {/* <span className="fw-bold">
               <Typewriter
                words={['Analyze', 'Explore', 'Edit', 'Examine']}
                loop={false}
                cursor={false}
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1000}
              />
        
            </span> */}
            <br />
            Explore DNA Sequences 
            <br/>
            With DNA Subway
          </motion.h1>
          <motion.p variants={itemVariants} className="lead text-white">
            
            DNA Subway 2.0 ties together powerful bioinformatics tools and databases to bring you the ability to assemble gene models, investigate genomes, work with phylogenetic trees, and analyze DNA barcodes.
          </motion.p>
          <motion.div variants={itemVariants}>
          <Stack direction={'row'} flexWrap={'wrap'} py={2} gap={2}>
	  {!data?.username && 
          <>
          <Button
            
            size='large'
            variant='contained'
            sx={{textTransform:'capitalize', backgroundColor:'white', color:'#0B1727', fontFamily:'poppins'}}
            onClick={() => navigate('/sign-in')}
            >
            Sign In
           
          </Button>
          <Button
            
            size='large'
            variant='contained'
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
          </>
	  }
	  {data?.username && 
          <>
            <Button
            onClick={() => { postData("logout"); setData(null); }}
            size='medium'
            variant='contained'
            sx={{textTransform:'capitalize', backgroundColor:'white', color:'#0B1727', fontFamily:'poppins'}}
            >
            Log Out of {data.username}
          </Button>
          <Button
          aria-describedby={id} 
          onClick={() => navigate('/pages/intro')}
          size='medium'
          variant='contained'
          sx={{textTransform:'capitalize', backgroundColor:'white', color:'#0B1727', fontFamily:'poppins'}}
          >
          Create New Project
        </Button>
        {/* <Popover
        
          container={container}
             id={id}
             open={open}
             anchorEl={anchorEl}
             onClose={handleClose}
             anchorOrigin={{
               vertical: 'bottom',
               horizontal: 'left',
             }}
             sx={{width:'100vw'}}
        >
          <Box sx={{backgroundColor:'white', }}>

          
          <Button>
            Blue Line
          </Button>
          </Box>
        </Popover> */}
            </>
           
          }</Stack>
          </motion.div>  
          </motion.div>
          
        </Stack></Box>
        {/* <Divider sx={{borderColor:'white'}} /> */}
         <Stack></Stack>
{/* <Box width={'100%'} maxHeight={'600px'}>
         <img src={bg1} style={{ width:"100%"}} alt='Nanopore Sequencing computer visual'></img>
          </Box> */}
          
          

    </Stack>
    </ThemeProvider>
    // </Section>
    

  );
};

export default Hero;
