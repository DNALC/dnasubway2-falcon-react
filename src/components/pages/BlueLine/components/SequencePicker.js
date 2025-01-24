import Flex from "components/common/Flex";
import React, { createContext, Fragment, useContext, useEffect, useRef } from "react";



import Select from 'react-select';

import { useState } from 'react';
import { Card, Form, Row, Col, Pagination } from "react-bootstrap";
import { Chip, FormControl, Grid, Input,  InputLabel, MenuItem, Typography, Divider, IconButton, Stack, Box, Button } from "@mui/material";
import { set } from "react-hook-form";
import { ArrowDownward, ArrowUpward, Upcoming } from "@mui/icons-material";
import { blue } from "./Colors.js";
import TrimComposite from "./TrimComposite.js";
import SelectLabel from "./SelectLabel.js";
import InfoAlert from "./InfoAlert.js";



export default function TrimVisual({projectData}){

 const [selectedSeq, setSelectedSeq] = useState("");

 const selectedData = projectData?.project?.sequences?.find((itm) => itm.file_id === selectedSeq);
  
 const [hovered, setHovered] = useState(false);
        const [key, setKey] =useState();
        const [color, setColor]=useState(null)
        const [indexClick, setIndexClick]=useState([0]);
        const [indexClick2, setIndexClick2]=useState([10000]);
    const handleMouseEnter= e => {
       e.target.style.textDecoration = "line-through";
        
        
      }
      const handleChange=(trimSelected)=>{
        setSelectedSeq(trimSelected.value);
      }
      


function SequencePicker({projectData}) {
   




const scrollRef=useRef();


// selectedData?.sequence?.forEach((element) => <span>{element}</span>)
    return (

<Stack direction={'column'} px={0}>
  {selectedSeq && 
<InfoAlert>To manually trim, click on the base that you would like to trim up to</InfoAlert>
  }
  {/* not sure how to phrase that */}
               <TrimComposite projectData={projectData} selectedData={selectedData}></TrimComposite> 
               </Stack>


    );
    
}
const filteredSequences=projectData?.project?.sequences?.filter((seq) => seq.read_type === "F" || seq.read_type === "R");
const trimOptions=filteredSequences.map((item) => ({ value: item.file_id, label: item.display_name, source: item.source}));
const refOptions=trimOptions?.filter((item)=>item.source==='reference');
const sampleOptions=trimOptions?.filter((item)=>item.source==='sample');
const importOptions=trimOptions?.filter((item)=>item.source==='import');
const groupedOptions=[{label: 'Imported', options:importOptions},{label: 'Reference', options:refOptions}, {label: 'Sample', options:sampleOptions} ]


function TrimPicker({projectData}){
    return(
        <Stack textAlign={'start'}>
        <SelectLabel children='Select a sequence to trim'></SelectLabel>
        <Select
              styles={{
                container:(base)=>({
                  ...base,
                  fontFamily:'poppins',
                  width:'100%'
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
              options={groupedOptions}
            
              name='trim'
              onChange={handleChange}
              value={trimOptions.find((opt) => opt.value === selectedSeq)}
        >

        </Select>
        
{/* <FormControl fullWidth>
        <InputLabel>Select a Sequence</InputLabel>
       <Select
       fullWidth
       label='Select a Sequence'
       value={selectedSeq}
       onChange={handleSelect}
      
       >
      
   {(projectData?.project?.sequences?.filter((seq) => seq.read_type === "F" || seq.read_type === "R")?.map((sequence, i) => 
((<MenuItem value={sequence.file_id} key={sequence.file_id}>{sequence.display_name}</MenuItem>))
))}
       </Select>
       </FormControl> */}
       
       </Stack>
    );
}
     return(
  <>
  <TrimPicker projectData={projectData}></TrimPicker>
  <SequencePicker projectData={projectData}></SequencePicker>

  
  </>

);
}
