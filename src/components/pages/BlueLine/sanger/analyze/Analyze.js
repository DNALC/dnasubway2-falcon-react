import Section from "components/common/Section";
import React, { createContext, useContext, useState } from "react";
import { Accordion, Button, Row, Col, Card, useAccordionButton, AccordionContext, AccordionButton } from "react-bootstrap";
import MuscleUI from "./MuscleUI";
import { createTheme, Stack, SvgIcon, ThemeProvider, Typography } from "@mui/material";
import {ReactComponent as PhyIcon} from '../../components/Icons/icon_Phylip.svg';
import {ReactComponent as MusIcon} from '../../components/Icons/icon_Muscle.svg';
import PhylipUI from "./PhylipUI";
import BlastUI from "./BlastUI";
import AnalyzeIcon from "../../components/Icons/AnalyzeIcon";
import { blue, textSecondary } from "../../components/Colors";
import { InfoDrawer } from "components/pages/InfoDrawer";
import { PhylipInfo } from "./PhylipInfo";
import MuscleInfo from "./MuscleInfo";
import BlastInfo from "./BlastInfo";

const theme = createTheme({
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
  
    }
  })
function PhylipIcon(props){
return(
<SvgIcon {...props} inheritViewBox>
<PhyIcon/>
</SvgIcon>
);
}

function MuscleIcon(props){
return(
<SvgIcon {...props} inheritViewBox>
    <MusIcon/>
</SvgIcon>
);
}

function Analyze( {projectData}) {
const [transform, setTransform] = useState({});

  
function CustomToggle({ children, eventKey, callback }) {
 const { activeEventKey } = useContext(AccordionContext);
     const isCurrentEventKey = activeEventKey === eventKey;
    const decoratedOnClick = useAccordionButton(eventKey,
        () => callback && callback(eventKey)
    )
    
    ;isCurrentEventKey ? setTransform('rotate(90deg)'):setTransform('rotate(0deg)');
//    console.log(activeEventKey,eventKey, isCurrentEventKey)
    
    return (
        <Card.Header
            style={{ }}
           className='my-0 mx-0 flex-fill align-items-center justify-content-start text-start'
            onClick={decoratedOnClick}

        >
            {children}
        </Card.Header>
    ); 
}

    return (
        

<ThemeProvider theme={theme}>
                    <Stack gap={2} py={2}>

                    <Card className=' justify-content-start align-content-end text-start flex-fill' style={{boxShadow:'none'}}>



                    <Card.Header className=" text-start pb-0" >
                            <Stack mb={1}>
                            <Stack direction={'row'} sx={{justifyContent:'space-between'}}>

                            <Stack direction={'row'} alignItems={'center'} gap={2}> 
                                <AnalyzeIcon />  
                                <Typography variant="h6">BLASTn</Typography>
                            </Stack> 
                            <InfoDrawer title='BLAST'>
                                <BlastInfo/>
                            </InfoDrawer>
                            </Stack>
                            <Typography style={{fontSize:'.9em'}} sx={{color:textSecondary}}>
                            (Nucleotide Basic Local Alignment Search Tool)<br/>
                            Search a local copy of BLAST databases to check for published matches in GenBank.
                            </Typography>
                            </Stack>
                    </Card.Header>

                            <Card.Body className="pt-0 px-3" >
                                <BlastUI projectData={projectData}></BlastUI>

                            </Card.Body>
                       

                    </Card>
               

                    <Card className=' justify-content-start align-content-end text-start flex-fill' style={{boxShadow:'none'}}>

                        


                                <Card.Header className="text-start"> 
                                <Stack mb={1}>
                            <Stack direction={'row'} sx={{justifyContent:'space-between'}}>

                            <Stack direction={'row'} alignItems={'center'} gap={2} > 
                                <MuscleIcon />  

                                <Typography variant="h6">MUSCLE </Typography>

                            </Stack>
                            <InfoDrawer title='MUSCLE'>
                                <MuscleInfo/>
                            </InfoDrawer>
                            </Stack>
                             <Typography style={{fontSize:'.9em'}} sx={{color:textSecondary}}>
                            (Multiple Sequence Comparison by Log-Expectation)<br/>
                            Select multiple project sequences to align and reveal conserved regions and potential evolutionary relationships.
                            </Typography>
                            </Stack>  
                            
                            </Card.Header>
                            <Card.Body className="pt-0 px-3 pb-3">
                                <MuscleUI projectData={projectData}></MuscleUI>
                            </Card.Body>
                            {/* </CustomToggle> */}
                        
                        {/* <Accordion.Collapse eventKey="2" >

                            <Card.Body style={{display:'flex', flexDirection:'column', overflow:'scroll'}}>
                            
                               

                            </Card.Body>
                        </Accordion.Collapse> */}

                    </Card>
              
                    <Card className='justify-content-start align-content-end text-start flex-fill' style={{boxShadow:'none'}}>

                        


                        <Card.Header className="text-start pb-0">
                        <Stack mb={1}>
                            <Stack direction={'row'} sx={{justifyContent:'space-between'}}>

                           
                            <Stack direction={'row'} alignItems={'center'} gap={2} > 
                                <PhylipIcon />  
                                <Typography variant="h6">PHYLIP</Typography>
                            </Stack> 
                             <InfoDrawer title='PHYLIP'>
                                <PhylipInfo></PhylipInfo>
                            </InfoDrawer>
                             </Stack>
                            <Typography style={{fontSize:'.9em'}} sx={{color:textSecondary}}>
                            (PHYLogeny Inference Package)<br/>
                            Use Neighbor Joining (NJ) or Maximum Likelihood (ML) method to construct phylogenetic trees with MUSCLE data.
                            </Typography>
                           
                            </Stack>  
                              </Card.Header>
                              <Card.Body className="pt-0 px-3 pb-3">
                            <PhylipUI projectData={projectData}></PhylipUI>
                            </Card.Body>
                           
                       
                        

                    </Card>
                 
 </Stack>
     </ThemeProvider>
               

            
    );
}


export default Analyze