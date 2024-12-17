import { Circle, ModeEdit, Add, Troubleshoot } from "@mui/icons-material";
import { Avatar, Box, Container, createTheme, Paper, Stack, Step, StepContent, StepIcon, StepLabel, Stepper, ThemeProvider, Typography, useMediaQuery } from "@mui/material";
import React from "react";
import { Row } from "react-bootstrap";
import { blue } from "./Colors";

const CustomStepIcon = ({ icon, active }) => {

  // Define custom styles here
  const commonStyles = {
    borderRadius: 50,
    p: 0.75,
    backgroundColor: '#0039A6', // Use active state for background color
    color: 'white',
    width: '1.5em',
    height: '1.5em',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  };

  // Render the appropriate icon based on step index
  const icons = {
    1: <Add sx={commonStyles} />,
    2: <ModeEdit sx={commonStyles} />,
    3: <Troubleshoot sx={commonStyles} />
  };

  return <Box>{icons[icon]}</Box>;
};

const theme = createTheme({
    components:{
        MuiStepContent:{
            styleOverrides:{ 
                root:{borderLeft: '3px solid #0039A6', marginLeft:'15px'},
                last:{borderLeft:'none'}
               
                
            }},
        MuiStepConnector:{
            styleOverrides:{ 
                root:{borderLeft: '3px solid #0039A6', marginLeft:'15px'},
                horizontal:{marginLeft:0, marginTop:4},
                lineVertical:{borderLeftWidth:0},
                lineHorizontal:{borderColor:blue, borderWidth:3}
                
            }
                },
        MuiStepLabel:{
            styleOverrides:{
                vertical:{paddingTop:0, paddingBottom:0, flex:'flex-fill'}
               
            }
        },
        MuiStepIcon:{
            styleOverrides:{
                root:{
                    width:'34px',
                    height:'34px',
                    fill:'#0039A6'
                }
            }
        },
    }});
  
export default function IntroComponent(){  
    const matches=useMediaQuery(theme.breakpoints.down('md'));
    return(
        <ThemeProvider theme={theme}>
    <Box sx={{ WebkitTextFillColor:'#0039A6', alignContent:'center', bgcolor:'white', borderRadius:4}}>

      
        <Stack sx={{pr:!matches? 3:''}} >
            <Stepper orientation={matches?"horizontal":"vertical"} alternativeLabel={matches}>
                <Step active={!matches} icon={<Circle />}>
                  
                    <StepLabel StepIconComponent={(props) => <CustomStepIcon icon={1} {...props} />}><h5 className='text-white'>Select</h5></StepLabel>
       {!matches &&
        <StepContent>
           <p>Add DNA sequences to your project from several source options </p></StepContent>}
                </Step>
                <Step active={!matches}>
                    <StepLabel StepIconComponent={(props) => <CustomStepIcon icon={2} {...props} />}>
                <h5 className='text-white'>Edit</h5></StepLabel>
                {!matches &&
     <StepContent>
        <p>View sequences and sequence traces, trim sequences, pair forward and reverse reads, and generate consensus sequences
        </p></StepContent>}
                </Step>
                <Step active={!matches}>
                    <StepLabel StepIconComponent={(props) => <CustomStepIcon icon={3} {...props} />}>
                <h5 className='text-white'>Analyze</h5></StepLabel>
                {!matches &&
       <StepContent>
        <p>Analyze sequences with bioinformatics tools including MUSCLE, BLASTN, and PHYLIP
        </p></StepContent>}
                </Step>
            </Stepper>
        </Stack>
    </Box>
    </ThemeProvider>
)
}
