//import { List } from "@mui/material";
import { Box, Stack, styled, Tab, Tabs, Typography } from "@mui/material";
//import { createContext } from "react";
import React, { Suspense, useState } from "react";
import { darkBlue } from "../BlueLine/components/Colors";
import PropTypes from 'prop-types';
//import { ProjectsMain } from "./projects-page/ProjectsMain";
//import { Class, ListAlt, TurnedInNot } from "@mui/icons-material";
import { Dashboard, TurnedIn, ViewList } from "@mui/icons-material";
import OverviewMain from "./OverviewLayout/OverviewMain";
import { TabsContext } from "./UserDashTabsContext";
//import { DataGridMainSeq } from "./GridUserSequences/DataGridMainSeq";
import SequencesMain from "./SequencesLayout/SequencesMain";
//import { Link } from "react-router-dom";
//import { NavLink } from "react-router-dom";
import DataGridMain from "./GridUserProjects/DataGridMain";
import { useGetProfileQuery, useGetUserProjectsQuery } from "features/api/apiSlice.ts";



const panelInfo=[
    {title: 'Overview',
     description:'View recently created projects and sequences.'
    },
    {title: 'Projects',
     description:'View or edit your DNA Subway projects.'
    },
    {title: 'Sequences',
     description:'View or edit your sequence collection.'
    },
]

const CustomTabs=styled((props)=>(
    <Tabs
    {...props}
    TabIndicatorProps={{ children: <span className="MuiTabs-indicatorSpan" /> }}
    />
))({
    maxWidth:'800px',
    minHeight:'44px',
   '& .MuiTabs-indicator':{
    zIndex:0,
    borderTopRightRadius:8,
    borderTopLeftRadius:8,
    backgroundColor:'white',
    height:'100%'
    
   }
})
const CustomTab=styled((props)=><Tab disableRipple {...props}/>)(({theme})=>({
   transition: "0.2s ease-out",
    textTransform:'none',
    fontWeight:600,
    paddingLeft:theme.spacing(2),
    paddingRight:theme.spacing(2),
    color:darkBlue,
    zIndex:1000,
    minHeight:48, 
    borderTopRightRadius:8,
    borderTopLeftRadius:8,
    '&.Mui-selected':{
      
        
    
    },
    '&:hover':{
        transform: "translateY(-4px)",
       
    },
    '&.Mui-focusVisible':{
       
        outline:`2px ${darkBlue} solid`,
        outlineOffset:'-3px'
    }
}))
/*function CustomPanelHeader(props){
    const {title, description, ...other}=props;
    return(
        <Stack>
            <Typography variant='h5' fontWeight={600}>{title}</Typography>
            <Typography variant="subtitle2">{description}</Typography>
        </Stack>
    )
}*/
function CustomTabPanel(props){
    const { children, value, index, ...other } = props;
    return(

         <div 
    role="tabpanel"
    hidden={value !==index}
    id={`tabpanel-${index}`}
    aria-labelledby={`tab-${index}`}
    {...other}
    >
        <Stack gap={2} sx={{p:3}}>
           <Stack sx={{px:1}}>
            <Typography variant='h5' fontWeight={600}>{panelInfo[index].title}</Typography>
            <Typography variant="subtitle2">{panelInfo[index].description}</Typography>
            </Stack>
        
            {children}
       
        
        </Stack>
    </div>
    )
   
}
function a11yProps(index) {
    return {
      id: `tab-${index}`,
      'aria-controls': `tabpanel-${index}`,
    };
  }
  

CustomTabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.number.isRequired,
    value: PropTypes.number.isRequired,
  };

export default function UserDashLayout(){
    const [value, setValue]=useState(1);
    const handleChange = (event, newValue) => {
        setValue(newValue);
      };
      const {data, refetch, isLoading}=useGetUserProjectsQuery();
      console.log(data)
      return(
        <Box sx={{display:'flex', flexDirection:'column', flex:'auto'}}>
            <Box
            sx={{
                padding:3

            }}
            >
                <Typography variant="h5" sx={{fontWeight:600}}>Dashboard</Typography>
            </Box>
           <TabsContext.Provider value={{value, setValue}}>
                <CustomTabs
                variant='fullWidth'
                value={value}
                onChange={handleChange}
                aria-label='dashboard view tabs'
                >
                    <CustomTab label="Overview" iconPosition='start'  icon={<Dashboard color="primary" fontSize="small"/>} {...a11yProps(0)}></CustomTab>
                    <CustomTab label="Projects"  iconPosition='start'  icon={<ViewList color="primary" fontSize="small"/>} {...a11yProps(1)}></CustomTab>
                    <CustomTab label="Sequences"  iconPosition='start'  icon={<TurnedIn color="primary" fontSize="small"/>} {...a11yProps(2)} ></CustomTab>
                </CustomTabs> 
                <Box
                sx={{backgroundColor:'white', flexGrow:1, minHeight:'200px'}}
                >
                <CustomTabPanel value={value} index={0} >
                    <OverviewMain handleChange={handleChange}/>
                </CustomTabPanel>
                <CustomTabPanel value={value} index={1}>

                    <div style={{display:'flex', flexDirection:'column', width:'100%',}}>
                    {value == 1 &&
                    <div>
                      <DataGridMain/>
                    </div>
                    }
                  
                    
                    </div>
                </CustomTabPanel>
                <CustomTabPanel value={value} index={2}>
                   {value == 2 && 
                   <SequencesMain/>
                   }
                  
                </CustomTabPanel>
                </Box>
            </TabsContext.Provider>
         </Box>
         
      )
    
}
