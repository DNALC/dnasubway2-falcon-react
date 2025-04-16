import { Box, Button, ButtonBase, Chip, createTheme, Divider, FormControl, IconButton, InputLabel, ListSubheader, MenuItem, OutlinedInput, Stack, TextField, ThemeProvider, ToggleButton, ToggleButtonGroup, Typography } from "@mui/material";
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import React, { useEffect, useState } from "react";
import { Card } from "react-bootstrap";
import MyDropzone from "../components/Dropzone";
import { getData, postData } from "../../FetchData";
import Select from 'react-select';
import { blue } from "../components/Colors";
import SelectSampleSet from "../components/SelectSampleSet";
import { Add, AddOutlined, FileDownloadDone, FileDownloadDoneOutlined, Remove } from "@mui/icons-material";
import NanoImport from "./NanoImport";
import { NanoEditDataGrid } from "./nano-edit/NanoEditDataGrid";
import { NanoViewGrid } from "./NanoViewGrid";
import { ButtonTooltip } from "components/pages/ButtonTooltip";



const theme = createTheme({
    palette:{
      primary:{
        main:blue
      }
    },
    typography:{
      fontFamily:'poppins',
      textTranform:'none',
      button:{
        textTransform:'none',
        fontFamily:'poppins'
      }
  
    },
    components:{
      '&.Mui-selected':{
     
                 backgroundColor:blue,
                 WebkitTextFillColor:'white'
              
             },
       MuiToggleButton:{
           styleOverrides:{
               root:{
                   
                   marginRight: 8,
                   border:`solid 1px ${blue}`,
                   textTransform:'uppercase',
                   color:blue,
                   fontWeight:'500',
                   marginBottom:8,
                   paddingBottom:3,
                   paddingTop: 3,
                   WebkitTextFillColor:blue ,
                   '&:hover, &.Mui-selected, &.Mui-selected:hover':{
                 backgroundColor:blue,
                 WebkitTextFillColor:'white'
               }
               
 
               },
                
           }
       },
       MuiToggleButtonGroup:{
           styleOverrides:{
               root:{
                   borderLeftColor:blue,
                   borderBottomLeftRadius:4,
                   borderBottomRightRadius:4,
                   borderTopLeftRadius:4,
                   borderTopRightRadius:4,
                   borderWidth:4,
                  
                 
               },
               firstButton:{
                   borderLeftColor:blue,
                   borderBottomLeftRadius:4,
                   borderBottomRightRadius:4,
                   borderTopLeftRadius:4,
                   borderTopRightRadius:4,
               },
               lastButton:{
                   borderLeftColor:blue,
                   borderBottomLeftRadius:4,
                   borderBottomRightRadius:4,
                   borderTopLeftRadius:4,
                   borderTopRightRadius:4,
               },
               middleButton:{
                   borderLeftColor:blue,
                  borderBottomLeftRadius:4,
                  borderBottomRightRadius:4,
                  borderTopLeftRadius:4,
                  borderTopRightRadius:4,
 
               },
               
             
           },
       }
 
   }

  }) 
export default function NanoSelect({ projectData }){
  const pid = projectData?.project?.id;
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchData = async (data) => {
      const result = await getData("nanopore_sample_sets");
      setData(result);
      setLoading(false); 
    };
    fetchData();
  },[]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [selected, setSelected] = useState('');
  // const nanoOptions=data?.map(item=>({
  //   value: item.id,
  //   value: item.value
  // }))
  
  const handleChange = (event) => {
    const {
      //explicitOriginalTarget: { innerText },
      target: { value },
    } = event;
    setSelected(value);
  };
  if (loading) {
    return <div>Loading...</div>;
  }
  if (data && data.error) {
    return <div>Error: {data.error}</div>;
  }
  if (data && "status" in data && data.status === "error") {
    return <div>Error: {"message" in data ? data.message : "unknown error"}</div>;
  }

  // Handle start editing
  const handleEditClick = (index) => {
    setEditingIndex(index);
  };

  // Handle saving new name
  const handleSaveClick = (nanopore_seq_id) => {
    const newName = document.getElementById("file-name-" + nanopore_seq_id)?.value;
    postData("rename_nanopore_file", {"pid": pid, "seqName": newName, "nanoporeSeqId": nanopore_seq_id});
    // Reset editing state
    setEditingIndex(null);
  };
  const currentFiles=projectData?.project?.nanopore_sequences.map((seq, index) => (
    <Stack key={seq.nanopore_sequence_id} direction="row" alignItems="center" sx={{m:0 }}>
      {editingIndex === index ? (
        <TextField
          variant="outlined"
          defaultValue={seq.name}
          id={"file-name-" + seq.nanopore_sequence_id}
          size="small"
          sx={{ mr: 1 }}
        />
      ) : (
        <Typography variant='outlined' label={seq.name} key={seq.nanopore_sequence_id} noWrap sx={{m:0, wordBreak:'keep-all'}}>
          {seq.name}
        </Typography>
      )}
      {editingIndex === index ? (
        <>
          <Button
            variant="contained"
            size="small"
            color="primary"
            onClick={() => handleSaveClick(seq.nanopore_sequence_id)}
            startIcon={<SaveIcon />}
          >
            Save
          </Button>
          <Button
          
            variant="contained"
            size="small"
            className="ms-1"
            color="primary"
            onClick={() => setEditingIndex(null)}
            startIcon={<CancelIcon />}
          >
            Cancel
          </Button>
        </>
      ) : (
        !seq.sample && (<IconButton
          size="small"
          disabled={seq.sample}
          onClick={() => handleEditClick(index)}
          aria-label="edit sequence name"
        >
          <EditIcon />
        </IconButton>)
      )}
    </Stack>
  ))
function Expanding(){
  const [viewEnd, setViewEnd] = useState(9)
  const [expanded, setExpanded]=useState(false)
  const handleClick= ()=>{
  
    setExpanded(!expanded);

   
  }
  useEffect(()=>{
 if(expanded===true){
      setViewEnd(currentFiles.length-1)
    }
    if (expanded===false){
      setViewEnd(9)
    }

  })
  const handleToggleChange= (event, newToggle) =>{
    if (newToggle !==null){
        setToggle(newToggle);
    }
    
  }; 
  const [toggle, setToggle]=useState(projectData?.project?.sequences?.filter((item)=>item.read_type==='F' || item.read_type==='R')[0]?.file_id);
  if (currentFiles.length>9){
    return(
    <div style={{margin:0}}>
      <Box m={0}>
        
           <ToggleButtonGroup
           value={toggle}
           exclusive
           size='small'
           sx={{flexWrap:'wrap'}}
           >
        {currentFiles.slice(0,viewEnd)?.map((name, index)=><ToggleButton style={{ textTransform:'none', fontFamily:'poppins'}} value={name.file_id?name.file_id:''} key={index}>{name}</ToggleButton>)}
       </ToggleButtonGroup> </Box>
        <Box>
    <Button
    onClick={handleClick}
    endIcon={expanded?<Remove/>:<Add />}
    size='small'
      sx={{mt:1, color:blue}}
    >
  
     {expanded && 'View Less Files'}
       {!expanded && 'View More Files'}
    </Button>
    </Box>
     
     </div>
      
    )
  }else{
    return( 
        
      <ToggleButtonGroup
      value={toggle}
      exclusive
      size='small'
      sx={{flexWrap:'wrap'}}
      >
   {currentFiles.slice(0,viewEnd)?.map((name, index)=><ToggleButton style={{ textTransform:'none', fontFamily:'poppins'}} value={name.file_id} key={index}>{name}</ToggleButton>)}
  </ToggleButtonGroup>)
    
  }
}

  return(
    <ThemeProvider theme={theme}>
    <Stack gap={2} py={2} >
      <NanoImport projectData={projectData}></NanoImport>
      <SelectSampleSet projectData={projectData} type={"nanopore"} />
      <Card className='my-2 justify-content-start align-content-center text-start flex-fill' style={{boxShadow:'none' }}>
              <Card.Header className='flex-fill pb-0'>
 
              <div className='h5'>Current Files</div>
    
            
            
</Card.Header>
<Card.Body>
  <NanoViewGrid></NanoViewGrid>
          
            {/* {currentFiles && 
            
            <Expanding/>
            } */}
          
</Card.Body>
</Card>
{/* <NanoEditDataGrid projectData={projectData}/>  */}
        </Stack></ThemeProvider>
    )
}
