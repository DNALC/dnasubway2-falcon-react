import React, { useContext, useState } from "react";
import { AccordionCollapse, AccordionContext, Button, Card, Col, ListGroup, Row, useAccordionButton } from "react-bootstrap";
import ReactTextareaAutosize from "react-textarea-autosize";

import ConsensusPicker from "./ConsensusPicker";
import Flex from "components/common/Flex";

import {ReactComponent as ConsIcon} from "./Icons/icon_Consensus.svg";
import { Accordion, AccordionDetails, AccordionSummary, ThemeProvider, Typography, Box, createTheme, Stack, SvgIcon } from "@mui/material";
import { ArrowForwardIos } from "@mui/icons-material";

function ConsensusIcon(props){
    return(
    <SvgIcon {...props} inheritViewBox>
        <ConsIcon/>
    </SvgIcon>
    );
    }

const ConsensusTab = ({ projectData }) => {
    const [transform, setTransform] = useState('rotate(0deg)')
    // function CustomToggle({ children, eventKey, callback }) {

    // const { activeEventKey } = useContext(AccordionContext);
    // const isCurrentEventKey = activeEventKey === eventKey;
    // const decoratedOnClick = useAccordionButton(eventKey,
    //     () => callback && callback(eventKey)
    // )
    // isCurrentEventKey ? setTransform('rotate(90deg)'):setTransform('rotate(0deg)');
    
    // const text = { isCurrentEventKey } ? 'open' : 'close'
    
    // return (
    //     <Card.Header
    //     style={{ backgroundColor: isCurrentEventKey ? '' : '' }}
    //     className='my-0 mx-0 flex-fill align-items-center justify-content-start text-start'
    //     onClick={decoratedOnClick}

    // >
    //     {children}
    //     </Card.Header>
    // );}
    return (
      
       <Accordion
       disableGutters
    elevation={0}
    sx={{padding:1 }}
    >
        <AccordionSummary
        
        aria-controls="trim-panel-content"
        id='trim-panel-header'
        expandIcon={<ArrowForwardIos/>}
      
        >
        <Stack  direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
         
         <Typography sx={{marginBottom:0}} fontFamily={'poppins'} color="textPrimary" fontWeight={500} variant="h6"><ConsensusIcon sx={{mr:2}}></ConsensusIcon>Edit Consensus</Typography>
        
         {/* <ArrowForwardIos style={{transform: transform}}/> */}
     </Stack>
        </AccordionSummary>
        <AccordionDetails>
        <ConsensusPicker projectData={projectData} />
        </AccordionDetails>
    </Accordion>
       
            
       
    );
};

export default ConsensusTab
