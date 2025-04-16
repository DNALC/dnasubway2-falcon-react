import React, { useContext, useState, useMemo, useRef } from "react";
import {  AccordionCollapse, AccordionContext, Card, Col, Nav, Row, Tab, TabContainer, useAccordionButton } from "react-bootstrap";

import { Accordion, AccordionDetails, AccordionSummary, Box, Button, ButtonBase, createTheme, Divider, Stack, ThemeProvider, Typography } from "@mui/material";
import {ReactComponent as PIcon} from "./Icons/icon_Pair.svg";
import { SvgIcon } from "@mui/material";
import PairMRT from "./PairMRT";
import { ArrowForwardIos, AutoAwesome, Check } from "@mui/icons-material";

import { postData } from "../../FetchData";
import { blue } from "./Colors";
import { ButtonTooltip } from "components/pages/ButtonTooltip";
import { usePairSequenceMutation } from "features/api/blueSlice.ts";
import { selectProjectId } from "features/api/apiSlice.ts";

const theme=createTheme({
  palette:{
    primary:{
      main:blue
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
        MuiAccordionSummary:{
            styleOverrides:{
                expandIconWrapper:
             {
                
                '&.Mui-expanded':{
                transform: 'rotate(90deg)'
            }  }
            }
          }
        }
    
})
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
       <ThemeProvider theme={theme}>
            <Accordion
            disableGutters
            elevation={0}
            sx={{padding:1,  borderBottom: `1px solid lightgray`}}
    >
        <AccordionSummary
        
        aria-controls="trim-panel-content"
        id='trim-panel-header'
        expandIcon={<ArrowForwardIos/>}
      
        >
        <Stack  direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
         
         <Typography sx={{marginBottom:0}} fontFamily={'poppins'} color="textPrimary" fontWeight={500} variant="h6"><PairIcon sx={{mr:2}}></PairIcon>Pair Sequences </Typography>
        
         {/* <ArrowForwardIos style={{transform: transform}}/> */}
     </Stack>
        </AccordionSummary>
        <AccordionDetails>
          <Box>
          <Box className=' mx-0 align-content-start' textAlign={'start'}>
          <Typography textAlign={'start'} fontWeight={600}>Auto Pair</Typography>
            <Typography fontSize={'.95em'} color='textSecondary' textAlign={'start'}>Click the 'auto pair' button to automatically pair all unpaired sequences</Typography>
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
            {/* <Button 
              startIcon={allPaired?<Check/>:<AutoAwesome/>}
              disabled={allPaired}
              type='button'
              style={{fontFamily:'poppins', textTransform:'none',borderRadius:4, boxShadow:'none', color:allPaired ?blue :'white'}}
              variant={'contained'}
              onClick={autoPair}
                >
                  {allPaired ? 'All Pairing Completed': nonePaired? 'Auto Pair All':'Auto Pair Unpaired'}
            </Button> */}
            </Box>
          </Box>
	    {/* {data.length > 0 && 
      <Row className='px-0 align-items-center justify-content-center text-center' >
                <Col>
                    <Button
                       style={{borderRadius:8}}
                       onClick={autoPair}
                       className="py-2 mb-2 align-content-center bg-primary text-base " 
                           type='button'
                        
                           variant="contained"
                    >
                        <p className="py-0 my-0 px-3">{somePaired ? 'Auto Pair All' : 'Auto Pair Unpaired'}</p>
                    </Button>
                </Col>
                
            </Row>}
	  */}
       <Divider sx={{fontFamily:'poppins'}}>OR</Divider>
      
       <Stack style={{ flexWrap: 'wrap', display:'flex' }}>
             <Typography textAlign={'start'} fontWeight={600} pt={1}>Manual Pair</Typography>
             <Typography fontSize={'.95em'} color='textSecondary' textAlign={'start'} pb={1}>Create pairs by selecting two sequences to pair</Typography>
      
              </Stack>
              
               </Box> 
           
         
            {/* <PairsFinalMRT projectData={projectData}></PairsFinalMRT> */}
<PairMRT projectData={projectData} titleRefs={titleRefs}></PairMRT> 

        </AccordionDetails>
        </Accordion>
       </ThemeProvider>
    
        
    );
};

export default PairTab
