import React, { createContext, useContext } from 'react';
import { Accordion, AccordionBody, AccordionHeader, AccordionItem, Button, Card, Col, Form, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';

import ImportFiles from './components/ImportFiles';
import SelectSampleSet from './components/SelectSampleSet';


import NanoSelect from './nanopore/NanoSelect';
import { Stack } from '@mui/material';
import ViewTransition from './components/ViewTransition';
import { ProjectDataContext } from './Starter';
import { ViewSeqsDataGrid } from './sanger/select/ViewSeqsDataGrid';
import { useGetNanoSamplesQuery, useGetRefsQuery, useGetSamplesQuery } from 'features/api/blueSlice.ts';


const Select = () => {
  const {projectData}=useContext(ProjectDataContext)
  useGetRefsQuery();
  useGetSamplesQuery();
  useGetNanoSamplesQuery();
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
                    <ViewSeqsDataGrid></ViewSeqsDataGrid>
                    {/* <ViewTransition projectData={projectData}></ViewTransition> */}
            

        </Stack>
    );}}
   return(
    <Return></Return>
   )
};
export default Select
