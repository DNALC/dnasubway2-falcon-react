import React, { createContext } from 'react';
import { Accordion, AccordionBody, AccordionHeader, AccordionItem, Button, Card, Col, Form, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import paths from 'routes/paths';
import FalconDropzone from 'components/common/FalconDropzone';
import View from './View';
import PageHeader from 'components/common/PageHeader';
import SectionHeader from './components/SectionHeader';
import ImportFiles from './components/ImportFiles';
import SelectSampleSet from './components/SelectSampleSet';
import UploadFiles from './components/UploadFiles';
import PasteFiles from './components/PasteFiles';
import Flex from 'components/common/Flex';
import SequenceList from './SequenceList';
import { SelectedContext } from './SelectedContext';
import NanoSelect from './NanoSelect';
import { Stack } from '@mui/material';
import ViewTransition from './components/ViewTransition';

const Select = ({projectData}) => {
  
  const type = projectData?.project?.sequencing_type || "Type";
  function Return(){

  
  if  (type==='nanopore'){
    return(
<NanoSelect></NanoSelect>
    );
  }
  else{
    return (
      <Stack gap={2} py={2}>

              
              
                <ImportFiles projectData={projectData}></ImportFiles>
                <SelectSampleSet projectData={projectData} type={type}></SelectSampleSet>
                <ViewTransition projectData={projectData}></ViewTransition>
         


        </Stack>
    );}}
   return(
    <Return></Return>
   )
};
export default Select
