import React, { createContext, useContext, useEffect } from 'react';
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
import { useAppDispatch } from 'app/hooks.ts';

function usePrefetch({endpoint, arg, options}){
  const dispatch = useAppDispatch()
  useEffect(() => {
    dispatch(api.util.prefetch(endpoint, arg, options))
  }, [])
}
function SangerSelect(){
return(
   <Stack gap={2} py={2}>

              
              <Card style={{boxShadow:'none' }}>

            
                <ImportFiles></ImportFiles>
                {/* <Divider sx={{fontFamily:'poppins'}}>OR</Divider>

                <SelectSampleSet></SelectSampleSet> */}
                     </Card>
                    <ViewSeqsDataGrid></ViewSeqsDataGrid>
                    {/* <ViewTransition projectData={projectData}></ViewTransition> */}
            

        </Stack>
)
}
const selectDisplay={
  nanopore:<NanoSelect/>,
  sanger:<SangerSelect/>

}

function Select(){
  
  const refs=useGetRefsQuery().data||[];
  const samples=useGetSamplesQuery().data||[];
  const nanoSamples=useGetNanoSamplesQuery().data||[];
  const type=api.endpoints.getProject.useQueryState().data.projectInfo.sequencingType
  
  return(
  selectDisplay[type]
  
)
};
export default Select
