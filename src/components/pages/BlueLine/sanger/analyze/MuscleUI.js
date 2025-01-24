import { CheckBox, Info, InfoOutlined,  } from "@mui/icons-material";
import { Button,Dialog, DialogActions, DialogContent,  Checkbox, FormControl, InputLabel, ListItemText, MenuItem, OutlinedInput,  Stack, useMediaQuery, useTheme, Box, Typography, FormHelperText, Alert } from "@mui/material";
import React, { useEffect, useState } from "react";
import { FormCheck } from "react-bootstrap";

import { MdCheckBox } from "react-icons/md";
import TrimButton from "../../components/TrimButton.js";
import { blue } from "../../components/Colors.js";
import MuscleViewer from "./MuscleViewer.js";
import SelectLabel from "../../components/SelectLabel.js";
import Select from 'react-select';
import InfoAlert from "../../components/InfoAlert.js";
import { postData } from "components/pages/FetchData.js";

const styles= ({theme})=>({
root:{
  [theme.breakpoints.down('sm')]:{
    maxWidth:'300px'
  }
}

})
export default function MuscleUI({projectData}){
  const MenuProps = {
    PaperProps: {
      style: {
        maxHeight: 250,
        
      },
    },
  };
  const muscle_data = projectData?.project?.muscle_data ?? undefined;
  const muscle_job = projectData?.project?.muscle_job ?? undefined;
  const theme=useTheme();
  const [open, setOpen] = useState(false);
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
   
  const [minimumSeqs, setMinimumSeqs]=useState(false)

   const [selected, setSelected]=React.useState([]);
   const handleChange = (muscleSelect) => {
    setSelected(muscleSelect.map(item=>item.value));
     
   };
   const filteredSequences = projectData?.project?.sequences?.filter((seq) => !seq.consensus_id && seq.sequence);
   const blastHitOptions=filteredSequences ? filteredSequences.filter((item)=>item.source==='hit').map((item)=>({value: item.file_id, label: item.display_name})):{}
   const muscleOptions=filteredSequences ? filteredSequences.filter((item)=>item.source!=='hit').map((item)=>({ value: item.file_id, label: item.display_name })) : {};
   const groupedOptions=[{label:'Blast Hits', options:blastHitOptions}, {label: 'Project Sequences', options:muscleOptions}]
 
   useEffect(()=>{
    if (selected.length>=3){
      setMinimumSeqs(true)
    }else{
      setMinimumSeqs(false)
    }
  
   }, [selected, setMinimumSeqs])
 return (
  <Stack direction={'column'}>
    {/* <FormControl fullWidth > */}  
    <SelectLabel children={'Select at least 3 reads to align'}></SelectLabel>
    <Stack direction={'row'}>
     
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
            maxWidth:'50dvw',
            overflow:'hidden',
            height: "100%",
      
        }),
        multiValue:(base)=>({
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
     isClearable={false}
      name='muscleSelect'
      options={groupedOptions}
      onChange={handleChange}
      closeMenuOnSelect={false}
      closeMenuOnScroll={false}
      >

      </Select>
      <Box alignContent={'end'}>
     {(!muscle_job || muscle_data) && <Button
     disabled={!minimumSeqs}
     variant='contained'

     onClick={() => postData("muscle_sequence", {"pid": projectData.project.id, "file_ids": selected})}
     sx={{ mx:1, minWidth:'85px', boxShadow:'none',height:'44px'}} >
      MUSCLE
     </Button>
     }
     {muscle_job && !muscle_data && 
     <Button 
       disabled
       variant="contained"
       sx={{mx:1, minWidth:'85px',height:'44px'}}
       size="small"
     >
       Running...
     </Button>
     }
    </Box>
     </Stack> 
    <InfoAlert>
      At least 3 reads must be selected to create a MUSCLE alignment
    </InfoAlert>
  
   
     {/* </FormControl> */}
     {muscle_job && muscle_data &&
    
    
     <Box my={1} sx={{containerType: 'inline-size', minWidth:0, }}>

<MuscleViewer projectData={projectData}></MuscleViewer>

     </Box>
     }
     {/* <MuscleViewer projectData={projectData}></MuscleViewer> */}
  
</Stack>
    );

}

   
