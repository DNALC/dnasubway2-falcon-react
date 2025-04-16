import React, { createContext, useContext, useState, useMemo } from "react";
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
import { blue } from "./Colors";
import { ButtonTooltip } from "components/pages/ButtonTooltip";
import { ProjectDataContext } from "../Starter";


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
          },
          MuiAccordion:{
            styleOverrides:{
            root:{
                '&:first-of-type':{
                    borderTopLeftRadius:'6px',
                    borderTopRightRadius:'6px'
                },
              
            }
            }
          }
        }
    
})
function TrimIcon(props){
    return(
    <SvgIcon {...props} inheritViewBox>
        <TIcon/>
    </SvgIcon>
    );
    }
const TrimTab = () => {
    const {projectData}=useContext(ProjectDataContext);
   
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
      return projectData?.project?.sequences?.filter(
          (seq) => (seq.read_type === "F" || seq.read_type === "R") /*&& !seq.paired_id*/
      );
  }, [projectData?.project?.sequences]);
  const hasSeqs=projectSequences.length>0;
  const allTrimmed = projectSequences.every(
      (seq) => (seq.trim_start !== 0 || seq.trim_end !== 0)
  );

  const noneTrimmed = projectSequences.every(
      (seq) => (seq.trim_start === 0 && seq.trim_end === 0)
  );
 
  const handleClick=()=>{
   postData("project_trim_sequences", {pid: projectData?.project?.id})

  }

    const message=(!hasSeqs) ? 'No sequences': noneTrimmed ? 'Auto Trim All' : allTrimmed?'All Trims Complete':'Auto Trim Untrimmed'

    return (
       
<ThemeProvider theme={theme}>
    <Accordion
    elevation={0}
    disableGutters={true}
    sx={{padding:1,
        borderTopRightRadius:'8px',
        borderTopLeftRadius:'8px',
        borderBottom:`1px solid lightgray`
    }}
    >
        <AccordionSummary
        
        aria-controls="trim-panel-content"
        id='trim-panel-header'
        expandIcon={<ArrowForwardIos/>}
      
        >
        <Stack  direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
         
         <Typography sx={{marginBottom:0}} fontFamily={'poppins'} color="textPrimary" fontWeight={500} variant="h6"><TrimIcon sx={{mr:2}}></TrimIcon>Trim Sequences </Typography>
        
         {/* <ArrowForwardIos style={{transform: transform}}/> */}
     </Stack>
        </AccordionSummary>
        <AccordionDetails>
               <Box className=' mx-0 align-content-start' textAlign={'start'}>
        <Typography textAlign={'start'} fontWeight={600}>Auto Trim</Typography>
            <Typography fontSize={'.95em'} color='textSecondary' textAlign={'start'}>Click the "auto trim" button to automatically trim all untrimmed sequences</Typography>
    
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
                <Divider sx={{fontFamily:'poppins'}}>OR</Divider>
            <Stack style={{ flexWrap: 'wrap', display:'flex' }}>
             <Typography textAlign={'start'} fontWeight={600} pt={1}>Manual Trim</Typography>
             <Typography fontSize={'.95em'} color='textSecondary' textAlign={'start'} pb={1}>To begin manually trimming, select a sequence below.</Typography>
      
                <SequencePicker projectData={projectData}></SequencePicker>
                
            </Stack>
        
        </Box>
        </AccordionDetails>
    </Accordion>
       </ThemeProvider>
    );
};

export default TrimTab
