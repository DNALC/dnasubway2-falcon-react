import React, { createContext, useContext, useState, useMemo, Fragment } from "react";
import { AccordionCollapse, AccordionContext, Card, Col, Form, Row, useAccordionButton } from "react-bootstrap";
import ReactTextareaAutosize from "react-textarea-autosize";
import SequencePicker from "./SequencePicker";
import { MuscleData } from "./SampleMuscle";
import { Accordion, AccordionDetails, AccordionSummary, Box, Button, ButtonBase, createTheme, Divider, Stack, ThemeProvider, Typography } from "@mui/material";
import {ReactComponent as TIcon} from "./Icons/icons_Trim.svg";
import { SvgIcon } from "@mui/material";
import Flex from "components/common/Flex";
import { ArrowDownward, ArrowForward, ArrowForwardIos, AutoAwesome, Check, Close, ExpandMore } from "@mui/icons-material";
import TrimComposite from "./TrimComposite";
import { postData } from "../../FetchData";
import { blue, textSecondary } from "./Colors";
import { ButtonTooltip } from "components/pages/ButtonTooltip";
import { ProjectDataContext } from "../Starter";
import { InfoBody, InfoDrawer, InfoHeader } from "components/pages/InfoDrawer";
import { selectProjectId, sequences } from "features/api/apiSlice.ts";
import { useTrimAllMutation } from "features/api/blueSlice.ts";


function TrimIcon(props){
    return(
    <SvgIcon {...props} inheritViewBox>
        <TIcon/>
    </SvgIcon>
    );
    }
const TrimTab = () => {
    const {projectData}=useContext(ProjectDataContext);
   const seqs=sequences();
   const pid=selectProjectId();
   const [trimAll, {...other}]=useTrimAllMutation();
  
  const [transform, setTransform] = useState('rotate(0deg)');
// function CustomToggle({ children, eventKey, callback }) {
   
//     const { activeEventKey } = useContext(AccordionContext);
//     const isCurrentEventKey = activeEventKey === eventKey;
//     const decoratedOnClick = useAccordionButton(eventKey,
//         () => callback && callback(eventKey)
//     )
//     isCurrentEventKey ? setTransform('rotate(90deg)'):setTransform('rotate(0deg)');
    
//     const text = { isCurrentEventKey } ? 'open' : 'close'
//     return (
//         <ButtonBase  aria-controls="panel-content" onClick={decoratedOnClick} tabIndex={0} role="button" 
//         aria-pressed="false" sx={{width:'100%'}}>
//            <Card.Header
       
//         className='my-0 mx-0 flex-fill align-items-center justify-content-start text-start'
//     >
//         <Stack  direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
         
//             <h4 style={{marginBottom:0}}><TrimIcon sx={{mr:2}}></TrimIcon>Trim Sequences </h4>
           
//             <ArrowForwardIos style={{transform: transform}}/>
//         </Stack></Card.Header>
        
//         </ButtonBase>
//     );}

  
  const projectSequences = useMemo(() => {
      return seqs?.filter(
          (seq) => (seq.read_type === "F" || seq.read_type === "R") /*&& !seq.paired_id*/
      );
  }, [seqs]);
  const hasSeqs=projectSequences.length>0;
  const allTrimmed = projectSequences.every(
      (seq) => (seq.trim_start !== 0 || seq.trim_end !== 0)
  );

  const noneTrimmed = projectSequences.every(
      (seq) => (seq.trim_start === 0 && seq.trim_end === 0)
  );
 
  const handleClick=async()=>{
let resp
try{
resp=await trimAll({pid: pid})
}catch(err){
console.error(err)
}
   

  }

    const message=(!hasSeqs) ? 'No sequences': noneTrimmed ? 'Auto Trim All' : allTrimmed?'All Trims Complete':'Auto Trim Untrimmed'

    return (
       

    <Accordion
    elevation={0}
    disableGutters={true}
    sx={{py:1,
        px:0,
      
    }}
    >
        <AccordionSummary
        sx={{px:{xs:2,sm:2, md:3, lg:3, xl:3}}}
        aria-controls="trim-panel-content"
        id='trim-panel-header'
        expandIcon={<ArrowForwardIos/>}
      
        >
        <Stack  direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
         
         <Typography sx={{marginBottom:0}} fontFamily={'poppins'} color="textPrimary" fontWeight={500} variant="h6"><TrimIcon sx={{mr:2}}></TrimIcon>Trim Sequences </Typography>
        
         {/* <ArrowForwardIos style={{transform: transform}}/> */}
     </Stack>
        </AccordionSummary>
        <AccordionDetails sx={{px:0}}>
               <Box className=' mx-0 align-content-start' textAlign={'start'}>
        <Stack direction={'row'} flexWrap={'wrap'} sx={{px:{xs:2,sm:2, md:3, lg:3, xl:3}, justifyContent:'space-between'}}>
        <Box  className=' mx-0 align-content-start' textAlign={'start'}>
        <Typography textAlign={'start'} fontWeight={600}>Auto Trim</Typography>
            <Typography fontSize={'.95em'} sx={{color:textSecondary}} textAlign={'start'}>Click the 'auto trim' button to automatically trim all untrimmed sequences.</Typography>
             </Box>
              <Box mb={2} mt={1}>
                <ButtonTooltip
                enableConditions
                conditionTest={(!allTrimmed)}
                loadingTime={5000}
                buttonProps={{
                    startIcon:!hasSeqs?<Close/>: allTrimmed?<Check/>:<AutoAwesome/>,
                    loadingIndicator:'Trimming...'

                }}
                tooltipProps={{
                    title:'All trimming is already completed'
                }}
                onClick={handleClick}
                >
                    {message}
                </ButtonTooltip>
                     {/* <Button 
                  startIcon={allTrimmed?<Check/>:<AutoAwesome/>}
                        type='button'
                      
                        disabled={allTrimmed}
                       style={{fontFamily:'poppins', textTransform:'none',borderRadius:4, color:allTrimmed ?blue :'white', boxShadow:'none'}}
                        variant={'contained'}
                        onClick={() => postData("project_trim_sequences", {pid: projectData?.project?.id})}
                    >
                        {noneTrimmed ? 'Auto Trim All' : allTrimmed?'All Trimming Completed':'Auto Trim Untrimmed'}
                    </Button> */}
                </Box> 
                </Stack>
                <Divider sx={{fontFamily:'poppins'}}>OR</Divider>
                <Box sx={{px:{xs:2,sm:2, md:3, lg:3, xl:3}}}>

                
            <Stack style={{ flexWrap: 'wrap', display:'flex' }}>
            <Stack direction={'row'} sx={{justifyContent:'space-between'}}>
                
             <Typography textAlign={'start'} fontWeight={600} pt={1}>Manual Trim</Typography>
             <InfoDrawer title='Trimming'>
                    <TrimmingInfo/>
             </InfoDrawer>
             </Stack>
             <Typography fontSize={'.95em'} sx={{color:textSecondary}} textAlign={'start'} pb={1}>To begin manually trimming, select a sequence below.</Typography>
      
                <SequencePicker projectData={projectData}></SequencePicker>
                
            </Stack>
            </Box>
        
        </Box>
        </AccordionDetails>
    </Accordion>
      
    );
};

function TrimmingInfo(){
    return(
        <Fragment>
            <Stack gap={2}>
                <InfoHeader>
                    Trimming
                </InfoHeader>
                <InfoBody>
                    Description
                </InfoBody>
            </Stack>
        </Fragment>
    )
}

export default TrimTab
