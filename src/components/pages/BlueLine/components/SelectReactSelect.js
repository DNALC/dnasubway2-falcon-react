import { Box, Button, FormHelperText, GlobalStyles, Stack } from "@mui/material";
import React, { useRef, useState, useEffect } from "react";
import Select from 'react-select';
import { blue, darkBlue } from "./Colors";
import { getData, postData } from "./FetchData.tsx";
import SelectLabel from "./SelectLabel";

export default function SelectReactSelect({projectData, type}){
  const [refData, setRefData] = useState(null);
  const [sampleData, setSampleData] = useState(null);
  const [typeOptions, setTypeOptions] = useState(null);
  const [nanoData, setNanoData] =useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState("");
  const [selectedSamples, setSelectedSamples] = useState([]);
  const [selectedRefs, setSelectedRefs] = useState([]);
  const [selectedNano, setSelectedNano] = useState([]);
  useEffect(() => {
    const fetchData = async (data) => {
      const refResult = await getData("reference_sets");
      setRefData(refResult);
      const sampleResult = await getData("sample_sets");
      setSampleData(sampleResult);
      const allTypes = [...new Set([...Object.keys(sampleResult), ...Object.keys(refResult)])];
      const typeOptionsArray = allTypes.map(item => ({ value: item, label: item }));
      setTypeOptions(typeOptionsArray);
      const nanoSampleResult= await getData("nanopore_sample_sets");
      setNanoData(nanoSampleResult)
      setLoading(false); 
    };
    fetchData();
  },[]);
  const onClick=async () => {
    let resp;
    if (selectedNano.length > 0) {
        resp = await postData("upload_nanopore_sample_set",  {pid: projectData?.project?.id, set_id: selectedNano});
    }
    if (selectedRefs.length > 0 || selectedSamples.length > 0) {
        resp = await postData("upload_reference_sets", {pid: projectData?.project?.id, reference_id: selectedRefs, sample_id: selectedSamples});
    }
    if (resp && !resp.error && resp.status !== "error") {
        alert("Reference and/or sample data added.");
    }
  }
const nanoClick=async () => {
  const resp = await postData("upload_nanopore_sample_set",  {pid: projectData?.project?.id, set_id: selectedNano});
  if (resp && !resp.error && resp.status !== "error") {
      alert("Reference and/or sample data added.");
  }
}
  const handleTypeChange = (selected) => {
    setSelectedType(selected.value);
  };
  const handleSampleChange = (selected) => {
    const samples = selected
      .filter(obj => obj.value.startsWith("sample-"))
      .map(obj => {
        const match = obj.value.match(/sample-(\d+)/);
        return match ? parseInt(match[1]) : null;
      })
      .filter(value => value !== null);
    const refs = selected
      .filter(obj => obj.value.startsWith("ref-"))
      .map(obj => {
        const match = obj.value.match(/ref-(\d+)/);
        return match ? parseInt(match[1]) : null;
      })
      .filter(value => value !== null);
      const nano = selected
      .filter(obj => obj.value.startsWith("nano-"))
      .map(obj => {
        const match = obj.value.match(/nano-(\d+)/);
        return match ? parseInt(match[1]) : null;
      })
      .filter(value => value !== null);
      setSelectedNano(nano)
    setSelectedSamples(samples);
    setSelectedRefs(refs);
  };
  if (loading) {
    return;
  }
  const sampleOptions = selectedType && selectedType in sampleData ? sampleData[selectedType].map(item => ({
    value: "sample-" + item.id,
    label: item.name
  })) : [];
  const refOptions = selectedType && selectedType in refData ? refData[selectedType].map(item => ({
    value: "ref-" + item.id,
    label: item.name
  })) : [];
  const nanoOptions= selectedType && selectedType in nanoData ? nanoData[selectedType].map(item => ({
    value: "nano-" + item.id,
    label: item.name
  })) : [];
  console.log(refData, nanoData, selectedType);
  const groupedOptions=[
    {
        label:'Sample Sets',
        options:sampleOptions,
    },
    {
        label:'Reference Data',
        options:refOptions,

    }
  ];
  const nanoGroupedOptions=[
    {
      label:'Nanopore Sample Sets',
        options:nanoOptions,
    },
    {
      label:'Reference Data',
      options:refOptions,

  }
  ]
  return(
      <div style={{paddingBottom: '20px'}}>
        <GlobalStyles styles={{fontFamily:'poppins'}}></GlobalStyles>
        <Stack gap={2} direction={{xs:'column', sm:'row'}}>
          <Stack gap={2} style={{width:'100%'}}>
            <div>
              <SelectLabel children='Select Project Type'></SelectLabel>
              
              <Select
             styles={{
              container:(base)=>({
                ...base,
                fontFamily:'poppins'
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
                isMulti={false}
                style={{fontFamily:'poppins'}}
                isSearchable={false}
                name='projectType'
                onChange={handleTypeChange}
                options={typeOptions}
              >

    </Select>  

    </div>  
    <div>
      <SelectLabel children={'Select Sample Sets & Reference Data'}></SelectLabel> 
    <Select
  
    styles={{
      container:(base)=>({
        ...base,
        fontFamily:'poppins'
      }),
      control:(base)=>({
        ...base,
        minHeight:'44px'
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
    blurInputOnSelect={false}
    isDisabled={!selectedType}
    isMulti={true}
    closeMenuOnSelect={false}
    isSearchable={false}
    name='referenceData' 
    onChange={handleSampleChange}
    options={type==='nanopore'?nanoGroupedOptions: groupedOptions}>

    </Select>
    </div>
    {false && <div>
      <SelectLabel>Select Example Sets</SelectLabel>
    <Select
      styles={{
        container:(base)=>({
          ...base,
          fontFamily:'poppins'
        }),
        control:(base)=>({
          ...base,
          minHeight:'44px'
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
      isMulti={true}
      closeMenuOnSelect={false}
      name='example-sets'
      options={nanoOptions}
    >

    </Select>
    </div>}
    </Stack>
    <Box alignItems={'end'} display={'flex'} justifyContent={'end'}>
    <Button
    disabled={selectedRefs.length==0 && selectedSamples.length==0 && selectedNano.length==0}
      size='small'
      variant='contained'
      sx={{backgroundColor:blue,fontFamily:'poppins',maxHeight:'40px', py:'0', textTransform:'none', textWrap:'nowrap', height:'fit-content', minHeight:'44px', px:4, ml:1}}
      onClick={onClick}
    >
        Add to Project
    </Button>
    </Box>
    </Stack>
    
    </div>
    )
}
