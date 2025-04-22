import React from 'react';


import TrimTab from '../../components/TrimTab';
import PairTab from '../../components/PairTab';
import ConsensusTab from '../../components/ConsensusTab';

import { createTheme, Stack, ThemeProvider } from '@mui/material';
import { blue } from '../../components/Colors';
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
              border:'none !important',
              borderRadius:'6px',
              '&::before':{
                backgroundColor:'transparent'

              }
              
            
          }
          
          }
        }
      }
  }) 
const Edit = ({ projectData }) => {
    return (
           <Stack py={2} gap={1}>
       
          <ThemeProvider theme={theme}>
     
               <TrimTab projectData={projectData}></TrimTab>
          
                <PairTab projectData={projectData}></PairTab>
           
           
                <ConsensusTab projectData={projectData} />
           </ThemeProvider>
        </Stack >

    );
};

export default Edit
