import React from 'react';

import SectionHeader from './components/SectionHeader';
import TrimTab from './components/TrimTab';
import PairTab from './components/PairTab';
import ConsensusTab from './components/ConsensusTab';
import Flex from 'components/common/Flex';
import ABIViewer from './components/ABIViewer.tsx'
import SampleSetDropdown from './components/SampleSetDropdown';
import { createTheme, Stack, ThemeProvider } from '@mui/material';
import { blue } from './components/Colors';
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
const Edit = ({ projectData }) => {
    return (
           <Stack py={2}>
       
          <ThemeProvider theme={theme}>
     
               <TrimTab projectData={projectData}></TrimTab>
          
                <PairTab projectData={projectData}></PairTab>
           
           
                <ConsensusTab projectData={projectData} />
           </ThemeProvider>
        </Stack >

    );
};

export default Edit
