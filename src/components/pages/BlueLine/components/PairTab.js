import React, { useContext, useState, useMemo, useRef, Fragment } from "react";
import {  AccordionCollapse, AccordionContext, Card, Col, Nav, Row, Tab, TabContainer, useAccordionButton } from "react-bootstrap";

import { Accordion, AccordionDetails, AccordionSummary, Box, Button, ButtonBase, createTheme, Divider, Stack, ThemeProvider, Typography } from "@mui/material";
import {ReactComponent as PIcon} from "./Icons/icon_Pair.svg";
import { SvgIcon } from "@mui/material";
import PairMRT from "./PairMRT";
import { ArrowForwardIos, AutoAwesome, Check } from "@mui/icons-material";

import { blue, textSecondary } from "./Colors";
import { ButtonTooltip } from "components/pages/ButtonTooltip";
import { useAutoPairSequencesMutation } from "features/api/blueSlice.ts";
import { selectProjectId, sequences } from "features/api/apiSlice.ts";
import { InfoBody, InfoDrawer, InfoHeader } from "components/pages/InfoDrawer";
import { PairDataGrid } from "./PairDataGrid";


function PairIcon(props){
    return(
    <SvgIcon {...props} inheritViewBox>
        <PIcon/>
    </SvgIcon>
    );
    }


const PairTab = () => {
  const titleRefs = useRef({});
  const checkboxesRefs = useRef({});
  const anchorRefs = useRef({});
  const [completed, setCompleted]=useState(false);
  const [autoPairSequences, {...autoPairOther}]=useAutoPairSequencesMutation();
  const pid=selectProjectId();
  const seqs=sequences()||[];
  const data = useMemo(() => {
    return seqs?.filter(
      (seq) => ((seq.read_type === "F" || seq.read_type === "R") && !seq.consensus_id)
    );
  }, [seqs]);
  const allData = useMemo(() => {
    return seqs?.filter(
      (seq) => (seq.read_type === "F" || seq.read_type === "R")
    );
  }, [seqs]);
  const autoPair = () => {
     autoPairSequences({"pid": pid});
  };
    
  const [transform, setTransform] = useState('rotate(0deg)')
    // function CustomToggle({ children, eventKey, callback }) {

    // const { activeEventKey } = useContext(AccordionContext);
    // const isCurrentEventKey = activeEventKey === eventKey;
    // const decoratedOnClick = useAccordionButton(eventKey,
    //     () => callback && callback(eventKey)
    // )
    // isCurrentEventKey ? setTransform('rotate(90deg)'):setTransform('rotate(0deg)')
    // ;
    
    // const text = { isCurrentEventKey } ? 'open' : 'close'
    
    // return (
    //     <Card.Header
    //     style={{ backgroundColor: isCurrentEventKey ? '' : '' }}
    //      className='my-0 mx-0 flex-fill align-items-center justify-content-start text-start'
    //     onClick={decoratedOnClick}
    //     tabIndex={0}
    //    role="button"
    //    aria-pressed="false"
    // >
    //     {children}
    //     </Card.Header>
    // );} 
    
    
const nonePaired=data.length === allData.length 
const allPaired=data.length <= 0
    return (
    
            <Accordion
            disableGutters
            elevation={0}
            sx={{py:1,px:0,}}
    >
        <AccordionSummary
        sx={{px:{xs:2,sm:2, md:3, lg:3, xl:3}}}
        aria-controls="trim-panel-content"
        id='trim-panel-header'
        expandIcon={<ArrowForwardIos/>}

        >
        <Stack  direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
         
         <Typography sx={{marginBottom:0}} fontFamily={'poppins'} color="textPrimary" fontWeight={500} variant="h6"><PairIcon sx={{mr:2}}></PairIcon>Pair Sequences </Typography>
        
         {/* <ArrowForwardIos style={{transform: transform}}/> */}
     </Stack>
        </AccordionSummary>
        <AccordionDetails sx={{px:0}}>
          
          <Stack direction={{md:'row', lg:'row', xl:'row'}} flexWrap={'nowrap'} sx={{ px:{xs:2,sm:2, md:3, lg:3, xl:3}, justifyContent:'space-between'}}>
          <Box  className=' mx-0 align-content-start' textAlign={'start'} >

          <Typography textAlign={'start'} fontWeight={600}>Auto Pair</Typography>
            <Typography fontSize={'.95em'} sx={{color:textSecondary}} textAlign={'start'}>Click the 'auto pair' button to automatically pair all unpaired sequences.</Typography>
            </Box>
            <Box mb={2} mt={1} sx={{alignSelf:{xs:'start', sm:'start'}}}>
              <ButtonTooltip
              enableConditions
              conditionTest={!allPaired}
              onClick={autoPair}
              buttonProps={{
                  startIcon:allPaired?<Check/>:<AutoAwesome/>,
                  loadingIndicator:'Pairing...',
                  sx:{
                    textWrap:'nowrap'
                  }

              }}
              tooltipProps={{
                    title:'All pairing is completed'
                }}

              >
              {allPaired ? 'All Pairs Complete': nonePaired? 'Auto Pair All':'Auto Pair Unpaired'}

              </ButtonTooltip>
        
            </Box>
          </Stack>

       <Divider sx={{fontFamily:'poppins'}}>OR</Divider>
      <Box sx={{px:{xs:2,sm:2, md:3, lg:3, xl:3}}}>
       <Stack style={{ flexWrap: 'wrap', display:'flex' }}>
        <Stack direction={'row'} sx={{justifyContent:'space-between'}}>
             <Typography textAlign={'start'} fontWeight={600} pt={1}>Manual Pair</Typography>

          <InfoDrawer title='Pairing'>
              <PairingInfo/>
          </InfoDrawer>
        </Stack>

             <Typography fontSize={'.95em'} sx={{color:textSecondary}} textAlign={'start'} pb={1}>Create pairs by selecting two sequences to pair.</Typography>
      
              </Stack>
              
              
        
        
            {/* <PairsFinalMRT projectData={projectData}></PairsFinalMRT> */}
          <PairMRT titleRefs={titleRefs}></PairMRT> 
         {/* <PairDataGrid/> */}
          </Box> 
        </AccordionDetails>
        </Accordion>

    
        
    );
};
function PairingInfo(){
  return(
  <Fragment>
    <Stack gap={2}>
      <InfoHeader>Pairing</InfoHeader>
      <InfoBody>
        Description
      </InfoBody>
    </Stack>
  </Fragment>)
}
export default PairTab
