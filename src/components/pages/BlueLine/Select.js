import React, { createContext, useContext } from 'react';
import { Accordion, AccordionBody, AccordionHeader, AccordionItem, Button, Card, Col, Form, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';

import ImportFiles from './components/ImportFiles';
import SelectSampleSet from './components/SelectSampleSet';


import NanoSelect from './nanopore/NanoSelect';
import { Divider, Stack } from '@mui/material';
import ViewTransition from './components/ViewTransition';

import { ViewSeqsDataGrid } from './sanger/select/ViewSeqsDataGrid';
import { useGetNanoSamplesQuery, useGetRefsQuery, useGetSamplesQuery } from 'features/api/blueSlice.ts';
import { api, selectSequencingType } from 'features/api/apiSlice.ts';


const Select = () => {
  
  useGetRefsQuery();
  useGetSamplesQuery();
  useGetNanoSamplesQuery();
  const type=selectSequencingType()||"Type"

  function Return(){

  
  if  (type==='nanopore'){
    return(
    <NanoSelect></NanoSelect>
    );
  }
  else{
    return (
      <Stack gap={2} py={2}>

              
              <Card style={{boxShadow:'none' }}>

            
                <ImportFiles></ImportFiles>
                <Divider sx={{fontFamily:'poppins'}}>OR</Divider>

                <SelectSampleSet></SelectSampleSet>
                     </Card>
                    <ViewSeqsDataGrid></ViewSeqsDataGrid>
                    {/* <ViewTransition projectData={projectData}></ViewTransition> */}
            

        </Stack>
    );}}
   return(
    <Return></Return>
   )
};
export default Select
