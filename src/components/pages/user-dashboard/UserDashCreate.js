//import { Collapse, Grow } from "@mui/material";
import { Box, ButtonBase, Divider, Stack, Typography } from "@mui/material";
//import { useState } from "react";
import React, { useRef } from "react";
//import { darkBlue, grey } from "../BlueLine/components/Colors";
import { blue, green, purple } from "../BlueLine/components/Colors";
//import { motion } from "framer-motion";
//import { Add, AddCircleOutline, KeyboardArrowRight, Remove } from "@mui/icons-material";
//import { useRoutes } from "react-router-dom";
//import ProjectIntro from "../BlueLine/components/ProjectIntro";
//import zIndex from "@mui/material/styles/zIndex";
import { Card } from "react-bootstrap";
import { useNavigate } from 'react-router-dom';

function CreateProject(){
const handleRef =()=>{

}
    const navigate = useNavigate();
    //const [open, setOpen] = useState(false);
//const ref=useRef(null)
    /*const handleClick = () => {
      setOpen(!open);
    };*/
    return(
        <Card style={{flexDirection:'column',overflow:'hidden', display:'flex',alignContent:"stretch", boxShadow:'none'}}>
        <Card.Header>
            <h4>Create New Project</h4>
        </Card.Header>
        <Card.Body className="pt-0 pb-3 px-3">
            <Stack direction={{sm:'row', xs:'column'}} justifyContent={'left'} display={'flex'} textAlign={'left'}>
               <ButtonBase sx={{justifyContent:'left'}} focusRipple onClick={() => navigate('/create/blue')} onFocusVisible={handleRef}>
                <Box p={1}  width={'100%'} flexDirection={'column'} justifyContent={'left'} display={'flex'} borderRadius={2} border={`solid 2px ${blue}`}>
                <Typography noWrap variant="h6" fontFamily={'poppins'} color={blue} textAlign={'left'}>Blue Line:</Typography>
                <Typography display={'flex'} variant="p" color="black" textAlign={'left'} justifyContent={'left'}>Determine Sequence Relationships</Typography>
                </Box>
                </ButtonBase> 
                <Divider orientation="vertical" variant="middle" flexItem sx={{mx:2}}/>
                <ButtonBase  focusRipple sx={{justifyContent:'left'}}>
                <Box p={1} width={'100%'} flexDirection={'column'} justifyContent={'left'} borderRadius={2} border={`solid 2px ${green}`}>
                <Typography noWrap variant="h6" fontFamily={'poppins'} color={green} textAlign={'left'}>Green Line:</Typography>
                <Typography display={'flex'} variant="p" color="black" textAlign={'left'}>Next Generation Sequencing</Typography>
                </Box>
                </ButtonBase> 
                <Divider orientation="vertical" variant="middle" flexItem sx={{mx:2}}/>
                <ButtonBase  focusRipple sx={{justifyContent:'left'}}>
                <Box p={1} width={'100%'} flexDirection={'column'} justifyContent={'left'} borderRadius={2} border={`solid 2px ${purple}`}>
                <Typography noWrap variant="h6" fontFamily={'poppins'} color={purple} textAlign={'left'}>Purple Line:</Typography>
                <Typography display={'flex'} variant="p" color="black" textAlign={'left'}>Metabarcoding Analysis</Typography>
                </Box>
                </ButtonBase> 
                <Divider orientation="vertical" variant="middle" flexItem sx={{mx:2}}/>
                <ButtonBase  focusRipple sx={{justifyContent:'left'}}>
                <Box p={1} width={'100%'} flexDirection={'column'} justifyContent={'left'} borderRadius={2} border={`solid 2px ${purple}`}>
                <Typography noWrap variant="h6" fontFamily={'poppins'} color={purple} textAlign={'left'}>Orange Line:</Typography>
                <Typography display={'flex'} variant="p" color="black" textAlign={'left'}>Small Genome Assembly</Typography>
                </Box>
                </ButtonBase>
                
            </Stack>
      

    
   
{/* 
<Stack direction={{sm:'column', md:'row'}} gap={1} justifyContent='start' textAlign='start' alignItems={'center'}>
 <ButtonBase onClick={handleClick} sx={{mt:1}} ><motion.div
    className="box"
    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.9 }} 
    
>
   
        <Box sx={{backgroundColor:darkBlue, color:'white', borderRadius:1, py:1, px:2}}>
    <Typography fontFamily='poppins' fontWeight={500} noWrap><AddCircleOutline sx={{mr:1}}/>Create New Project</Typography>
</Box>
   
    
    </motion.div> </ButtonBase>
   <Box display='flex' flexDirection={'row'} gap={1}>
    <Grow in={open} mountOnEnter unmountOnExit {...(open ? { timeout: 1000 } : {})}>
        <ButtonBase 
        LinkComponent={element}
       
        >
        <motion.div 
         className="box"
        whileHover={{scale:1.02}}>
            <Box sx={{backgroundColor:blue, color:'white', borderRadius:1, p:1, mt:1}}>
            <Typography fontFamily={'poppins'} fontWeight={500} px={1}>
            Blue Line <KeyboardArrowRight sx={{ml:1}}/></Typography>
           
           </Box>   </motion.div>
           
    </ButtonBase>
    </Grow> 
    <Grow in={open} mountOnEnter unmountOnExit {...(open ? { timeout: 1000 } : {})}>
        <motion.div 
        whileHover={{scale:1.02}}>
        <ButtonBase 
        LinkComponent={<a href='./intro'>Green Line</a>}
        sx={{backgroundColor:green, color:'white', borderRadius:1, p:1, mt:1, opacity: 0.7}}
        disabled={true}
        >
            <Typography fontFamily={'poppins'} fontWeight={500} px={1}>
            Green Line</Typography>
           <KeyboardArrowRight></KeyboardArrowRight>
            </ButtonBase>
       </motion.div>
    </Grow>
    <Grow in={open} mountOnEnter unmountOnExit {...(open ? { timeout: 1000 } : {})}>
        <motion.div 
        whileHover={{scale:1.02}}>
        <ButtonBase 
        LinkComponent={<a href='./intro'>Purple Line</a>}
        sx={{backgroundColor:purple, color:'white', borderRadius:1, p:1, mt:1, opacity:0.7}}
        disabled={true}
        >
            <Typography fontFamily={'poppins'} fontWeight={500} px={1}>
            Purple Line</Typography>
           <KeyboardArrowRight></KeyboardArrowRight>
            </ButtonBase>
       </motion.div>
    </Grow>
    </Box>
</Stack>  */}

  </Card.Body>
</Card>
)
}
export default function UserDashCreate(){
    
    return(
        
        
        <CreateProject></CreateProject>
        
    )
}
