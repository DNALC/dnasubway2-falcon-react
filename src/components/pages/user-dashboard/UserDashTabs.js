
import {Tab, Tabs, Box,  Button, createTheme, Stack, styled, ThemeProvider, Typography } from "@mui/material";
import React, { useState } from "react";
import { darkBlue } from "../BlueLine/components/Colors";
import { Add } from "@mui/icons-material";
import PropTypes from 'prop-types';
import UserProjects from "./UserProjects";

//import { Link, useRoutes } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { DataGridMainSeq } from "./GridUserSequences/DataGridMainSeq";


const theme=createTheme({
    components:{
        MuiTypography:{
            styleOverrides:{
                root:{
                    fontFamily:'poppins'
                }
            }
        },
        MuiButton:{
            styleOverrides:{
                root:{
                    fontFamily:'poppins',
                    textTransform:'none',
                    boxShadow:'none'
                },
                contained:{
                    backgroundColor:darkBlue

                }
            }
        }
    }
})
const StyledTabs = styled((props) => (
    <Tabs
      {...props}
      TabIndicatorProps={{ children: <span className="MuiTabs-indicatorSpan" /> }}
    />
  ))({
    '& .MuiTabs-indicator': {
      display: 'flex',
      justifyContent: 'center',
      backgroundColor: 'transparent',
    },
    '& .MuiTabs-indicatorSpan': {
      maxWidth: 40,
      width: '100%',
      backgroundColor: darkBlue,
    },
  });

  const StyledTab = styled((props) => <Tab disableRipple {...props} />)(
    ({ theme }) => ({
      textTransform: 'none',
      fontWeight: theme.typography.fontWeightMedium,
      fontSize: theme.typography.pxToRem(18),
      marginRight: theme.spacing(1),
      color: 'grey',
      '&.Mui-selected': {
        color: darkBlue,
        fontWeight: theme.typography.fontWeightMedium
      },
      '&.Mui-focusVisible': {
        backgroundColor: 'rgba(100, 95, 228, 0.32)',
      },
    }),
  );

function ProjectsTabPanel({projects, navigate}){

    return(
        <>
       
        <ThemeProvider theme={theme}>
            <Stack direction={'row'} sx={{justifyContent:'space-between', pb:1}}>
                <Typography variant="h5">
                    Projects
                </Typography>
                <Button variant="contained"
                startIcon={<Add></Add>}
                onClick={() => navigate('/create/blue')}
                > 
                    New Project
                </Button>
                
            </Stack>
            <Box>
                <UserProjects projects={projects}/>
            </Box>
       </ThemeProvider>

        </>
    )
}
function CustomTabPanel(props) {
    const { children, value, index, ...other } = props;
  
    return (
      <div
        role="tabpanel"
        hidden={value !== index}
        id={`simple-tabpanel-${index}`}
        aria-labelledby={`simple-tab-${index}`}
        {...other}
      >
        {value === index && <Box >{children}</Box>}
      </div>
    );
  }
  
  CustomTabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.number.isRequired,
    value: PropTypes.number.isRequired,
  };
  
  function a11yProps(index) {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`,
    };
  }
  
function SequencesTabPanel(){
    return(
        <>
        <ThemeProvider theme={theme}>
            <Stack direction={'row'} sx={{justifyContent:'space-between'}}>
                <Typography variant="h5">
                    Sequences
                </Typography>
                <Button variant="contained"
                startIcon={<Add></Add>}
                > 
                    New Sequence
                </Button>
              
            </Stack> 
             <Box>
               <DataGridMainSeq/>
            </Box>
       </ThemeProvider>
        </>
    )
}
export default function UserDashTabs({projects}){
  const navigate = useNavigate(); 
    //const defaultSelectedId='projects-tab';
    const [value, setValue] = useState(0);

    const handleChange = (event, newValue) => {
      setValue(newValue);
    };
    
    return(
       
        <Box sx={{m:2, borderRadius:2,  backgroundColor:'white', height:'100%', display:'flex', flexDirection:'column',}}>
            <Box sx={{pt:1, pb:2, px:2, borderBottom: 1, borderColor: 'divider'}}>
                <StyledTabs
                value={value}
                onChange={handleChange}
                aria-label="Dashboard View"
                
                >
                <StyledTab label="Projects" {...a11yProps(0)}  />
                <StyledTab label="Sequences" {...a11yProps(1)} />
                
                </StyledTabs>
               </Box>
               <Box sx={{ p:2, pt:0, m:2, backgroundColor:'white'}}>
                <CustomTabPanel value={value} index={0}>
                    <ProjectsTabPanel projects={projects} navigate={navigate}/>
                </CustomTabPanel>
                <CustomTabPanel value={value} index={1}>
                    <SequencesTabPanel/>
                </CustomTabPanel>
                </Box>
            </Box>

       
    
)
}
