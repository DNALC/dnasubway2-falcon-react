import React, { useContext, useEffect, useState } from "react";


import Select from 'react-select';

import {Box, Button, ButtonBase, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, FormControl, InputLabel, MenuItem, Stack, useTheme, Typography, useMediaQuery, FormHelperText, Divider, createTheme, ThemeProvider } from "@mui/material";
import { blue } from "../../components/Colors.js";
import { Close, InfoOutlined } from "@mui/icons-material";
import BlastData from "./BlastData";
import SelectLabel from "../../components/SelectLabel.js";
import InfoAlert from "../../components/InfoAlert.js";
import { postData } from "components/pages/FetchData.js";
import { ProjectDataContext } from "../../Starter.js";

export default function BlastUI() {
    const {projectData}=useContext(ProjectDataContext)
    const [selected, setSelected] = useState([]); 
    const theme=useTheme();
   

    const [open, setOpen] = useState(false);
    const [currentId, setCurrentId] = useState()
    const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
    const handleClickOpen = (fileId) => {
      setCurrentId(fileId);
      setOpen(true);
    };
    const handleClose = () => {
      setOpen(false);
    };
  const handleChange = (blastSelect) => {

    setSelected(blastSelect.map(item=>item.value));

  };
    const MenuProps = {
     slotProps:{
      paper:{
        sx:{maxHeight: 250,}
      },
      root:{
        slotProps:{
          root:{
           
          }
        }
        
      }
     },
    

      };
      const [opts, setOpts]= useState([])
      const filteredSequences = projectData?.project?.sequences?.filter((seq) => !seq.consensus_id && seq.sequence);
  
     
   
      const blastOptions=filteredSequences ? filteredSequences.map((item)=>({ value: item.file_id, label: item.display_name, source: item.source })) : {};
      const refOptions=blastOptions?.filter((item)=>item.source==='reference');
      const sampleOptions=blastOptions?.filter((item)=>item.source==='sample');
      const importOptions=blastOptions?.filter((item)=>item.source==='import');
      const nanoporeOptions=blastOptions?.filter((item)=>item.source==='nanopore');
      const consensusOptions=blastOptions?.filter((item)=>item.source==='consensus');
      const uploadOptions=blastOptions?.filter((item)=>item.source==='upload');
      const boldOptions=blastOptions?.filter((item)=>item.source==='bold');
      const genbankOptions=blastOptions?.filter((item)=>item.source==='genbank');
      const groupedOptions=[{label: 'Imported', options:importOptions},{label: 'Reference', options:refOptions}, {label: 'Sample', options:sampleOptions}, {label: 'Nanopore', options:nanoporeOptions}, {label: 'Consensus', options:consensusOptions}, {label: 'Uploaded', options:uploadOptions}, {label: 'Bold', options:boldOptions} ]
     
   
      const selectedId = selected?.length === 1 ? selected[0] : undefined;
      const allSelectedRun = selected && selected?.length > 0
        ? selected.every(id => {
          const selection = projectData?.project?.sequences.find(itm => itm.file_id === id);
          return selection?.blast_job ?? false;
        })
        : false;
      const allSelectedDone = selected && selected?.length > 0
        ? selected.every(id => {
          const selection = projectData?.project?.sequences.find(itm => itm.file_id === id);
          return selection?.blast_results ?? false;
        })
        : false;
      const currentSequence=projectData?.project?.sequences?.find((item)=>item.file_id===selectedId)
    return (
        <Stack direction={'column'} width={'100%'}>
   
            {/* <FormControl fullWidth>  */}
            <SelectLabel children={'Select reads to BLAST'}></SelectLabel>
              <Stack direction={'row'} width={'100%'}>
                {/* <InputLabel id='select-sequence-blast-label'>
                Select Data
                </InputLabel> */}
                {/* <Select
                
                fullWidth
                labelId='select-sequence-blast-label'
                id='select-sequence-blast'
                value={selected}
                multiple
                onChange={handleChange}
                label='Select Data'
                renderValue={(selected) => (<Stack direction={'row'} flexWrap={'nowrap'} overflow={'hidden'} sx={{textOverflow: 'ellipsis', display: 'block'}} maxWidth={'42vw'} justifyItems={'left'}>
                   { projectData?.project?.sequences?.filter((seq) => selected.includes(seq.file_id))?.map(item => item.display_name)?.join(', ') ?? ""}
                 </Stack>
	        )}
                MenuProps={MenuProps}>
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
                minHeight:'44px'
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
            }}
            theme={(theme)=>({
              ...theme, 
              colors:{
                ...theme.colors,
                primary:blue
              }
              
            })}
               closeMenuOnSelect={false}
                isMulti={true}
           
                name='blastSelect'
                isClearable={false}
                onChange={handleChange}
                options={groupedOptions}
                >

         </Select>
         <Box alignContent={'end'}>
                {(!currentSequence?.blast_job || selectedId === undefined) &&
                 <Button
            onClick={() => postData("blast_sequence", {"pid": projectData.project.id, "file_id": selected})}
            variant='contained'
            disabled={selected?.length === 0 || (selectedId === undefined && allSelectedRun) ?true:false}
            sx={{bgcolor:blue, mx:1, minWidth:'85px', boxShadow:'none', height:'44px'}} 
            size='small'
            
            >
                    {allSelectedDone && allSelectedRun && "DONE"}
                    {allSelectedRun && !allSelectedDone && "Running..."}
                    {!allSelectedRun && "BLAST"}
                </Button>}
                {(currentSequence?.blast_job && !currentSequence?.blast_results) &&
                   <Button
                   sx={{ mx:1, minWidth:'85px',height:'44px'}} 
                   variant='contained'
                   disabled
                     size='small'
                   >
                           Running...
                       </Button>
                }
                 {(currentSequence?.blast_job && currentSequence?.blast_results) &&
                   <Button
                   sx={{ bgcolor:blue, mx:1, minWidth:'85px',height:'44px'}} 
                   variant='contained'
                   onClick={() => handleClickOpen(currentSequence?.file_id)}
                     size='small'
                   >
                           View
                       </Button>
                }
                </Box>
                </Stack>
                  
    
      <InfoAlert>This process may take approximately 60 seconds</InfoAlert>
   
                {/* </FormControl> */}
         
           
               
            <Box alignItems={'center'} textAlign={'center'} my={1}>
              <Stack direction='row' flexWrap='wrap'>
            {projectData?.project?.sequences?.map((set)=>
              set.blast_job && (

            <Stack key={set.file_id} direction='row' alignContent={'center'}  maxWidth={300} display={'flex'}  my={.5} mx={.5}>
            
              {set.blast_job && !set.blast_results &&
               <Button
                    disabled
                sx={{mx:0,}}
                   variant='contained'
                   
                    >
                      <Typography noWrap>
                      Running '{set.display_name}'
                      </Typography>
                    </Button>
              
              }
                   
                  {set.blast_results &&
                    <React.Fragment>
                    <Button
                    size="small"
                    onClick={() => handleClickOpen(set.file_id)}
                    variant="outlined"
                    sx={{color:blue, mx:0, border:`solid 1px ${blue}`}} 
                    >
                      <Typography noWrap>
                      View  '{set.display_name}'
                      </Typography>
                    </Button>
                    <Dialog
                      maxWidth='lg'
                      fullWidth
                      fullScreen={fullScreen}
                      open={open}
                      onClose={handleClose}
                      aria-labelledby='blast-dialog'
                      sx={{maxHeight:'100dvh', overflow:'hidden'}}
                      >

                  <DialogTitle justifyItems={'space-between'}>
                      <Stack direction={'row'} justifyContent={'space-between'}>
                      <Typography variant='h6' paddingBottom={0}>BLAST Results for {projectData?.project?.sequences?.find((item)=>item.file_id === currentId)?.display_name ?? ""} </Typography>
                      <IconButton

                              onClick={handleClose}
                              >
                  <Close></Close>
                              </IconButton>
                              </Stack>
                  </DialogTitle>
                  <DialogContent sx={{ overflow:'hidden'}}>
                    
                 <BlastData projectData={projectData} currentId={currentId} handleParentModalClose={handleClose} ></BlastData>
                  </DialogContent>
                  
                      </Dialog>
                    </React.Fragment>
                    }
{/*                      
                     {set.blast_job &&
           
           <Typography 
         
           variant='body1'
           fontWeight={500}
           fontFamily={'poppins'}
           textAlign={'center'}
           align={'center'}
           key={set.file_id
                    } value={set.file_id}>
                {set.display_name}
                </Typography>
               


          } */}
                  </Stack>)
                 
)}</Stack>
            </Box>
         
        </Stack>
    );
}

