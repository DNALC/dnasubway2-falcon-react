import React, { useContext, useState, useMemo, useRef } from "react";
import {  AccordionCollapse, AccordionContext, Card, Col, Nav, Row, Tab, TabContainer, useAccordionButton } from "react-bootstrap";

import { Accordion, AccordionDetails, AccordionSummary, Box, Button, ButtonBase, createTheme, Divider, Stack, ThemeProvider, Typography } from "@mui/material";
import {ReactComponent as PIcon} from "./Icons/icon_Pair.svg";
import { SvgIcon } from "@mui/material";
import PairMRT from "./PairMRT";
import { ArrowForwardIos, AutoAwesome, Check } from "@mui/icons-material";

import { postData } from "../../FetchData";
import { blue, textSecondary } from "./Colors";
import { ButtonTooltip } from "components/pages/ButtonTooltip";
import { usePairSequenceMutation } from "features/api/blueSlice.ts";
import { selectProjectId } from "features/api/apiSlice.ts";


function PairIcon(props){
    return(
    <SvgIcon {...props} inheritViewBox>
        <PIcon/>
    </SvgIcon>
    );
    }


const PairTab = ({projectData}) => {
  const titleRefs = useRef({});
  const checkboxesRefs = useRef({});
  const anchorRefs = useRef({});
  const [completed, setCompleted]=useState(false);
  const [pairSequence, {...pairOther}]=usePairSequenceMutation();
  const pid=selectProjectId();
  const data = useMemo(() => {
    return projectData?.project?.sequences?.filter(
      (seq) => ((seq.read_type === "F" || seq.read_type === "R") && !seq.consensus_id)
    );
  }, [projectData?.project?.sequences]);
  const allData = useMemo(() => {
    return projectData?.project?.sequences?.filter(
      (seq) => (seq.read_type === "F" || seq.read_type === "R")
    );
  }, [projectData?.project?.sequences]);
  const autoPair = () => {
    let pairCount = 0;

    for (let k = 0; k < data.length - 1; k++) {
      const currentText = data[k].display_name;
      const nextText = data[k + 1].display_name;

      // Find the shorter string between currentText and nextText
      const shortest = currentText.length > nextText.length ? nextText : currentText;
      const lshortest = shortest.length;

      let mismatch = '';
      let i = 0;
      for (; i < lshortest; i++) {
        if (currentText.charAt(i) !== nextText.charAt(i)) {
          mismatch = currentText.charAt(i) + nextText.charAt(i);
          break;
        }
      }

      // Check mismatch condition and validate the pattern
      if (i > lshortest / 2 && mismatch !== '' && /^[RF]/i.test(mismatch)) {
        // console.log("MATCH");
        // console.log(currentText);
        // console.log(nextText);
        const file1_read_type = mismatch.charAt(0) === 'R' || mismatch.charAt(0) === 'r' ? "R" : "F";
        const file2_read_type = mismatch.charAt(1) === 'R' || mismatch.charAt(1) === 'r' ? "R" : "F";
        const file1_id = data[k].file_id;
        const file2_id = data[k + 1].file_id;
        if (data[k].sequence && data[k + 1].sequence) {
            // postData("consense_sequence", {"pid": projectData?.project?.id, "file1_id": file1_id, "file2_id": file2_id, "file1_read_type": file1_read_type, "file2_read_type": file2_read_type});
            pairSequence({"pid": projectData?.project?.id, "file1_id": file1_id, "file2_id": file2_id, "file1_read_type": file1_read_type, "file2_read_type": file2_read_type})
          }
        k++;
      }
    }
  
    return pairCount;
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
          
          <Stack direction={'row'} flexWrap={'wrap'} sx={{px:{xs:2,sm:2, md:3, lg:3, xl:3}, justifyContent:'space-between'}}>
          <Box  className=' mx-0 align-content-start' textAlign={'start'}>

         
          <Typography textAlign={'start'} fontWeight={600}>Auto Pair</Typography>
            <Typography fontSize={'.95em'} sx={{color:textSecondary}} textAlign={'start'}>Click the 'auto pair' button to automatically pair all unpaired sequences.</Typography>
            </Box>
            <Box mb={2} mt={1}>
              <ButtonTooltip
              enableConditions
              conditionTest={!allPaired}
              onClick={autoPair}
              buttonProps={{
                  startIcon:allPaired?<Check/>:<AutoAwesome/>,
                  loadingIndicator:'Pairing...'

              }}

              >
              {allPaired ? 'All Pairs Complete': nonePaired? 'Auto Pair All':'Auto Pair Unpaired'}

              </ButtonTooltip>
        
            </Box>
          </Stack>

       <Divider sx={{fontFamily:'poppins'}}>OR</Divider>
      <Box sx={{px:{xs:2,sm:2, md:3, lg:3, xl:3}}}>
       <Stack style={{ flexWrap: 'wrap', display:'flex' }}>
             <Typography textAlign={'start'} fontWeight={600} pt={1}>Manual Pair</Typography>
             <Typography fontSize={'.95em'} sx={{color:textSecondary}} textAlign={'start'} pb={1}>Create pairs by selecting two sequences to pair.</Typography>
      
              </Stack>
              
              
        
        
            {/* <PairsFinalMRT projectData={projectData}></PairsFinalMRT> */}
          <PairMRT projectData={projectData} titleRefs={titleRefs}></PairMRT> 
          </Box> 
        </AccordionDetails>
        </Accordion>

    
        
    );
};

export default PairTab
