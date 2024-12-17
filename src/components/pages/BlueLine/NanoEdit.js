import { Box, FormControl, InputLabel, MenuItem, Select, Typography, Stack, Chip, Drawer, SvgIcon, ToggleButton, ToggleButtonGroup, createTheme, ThemeProvider, Slide, Collapse, ListItemIcon, Checkbox, ListItemText, Button  } from "@mui/material";
import DownloadIcon from '@mui/icons-material/Download';
import React, { useEffect, useState } from "react";
import { Card} from "react-bootstrap";
import NanoFastp from "./components/NanoFastp";
import NanoPorechop from "./components/NanoPorechop";
import NanoMedaka from "./components/NanoMedaka";
import NanoEditContainer from "./components/NanoEditContainer";
import {ReactComponent as MedIcon} from './components/Icons/icon_Consensus-nano.svg';
import {ReactComponent as PoreIcon} from './components/Icons/icon_Remove-adapters.svg';
import { blue } from "./components/Colors";
import { postData, fixup } from "./components/FetchData.tsx";
import {ReactComponent as ConsIcon} from "./components/Icons/icon_Consensus.svg";
import { FilterAlt, FilterAltOutlined, InfoOutlined, SaveAlt, Visibility, VisibilityOutlined } from "@mui/icons-material";
import { number } from "yup";

const theme=createTheme({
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
        MuiButton:{
        styleOverrides:{
          root:{
            boxShadow:'none'
          }
        }
        },
        MuiToggleButton:{
            styleOverrides:{
                root:{
                    fontFamily:'poppins',
                    textTransform:'none',
                    marginRight: 8,
                    border:`solid 1px ${blue}`,
                    textTransform:'uppercase',
                    color:blue,
                    fontWeight:'500',
                    paddingTop:4,
                    paddingBottom:4,
                    marginBottom:8,
                    paddingBottom:3,
                    paddingTop: 3,
                    color:blue,
                    '&:hover, &.Mui-selected, &.Mui-selected:hover':{
                        backgroundColor:blue,
                        color:'white'
                      }

                }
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

                }
            }
        }

    }
})
function ConsensusIcon(props){
  return(
  <SvgIcon {...props} inheritViewBox>
      <ConsIcon/>
  </SvgIcon>
  );
  } 
function MedakaIcon(props){
    return(
    <SvgIcon {...props} inheritViewBox>
  <MedIcon/>
    </SvgIcon>
    );
    }

    function PorechopIcon(props){
        return(
        <SvgIcon {...props} inheritViewBox>
            <PoreIcon/>
        </SvgIcon>
        );
        }
export default function NanoEdit({ projectData }){
  const [selected, setSelected] = useState([]);
  const options = projectData?.project?.nanopore_sequences;
  const handleChange = (event) => {
    const {
      target: { value },
    } = event;
    if (value[value.length - 1] === "all") {
      setSelected(selected.length === options?.length ? [] : options.map((seq) => seq.nanopore_sequence_id));
      return;
    }
    setSelected(
      typeof value === 'string' ? value.split(',') : value,
    );
  };
    const MenuProps = {
        PaperProps: {
          style: {
            maxHeight: 250,
            
          },
        },
      };
 const [index, setIndex] = useState()
    const [open, setOpen] = React.useState(false);
    const [toggle, setToggle]=useState('');
    const handleToggleChange= (event, newToggle) =>{
      
        setToggle(newToggle);
    };
  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };
      const selectedData = projectData?.project?.sequences?.find((itm) => itm.file_id === toggle);
      const currentSequence=projectData?.project?.sequences?.find((item)=>item.file_id===selected)
      const reads= projectData?.project?.sequences?.map((set)=>(
                set?.sequence
            ))
   function SequenceView(){
    {    
        const newArray=selectedData ? Array.from(selectedData?.sequence): [];
        const newTitle=selectedData ? selectedData.display_name:'';
        const title=index ? projectData?.project?.sequences[index]?.display_name :'';
    const readsArray=reads && index ? Array.from(reads[index]) : [];
   const handleDownload =() => {
    const content = `>${selectedData?.display_name}\n${selectedData?.sequence}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedData?.display_name}.fasta`;
    a.click();
    URL.revokeObjectURL(url);
}
    return(
        
       
    <Stack p={1} m={1} pt={0} mt={0}>
      <Stack direction={'row'} justifyContent={'space-between'}>
    <Typography alignContent={'center'} color='textPrimary' textTransform={'capitalize'}>
      {newTitle}
     
      </Typography> 
      <Button  
      startIcon={<SaveAlt/>} 
      size='small'
      onClick={handleDownload}
      >
         Download File
      </Button>
      </Stack>
        <Box display='flex' flexWrap={'wrap'} overflow={'auto'} maxHeight={'25dvh'} >
         
           { selectedData ? newArray.map((element)=>
           <Typography px={0.25} fontFamily={'monospace'} color={element==='A'?'green':element==='T'?'red':element==='C'?'blue':element==='G'?'black':'grey'}>
            {element}
            </Typography>
           ):[]}
        </Box>
    </Stack>
    )}
   }
      return( <ThemeProvider theme={theme}>
        <Stack gap={2}  pb={2} >
            <Card className=' justify-content-start align-content-end text-start flex-fill mt-3 p-3' style={{boxShadow:'none'}}>
                
                <FormControl fullWidth m={2}>
                    <InputLabel id='select-nanopore-edit-label'>
                    Select Sample to Edit
                    </InputLabel>
                     <Select
                     labelId='select-nanopore-edit-label'
                     id='select-nanopore-edit'
                     value={selected}
                     onChange={handleChange}
                     label='Select Sample(s) to Edit'
                     multiple
                     MenuProps={MenuProps}
                     renderValue={(selected) => (<Stack direction={'row'} flexWrap={'nowrap'} overflow={'hidden'} sx={{textOverflow: 'ellipsis', display: 'block'}} maxWidth={'50vw'} justifyItems={'left'}>
                     { projectData?.project?.nanopore_sequences?.filter((seq) => selected.includes(seq.nanopore_sequence_id))?.map(item => item.name)?.join(', ') ?? ""}
                     </Stack>
	             )}
                     >
	             <MenuItem value="all">
                       <ListItemIcon>
                         <Checkbox
                          checked={options?.length > 0 && selected.length === options?.length}
                          indeterminate={selected.length > 0 && selected.length < options?.length}
                         />
                       </ListItemIcon>
                       <ListItemText primary="Select All" />
                     </MenuItem>
                {projectData?.project?.nanopore_sequences?.map((set)=>(
                    <MenuItem key={set.nanopore_sequence_id
                        } value={set.nanopore_sequence_id}>
                      <ListItemIcon>
                        <Checkbox checked={selected.indexOf(set.nanopore_sequence_id) > -1} />
                      </ListItemIcon>
                      <ListItemText primary={set.name} />
                    </MenuItem>
                ))}
                    </Select>  
                </FormControl>
            
            </Card>
            <Stack gap={2} direction={{sm:'column', md:'column'}}>
            <Card className=' justify-content-start align-content-end text-start' style={{boxShadow:'none' }}>
            <Card.Header className='pb-3'>
              <Stack direction={'row'}>
              <FilterAlt  sx={{mr:1}}/> 
                <div className='h5'>Filter Reads</div></Stack>
                <Typography sx={{fontSize:'.95em', paddingBottom:1}} >Remove poor quality reads from sample(s) by running fastp</Typography>
                <NanoFastp projectData={projectData} selected={selected}></NanoFastp>
                </Card.Header>
              

               
            </Card>
            <Card className=' justify-content-start align-content-end text-start ' style={{boxShadow:'none'}}>
                <Card.Header className='pb-3'>
                    
                <Stack direction={'row'}>
              <PorechopIcon sx={{mr:1}}/> 
                <div className='h5'>Remove Adapters</div></Stack>
                <Typography sx={{fontSize:'.95em', pb:1}} >Remove adapters from sample(s) by running Porechop</Typography>
                
                   
                    <NanoPorechop projectData={projectData} selected={selected}  />
                   
                </Card.Header>
            </Card>
            <Card className=' justify-content-start align-content-end text-start' style={{boxShadow:'none'}}>
                <Card.Header className='pb-3'>
                <Stack direction={'row'}>
              <MedakaIcon sx={{mr:1}}/> 
                <div className='h5'>Build Consensus</div></Stack>
                <Typography sx={{fontSize:'.95em', pb:1}} >Build a consensus from sample(s) by running Medaka and view with Integrative Genomics Viewer</Typography>
                
                  <NanoMedaka  projectData={projectData} selected={selected}/>
                </Card.Header>
            </Card>
            </Stack>
         
            {projectData?.project?.sequences.length !== 0 &&
                <Card className=' justify-content-start align-content-end text-start' style={{boxShadow:'none'}}>
                    <Card.Header>
                     
                        <div className='h5'>Consensus Sequences</div>
                     
                  
<Box mt={3}>
   
    <ToggleButtonGroup
    value={toggle}
    exclusive
    onChange={handleToggleChange}
    size="small"
  sx={{flexWrap:'wrap'}}
    >
                    {projectData?.project?.sequences?.filter((seqs)=>seqs.is_reference==false).map((set, index)=>{
                        
                        return(
                            <ToggleButton sx={{textTransform:'none'}} value={set.file_id}>
                               {set.display_name}
                            </ToggleButton>
                    // <Chip clickable variant='outlined' sx={{mr:.5, color:blue, border:`2px solid ${blue}`}} key={set.file_id
                    //     } value={set.file_id} label={set.display_name} onClick={()=>(setIndex(index))} icon={<InfoOutlined color={blue}/>}>
                  
                    // </Chip>
                )})}
                </ToggleButtonGroup>
             
                    </Box>
                   
                    </Card.Header>
                    <Collapse in={toggle? true:false} timeout={800} easing={{enter:'800', exit:'800'}}>
                    <Box minHeight={'25vh'}>
                       <SequenceView index={index} /> 
                    </Box>
                 
                </Collapse>
                </Card>
                }
            {/* <Drawer open={open} onClose={toggleDrawer(false)} anchor="bottom">
                <Box display={'flex'}>
                    
                    View sequence
                    <Box>
                     {projectData?.project?.sequences?.find((set)=>(set.file_id===selected))}
                     </Box>
                </Box>
            </Drawer> */}
            </Stack></ThemeProvider>
      );
}
