import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import StepContent from '@mui/material/StepContent';

import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Select from '../Select';
import Edit from '../sanger/edit/Edit';

import Analyze from '../sanger/analyze/Analyze';
import { ButtonGroup, Row } from 'react-bootstrap';
import ColorlibConnector from './StepConnector';
import { Button, createTheme, FormControl, FormControlLabel, Radio, RadioGroup, StepButton, StepConnector, StepIcon, ThemeProvider } from '@mui/material';
import { Add, ArrowBack, ArrowBackIos, ArrowForward, ArrowForwardIos, KeyboardArrowLeft, KeyboardArrowRight, ModeEdit, Troubleshoot, WidthWide } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import ProjectHeader from './ProjectHeader';
import Drawer from './Drawer';
import NanoSelect from '../nanopore/NanoSelect';
import {NanoEdit } from '../nanopore/nano-edit/NanoEdit';
import { blue, darkBlue, offWhite } from './Colors';
import { ProjectDataContext, ProjectDataContextProvider } from '../Starter';
import { useGetNanoSamplesQuery, useGetRefsQuery, useGetSamplesQuery } from 'features/api/blueSlice.ts';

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
    
      },
    components:{
    MuiStepContent:{
styleOverrides:{ 
    root:{borderLeft: `3px solid ${blue}`, marginLeft:'17px'},
    last:{borderLeft:'none'}
    
   
    
}
    },
    MuiStepConnector:{
        styleOverrides:{ 
            root:{borderLeft: `3px solid ${blue}`, marginLeft:'17px'},
            lineVertical:{borderLeftWidth:0}
           
            
        }
            },
    MuiStepLabel:{
        styleOverrides:{
            vertical:{
                paddingTop:0, 
                paddingBottom:0, 
                flex:'flex-fill', 
                width:'100%', 
                boxSizing:'content-box'},
                
           
        }
    },
    MuiStepIcon:{
        styleOverrides:{
            root:{
                width:'24px',
                height:'24px',
                fill:blue,
                boxSizing:'content-box'
                
            }
        }
    },
    MuiStepButton:{
        styleOverrides:{
            root:{
           
              
            }
        }
    },
    MuiSvgIcon:{
        styleOverrides:{
            root:{
                boxSizing:'content-box'
            }
        }
    },
    MuiButton:{
        defaultProps:{
            disableFocusRipple:true,
            size:'medium',
            disableElevation:true,
        },
        styleOverrides:{
            root:{
                borderRadius:6,
                 '&:focus-within':{
                            outline:`1px solid black`,
                            backgroundColor:darkBlue,
                            color:offWhite,
                            textDecoration:'underline',
                            }
            },
            contained:{
                backgroundColor:blue,
                color:offWhite,
                
            }
        }
    }
}
})
const icons =[
    <Add htmlColor='white' sx={{borderRadius:50,p:.75, backgroundColor:'#0039A6', width:'24px', height:'24px'}}/>,
    <ModeEdit htmlColor='white' sx={{borderRadius:50,p:.75, backgroundColor:'#0039A6', outline:'none', width:'24px', height:'24px'}}/>,
    <Troubleshoot htmlColor='white' sx={{borderRadius:50,p:.75, backgroundColor:'#0039A6', outline:'none', width:'24px', height:'24px'}}/>
]
   
const newSteps={

}
const nanoSteps=[
   <NanoSelect/>,
   <NanoEdit/>,
   <Analyze/>

]
const sangerSteps=[
    <Select/>,
    <Edit/>,
    <Analyze/>
]
// function Type(){
//         const [value, setValue] = React.useState('nanopore');
    
//         const handleChange = (event) => {
//           setValue(event.target.value);
//         };
//         return(
            
//         <FormControl>
//             <RadioGroup
//             row
//             id='seqType'
//             aria-labelledby='sequencing-type-label'
//             name='sequencing-type-group'
//             value={value}
//             onChange={handleChange}
//             >
//             <FormControlLabel label='Sanger Sequencing' value='sanger' control={<Radio sx={{
//               color: 'white',
//               '&.Mui-checked': {
//                 color: 'white',
//               },}}/>}  ></FormControlLabel>
//             <FormControlLabel label='Nanopore Sequencing' value='nanopore' control={<Radio sx={{
//               color: 'white',
//               '&.Mui-checked': {
//                 color: 'white',
//               },}}/>}></FormControlLabel>    
//             </RadioGroup>
//         </FormControl>)
//     }
export default function VerticalLinearStepper() {
    const {projectData} =React.useContext(ProjectDataContext)
     useGetRefsQuery();
     useGetSamplesQuery();
     useGetNanoSamplesQuery();
    const type = projectData?.project?.sequencing_type || "Type";
    if (type==='nanopore'){
        const description = nanoSteps
    }else if (type==='sanger'){
        const description=sangerSteps
    }
    
    

 const steps = projectData?.project?.sequencing_type === "sanger" ? 
[
    {
        label: 'Select',
        description: <Select projectData={projectData} />,
        icon:icons[0]
    },
    {
        label: 'Edit',
        description: <Edit projectData={projectData} />,
        icon:icons[1]
    },
    {
        label: 'Analyze',
        description: <Analyze projectData={projectData} />,
        icon:icons[2]
    },
] :
[
    {
        label: 'Select',
        description: <NanoSelect projectData={projectData} />,
        icon:icons[0]
    },
    {
        label: 'Edit',
        description: <NanoEdit projectData={projectData} />,
        icon:icons[1]
    },
    {
        label: 'Analyze',
        description: <Analyze projectData={projectData} />,
        icon:icons[2]
    },
];
    const [activeStep, setActiveStep] = React.useState(0);

    const handleNext = () => {
        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        handleScroll();
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
        handleScroll();
    };

    const handleReset = () => {
        setActiveStep(0);
    };
    const handleStep = (step) => () => {
        setActiveStep(step);
      };
    const handleScroll = () =>{
        window.scrollTo({top:0, behavior:"instant" })
    }
 
    return (
        <Row style={{maxWidth:'1300px', width: '95dvw', textAlign:'center',}}>
          
            {/* <ProjectHeader projectData={projectData} /> */}
            <ThemeProvider theme={theme}>
            <Stepper nonLinear role='tablist' activeStep={activeStep} orientation="vertical" className='px-0 my-1'>
                {steps.map((step, index) => (
                    <Step key={step.label}>

                       
                        <StepButton aria-controls={step.label} aria-expanded={activeStep==index} onClick={handleStep(index)} 
                        sx={{'&::before':{
                            boxSizing:'content-box'
                            }, 
                            '&::after':{
                                boxSizing:'content-box'
                                },
                            '&.Mui-focusVisible':{
                                outline:`2px solid ${blue}`
                            }
                                
                                }} className='py-0 my-0 mb-0 flex-fill' icon={step.icon}>
                            <div className='py-1 bg-1100 text-200 flex-fill' style={{width:'100%', borderRadius:2}}>
                                <div className='my-1 bg-100' style={{height:'1px'}}>

                                </div>
                                 <div className='h3 mx-3 my-1 text-white'>{step.label}</div>
                                </div>
                        </StepButton>
                        
                        <StepContent id={step.label} className=''style={{paddingRight:0}} TransitionProps={{ unmountOnExit:false }}>
                            <div>{step.description}</div>
                            <Row className='mx-0 px-0 my-0 justify-content-end text-end'>

                                <ButtonGroup className='mx-0 px-0 justify-content-end' style={{ gap: 4 }}>
                                    <Button
                                        size='small'
                                        variant='outlined'
                                        disabled={index === 0}
                                        onClick={handleBack}
                                        className="py-2 mt-1 px-4  "
                                        startIcon={<KeyboardArrowLeft/>}
                                    >
                                        Back
                                    </Button>
                                    <Button
                                        size='small'
                                        variant="contained"
                                        onClick={handleNext}
                                        className="py-2 mt-1 px-4 mx-3"
                                        endIcon={<KeyboardArrowRight/>}
                                    >
                                        {index === steps.length - 1 ? 'Finish' : 'Continue'}
                                    </Button>

                                </ButtonGroup>

                            </Row>
                        </StepContent>
                    </Step>
                ))}
            </Stepper></ThemeProvider>
            {activeStep === steps.length && (
                <Paper elevation={0} sx={{ p: 3 }}>
                    <Typography>You have completed your project!</Typography>
                    <Button component={Link} to='/dashboard' sx={{ mt: 1, mr: 1 }}>
                        Return to Dashboard
                    </Button>
                    <Button component={Link} to='/create/blue' sx={{ mt: 1, mr: 1 }}>
                        Start a new project
                    </Button>

                </Paper>
            )}
          
        </Row>
    );
}
