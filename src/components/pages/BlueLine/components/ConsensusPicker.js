import Flex from "components/common/Flex";
import React from "react";



import Select from 'react-select';
import { blue } from "./Colors";
import { useState } from 'react';
import { Card, Form, Row, Col, Pagination, Button, ListGroup } from "react-bootstrap";

import { Box, Container, FormControl, InputLabel, MenuItem, Stack, Typography } from "@mui/material";

import ConsensusComposite from "./ConsensusComposite";
import SelectLabel from "./SelectLabel";
import InfoAlert from "./InfoAlert";
import { ConsensusTour } from "./ConsensusTour";
import { useAppSelector } from "app/hooks.ts";
import { selectSequenceById, sequences } from "features/api/apiSlice.ts";
function ConsensusSelector({ projectData }){
    const [value, setValue]=useState('');
    const [unsavedTrim, setUnsavedTrim]=useState(false);
    const seqs=sequences();
  
    const handleChange=(selected)=>{
        setValue(selected.value)
    }
    
    const noOptionsMessage=()=>{
      return(
        <Typography color='textPrimary' variant="body2">
          *Create pairs to view consensus*
        </Typography>
      )
    }
    function SelectOutput(){
        if (value!==''){          
            const selectedSeq = seqs?.find((seq) => seq.file_id === value);
            const selected=useAppSelector((state)=>selectSequenceById(state, value))

      
            return(
            <Box>
              <Stack direction={'row'} justifyContent={'space-between'}>
              
                <InfoAlert>To trim the consensus, click on the base in the consensus row of the display that you would like to trim up to</InfoAlert>
              <Box alignContent={'center'}>
                 <ConsensusTour/>
              </Box>
             
              </Stack>
             <ConsensusComposite projectData={projectData} selectedSeq={selectedSeq} setUnsavedTrim={setUnsavedTrim}></ConsensusComposite>
            </Box>
        )
        }
    }
    const consensusSequences = seqs?.filter((seq) => seq.read_type === "C");
    const consensusOptions=consensusSequences?.map((item)=>({ value: item.file_id, label: item.display_name }))
    return(
       <Box width={'100%'} justifyContent={'start'}>
            {/* <FormControl fullWidth>
            <InputLabel id='select-pair-label'>Select Pair</InputLabel>
    <Select labelId='select-pair-label' id='select-pair' fullWidth value={value} label='Select Pair' onChange={e => setValue(e.target.value)}>

{consensusSequences?.map((seq) => (
    <MenuItem key={seq.file_id} value={seq.file_id}>{seq.display_name}</MenuItem>
))}
    </Select>
    </FormControl> */}
    <SelectLabel children='Select a pair to view consensus'></SelectLabel>
    <Select
         styles={{
            container:(base)=>({
              ...base,
              fontFamily:'poppins',
              paddingBottom:'10px'
              

            }),
            control:(base)=>({
              ...base,
              height:'44px'
            }),
            placeholder:(base)=>({
              ...base,
            
            })
          }}
          theme={(theme)=>({
            ...theme, 
            colors:{
              ...theme.colors,
              primary:blue
            }
            
          })}
          name='consensus'
          options={consensusOptions}
          onChange={handleChange}
          noOptionsMessage={noOptionsMessage}
          menuShouldScrollIntoView={true}
          
        
          

    >

    </Select>
    <SelectOutput>
    </SelectOutput>
    </Box>
    );
}
export default function ConsensusPicker({ projectData }) {
    //const [selectedSeq, setSelectedSeq] = useState(null);
    return (
                
  <Flex className="mx-0 px-0 justify-content-start align-items-start" direction='column' style={{textAlign:'start'}}>
  <ConsensusSelector projectData={projectData} />
        

        </Flex >

    );
}
