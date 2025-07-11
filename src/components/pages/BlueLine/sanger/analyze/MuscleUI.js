//import { CheckBox, Info, InfoOutlined,  } from "@mui/icons-material";
//import { Button,Dialog, DialogActions, DialogContent,  Checkbox, FormControl, InputLabel, ListItemText, MenuItem, OutlinedInput, useMediaQuery, useTheme, Typography, FormHelperText, Alert } from "@mui/material";
import { Stack, Box, Button } from "@mui/material";
import React, { useEffect, useState } from "react";
//import { FormCheck } from "react-bootstrap";

//import { MdCheckBox } from "react-icons/md";
//import TrimButton from "../../components/TrimButton.js";
//import { blue } from "../../components/Colors.js";
import { blue, darkBlue, medGrey, offWhite } from "../../components/Colors.js";
import MuscleViewer from "./MuscleViewer.js";
import SelectLabel from "../../components/SelectLabel.js";
import Select from 'react-select';
import InfoAlert from "../../components/InfoAlert.js";
import { postData } from "components/pages/FetchData.js";
import { ButtonTooltip } from "components/pages/ButtonTooltip.js";
import { Add, FormatListBulleted } from "@mui/icons-material";
import { AddRefOverlay } from "./AddRefOverlay.js";
import { api, selectProjectId, sequences, useGetProjectQuery } from "features/api/apiSlice.ts";
import { useRunMuscleMutation } from "features/api/blueSlice.ts";

/*const styles= ({theme})=>({
root:{
  [theme.breakpoints.down('sm')]:{
    maxWidth:'300px'
  }
}*/

//})
//id of sequence is the same as the source origin of the matching blast hit
// 19147

export default function MuscleUI(){
  /*const MenuProps = {
    PaperProps: {
      style: {
        maxHeight: 250,
        
      },
    },
  };*/   
   const [pollingInterval, setPollingInterval]=useState(0);
   const [minimumSeqs, setMinimumSeqs]=useState(false);
   const [loading, setLoading]=useState(false);
   const [selected, setSelected]=React.useState([]);
   const [open, setOpen]=useState(false);
  const seqs=sequences();
  const pid=selectProjectId();
  const { projectData, isError, isLoading, refetch }=useGetProjectQuery(undefined,{pollingInterval:pollingInterval, skipPollingIfUnfocused:true});
  
  const data=api.endpoints.getProject.useQueryState().data
  const analysis=data.analysis
  const muscle_data = analysis?.muscleData ?? undefined;
  const muscle_job = analysis?.muscleJob ?? undefined;
  const [runMuscle, {...other}]=useRunMuscleMutation();
  //const theme=useTheme();
  //const [open, setOpen] = useState(false);
  //const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  /*const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };*/

   const handleOpen=()=>setOpen(true);
   const handleClose=()=>setOpen(false);
   const handleChange = (muscleSelect) => {
    setSelected(muscleSelect.map(item=>item.value));
     
   };
   const handleClick=async ()=>{
    let resp
    try{
      resp=await runMuscle({"pid": pid, "file_ids": selected});
      setLoading(true);
      setPollingInterval(7000);
    }catch(err){
      console.error(err)
    }
   
    
   }
   const filteredSequences = seqs?.filter((seq) => !seq.consensus_id && seq.sequence);
   const allOptions=filteredSequences?filteredSequences.map((item)=>({value: item.file_id, label: item.display_name, source:item.source})):{};
   const blastHitOptions=allOptions?.filter((item)=>item.source==='hit');
  //  const muscleOptions=filteredSequences ? filteredSequences.filter((item)=>item.source!=='hit').map((item)=>({ value: item.file_id, label: item.display_name })) : {};
   const refOptions=allOptions?.filter((item)=>item.source==='reference');
   const sampleOptions=allOptions?.filter((item)=>item.source==='sample');
   const importOptions=allOptions?.filter((item)=>item.source==='import');
   const nanoporeOptions=allOptions?.filter((item)=>item.source==='nanopore');
   const consensusOptions=allOptions?.filter((item)=>item.source==='consensus');
   const uploadOptions=allOptions?.filter((item)=>item.source==='upload');
   const boldOptions=allOptions?.filter((item)=>item.source==='bold');
   const genbankOptions=allOptions?.filter((item)=>item.source==='genbank');
   const pasteOptions=allOptions?.filter((item)=>item.source==='paste');
    
   
   const groupedOptions=[{label:'Blast Hits', options:blastHitOptions}, {label: 'Imported', options:importOptions}, {label: 'Nanopore', options:nanoporeOptions}, {label: 'Consensus', options:consensusOptions},{label: 'Reference', options:refOptions}, {label: 'Sample', options:sampleOptions}, {label: 'Uploaded', options:uploadOptions}, {label: 'Paste', options: pasteOptions}, {label: 'Bold', options:boldOptions}, {label: 'GenBank', options:genbankOptions}]

   useEffect(()=>{
  if(muscle_job && !muscle_data){
    setLoading(true);
    setPollingInterval(7000);

  }else{
    setPollingInterval(0);
    setLoading(false)

  }
  const timeout = setTimeout(() => {
    setLoading(false)
  }, 10000);
  return () => clearTimeout(timeout);

 }, [muscle_job, muscle_data])
  
   
   useEffect(()=>{
    if (selected.length>=3){
      setMinimumSeqs(true)
    }else{
      setMinimumSeqs(false)
    }
  
   }, [selected, setMinimumSeqs])
 return (
  <Stack direction={'column'}>
    <Box pb={2}>
       <Button 
       startIcon={<FormatListBulleted/>}
       onClick={handleOpen}
       variant='outlined'
       sx={{
        '&.Mui-focusVisible, &:hover':{
                      backgroundColor:`${blue} !important`,
                      color:`${offWhite}`,
                    
                      
                      },
       }}
       >Add Reference Data</Button>
    </Box>
    <AddRefOverlay
   
    open={open}
    onClose={handleClose}
    ></AddRefOverlay>
   
    {/* <FormControl fullWidth > */}  
    <SelectLabel children={'Select at least 3 reads to align'}></SelectLabel>
    <Stack  gap={2} direction={{xs:'column', sm:'row'}} width={'100%'}>
     
        {/* <InputLabel id="demo-multiple-checkbox-label">Select Data</InputLabel> */}
        {/* <Select
        fullWidth
          labelId="demo-multiple-checkbox-label"
          id="demo-multiple-checkbox"
          multiple
          value={sequenceName}
          onChange={handleChange}
          input={<OutlinedInput label="Select Data" />}
          renderValue={(selected) => (<Stack direction={'row'} flexWrap={'nowrap'} overflow={'hidden'}  sx={{textOverflow: 'ellipsis', display: 'block'}} maxWidth={'42vw'} justifyItems={'left'}>
             { projectData?.project?.sequences?.filter((seq) => selected.includes(seq.file_id))?.map(item => item.display_name)?.join(', ') ?? ""}
             </Stack>
	         )}
            MenuProps={MenuProps}
        
        >
             {filteredSequences?.map((set)=>(
                    <MenuItem key={set.file_id
                        } value={set.file_id}>
                          
                    {set.display_name} 
                    </MenuItem>
                ))}
        </Select> */}
       
      <Select
       styles={{
        container:(base)=>({
          ...base,
          fontFamily:'poppins',
          width:'100%'
        }),
        control:(base)=>({
          ...base,
          minHeight:'44px',
          
        }),
        placeholder:(base)=>({
          ...base,
        
        }),
        valueContainer: (base) => ({
            ...base,
            width:'100%',
            overflow:'hidden',
            height: "100%",
      
        }),
        multiValue:(base)=>({
          ...base,
      
        }),
         groupHeading:(base)=>({
            ...base,
            color:darkBlue,
            background:medGrey,
            fontSize:'14px',
            marginTop:0,
            paddingTop:'6px',
            paddingBottom:'6px'
            
          }),
      }}
      theme={(theme)=>({
        ...theme, 
        colors:{
          ...theme.colors,
          primary:darkBlue
        }
        
      })}
     
      isMulti={true}
     isClearable={false}
      name='muscleSelect'
      options={groupedOptions}
      onChange={handleChange}
      closeMenuOnSelect={false}
      closeMenuOnScroll={false}
      blurInputOnSelect={false}
      hideSelectedOptions={false}
      >

      </Select>
      <Box alignContent={'end'} sx={{display:'flex', justifyContent:'end'}}>
        <ButtonTooltip
        enableConditions
        conditionTest={minimumSeqs}
        loading={loading}
        
        onClick={handleClick}
        buttonProps={{
          loadingIndicator:'Loading...',
          sx:{height:'44px'}
        }}
        tooltipProps={{title:'Select at least 3 sequences to MUSCLE'}}

        >
          MUSCLE
        </ButtonTooltip>
      
     
     
   
    </Box>
     </Stack> 
   
  
   
     {/* </FormControl> */}
     {muscle_job && muscle_data &&
    
    
     <Box my={1} sx={{containerType: 'inline-size', minWidth:0, }}>

      <MuscleViewer projectData={data}></MuscleViewer>

     </Box>
     }
     {/* <MuscleViewer projectData={projectData}></MuscleViewer> */}
  
</Stack>
    );

}

   
