import { FormControl, Select, FormHelperText, Typography, ThemeProvider, createTheme, Box, Button } from "@mui/material";
import React, { useState, useContext, useMemo } from "react"
import { Card, Row, Col,  ButtonGroup, ToggleButton, ToggleButtonGroup,  useAccordionButton, AccordionContext, AccordionButton, AccordionCollapse, Accordion } from "react-bootstrap"
import SampleSetDropdown from './SampleSetDropdown.js';
import { ArrowDownward, ArrowForward, ArrowForwardIos, BorderColor, Expand, ExpandMore } from "@mui/icons-material";
import Flex from "components/common/Flex.js";
import SelectReactSelect from "./SelectReactSelect.js";
import { blue, textSecondary } from "./Colors.js";
import SelectLabel from "./SelectLabel.js";
import InfoAlert from "./InfoAlert.js";
import { selectSequencingType } from "features/api/apiSlice.ts";
import SelectSample from "../sanger/select/SelectSample.js";
import SampleOverlay from "../sanger/select/SelectSample.js";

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
function SelectSampleSet(){
    const [radioValue, setRadioValue] = useState('1');
    const [transform, setTransform] = useState('rotate(0deg)');
  
    const type=selectSequencingType()||''
    function CustomToggle({ children, eventKey, callback }) {
 
        const { activeEventKey } = useContext(AccordionContext);
        const isCurrentEventKey = activeEventKey === eventKey;
        const decoratedOnClick = useAccordionButton(eventKey,
            () => callback && callback(eventKey)
        )
         isCurrentEventKey ? setTransform('rotate(90deg)'):setTransform('rotate(0deg)')
        ;
   
        
     
        const text = { isCurrentEventKey } ? 'open' : 'close'
        return (
            <Card.Header
            
                style={{ backgroundColor: isCurrentEventKey ? 'bg-secondary-subtle' : '' }}
                className='my-0 mx-0 px-3 flex-fill align-items-center justify-content-start text-start'
                onClick={decoratedOnClick}
    
            >
                {children}
               
            </Card.Header>
        );

    }


    return (
        <ThemeProvider theme={theme}>
        <Card className='my-0 justify-content-start align-content-center text-start flex-fill' style={{boxShadow:'none'}}>
        
           <Card.Header className=' flex-fill pb-3'>
            <Flex direction='row' className='align-content-center flex-fill justify-content-between'>
            <Flex direction='column'>
            <div className='h5'>Select Sample Sets or Reference Data</div>
            
            <Typography style={{fontSize:'.95em', color:textSecondary}} >Select a project type to view sample sets and reference data </Typography>
                
            </Flex>
            </Flex>
            </Card.Header>
           
            <Card.Body className='pt-0 mt-0'>
            {/* <Box>
            <Button
            onClick={handleOpen}
            >
                Add Sample Sets
            </Button>
            </Box> */}
            <SampleOverlay/>
          
              <SelectReactSelect></SelectReactSelect>
            
            {type==='nanopore' &&
            <InfoAlert>Reference data will only be available in the Analyze step</InfoAlert>
}
           
            
            </Card.Body>
            
        </Card>
        </ThemeProvider>
    );
};
export default SelectSampleSet
