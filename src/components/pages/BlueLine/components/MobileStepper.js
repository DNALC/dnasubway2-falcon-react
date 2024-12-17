import * as React from 'react';
import { useTheme } from '@mui/material/styles';
import MobileStepper from '@mui/material/MobileStepper';

import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';
import Select from '../Select';
import Edit from '../Edit';
import Flex from 'components/common/Flex';
import Analyze from '../Analyze';
import { Button, Card, Col, ProgressBar, Row } from 'react-bootstrap';
import SectionHeader from './SectionHeader';
import IntroPage from './IntroPage';

export default function ProgressMobileStepper() {
  const theme = useTheme();
  const steps=[
  <IntroPage></IntroPage>,<Select></Select>, <Edit></Edit>, <Analyze></Analyze>]
  const headers=[
    <SectionHeader title='Welcome to the Blue Line:'><h6 className='pt-2'>Determine Sequence Relationships</h6></SectionHeader>, <SectionHeader title='Select'></SectionHeader>, <SectionHeader title='Edit'></SectionHeader>, <SectionHeader title='Analyze'></SectionHeader>
  ]


  const [activeStep, setActiveStep] = React.useState(0);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    handleScroll();
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
    handleScroll()
  };
const handleScroll = () =>{
    window.scrollTo({top:0, behavior:"instant" })
}
  return (
    
    <Col style={{height:'60vh'}} className='flex-fill justify-content-center'>
     
    
     <Row className='mb-4 pb-4'>
     
        {headers[activeStep]}
        {steps[activeStep]}
        </Row>
        <Row>
          
        <MobileStepper
        className='align-self-flex-end mt-3 py-3 px-5'
        variant="progress"
        steps={4}
        
        activeStep={activeStep}
        sx={{ }}
        nextButton={
            <Button className='text-center'size="lg" onClick={handleNext} disabled={activeStep === 3} variant='primary'>
              {activeStep === steps.length - 1 ? 'Exit' : 'Next'}
            {theme.direction === 'rtl' ? (
                <KeyboardArrowLeft />
            ) : (
                <KeyboardArrowRight />
            )}
            </Button>
        }
        backButton={
            <Button size="lg" onClick={handleBack} disabled={activeStep === 0} variant='secondary'>
            {theme.direction === 'rtl' ? (
                <KeyboardArrowRight />
            ) : (
                <KeyboardArrowLeft />
            )}
            Back
            </Button>
        }
        />
        </Row>
    
    </Col>
  );
}