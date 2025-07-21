import { Accordion, AccordionDetails, AccordionSummary, Box, Button, Chip, CircularProgress, Dialog, DialogContent, FormControl, FormControlLabel, FormLabel, IconButton, Radio, RadioGroup, Stack, styled, TextField, Typography } from "@mui/material";
import React, { Children, Fragment, useState } from "react";
import { DrawerHeader } from "../user-dashboard/GridUserProjects/ProjectDrawer";
import SelectLabel from "../BlueLine/components/SelectLabel";
import Select from 'react-select';
import { blue, darkBlue, medGrey, offWhite } from "../BlueLine/components/Colors";
import { Close, CloudUpload, ExpandMore, Upload, UploadFile } from "@mui/icons-material";
import FalconDropzone from "components/common/FalconDropzone";
import BaseCallGrid from "./BaseCallGrid";
import { useDropzone } from "react-dropzone";


const kitOptions=[
  "EXP-NBD103", "EXP-NBD104", "EXP-NBD114", "EXP-NBD114-24", "EXP-NBD196", "EXP-PBC001",
  "EXP-PBC096", "SQK-16S024", "SQK-16S114-24", "SQK-LWB001", "SQK-MLK111-96-XL",
  "SQK-MLK114-96-XL", "SQK-NBD111-24", "SQK-NBD111-96", "SQK-NBD114-24", "SQK-NBD114-96",
  "SQK-PBK004", "SQK-PCB109", "SQK-PCB110", "SQK-PCB111-24", "SQK-PCB114-24", "SQK-RAB201",
  "SQK-RAB204", "SQK-RBK001", "SQK-RBK004", "SQK-RBK110-96", "SQK-RBK111-24", "SQK-RBK111-96",
  "SQK-RBK114-24", "SQK-RBK114-96", "SQK-RLB001", "SQK-RPB004", "SQK-RPB114-24",
  "TWIST-16-UDI", "TWIST-96A-UDI", "VSK-PTC001", "VSK-VMK001", "VSK-VMK004", "VSK-VPS001"
];
const options=kitOptions.map((item)=>({value:item, label:item}))
const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
}); 
  const arrayBufferToBase64 = (buffer) => {
      let binary = '';
      const bytes = new Uint8Array(buffer);
      for (let i = 0; i < bytes.length; i++) {
        binary += String.fromCharCode(bytes[i]);
      }
      return btoa(binary);
    };

function FileDisplay(props){

   const {title, file, handleDelete, ...other}=props
   
    return(
      file &&
     
        <Box>
            <Typography variant='body1' sx={{color:darkBlue}}>{title}</Typography>
            <Chip variant='outlined' size='medium' label={file[0]?.name} onDelete={file[0]?.name==='Automatic'?undefined:handleDelete}></Chip>

        </Box>
        
    )

}


const StyledFormControlLabel=styled((props)=><FormControlLabel {...props}/>)(
    ({theme})=>({
      borderRadius:'4px',
      paddingRight:'16px',
      marginLeft:0,
      // border:`solid 2px ${blue}`,
      
     color:darkBlue,
      '.Mui-checked':{
         color:blue

      },
      ':focus-within':{
          // backgroundColor:blue,
          // color:offWhite,
          outline:`solid 2px ${darkBlue}`
      },
       variants: [
              {
                props: { checked: true },
                
                style: {
                  
                  color: blue,
                 
                },
              },
            ],

    })
  )
export default function BaseCallingMain(){
const [open, setOpen]=useState(false);

    return(
        <Fragment>
            <Box>
              <Stack gap={2}>
            <AccordionBase></AccordionBase>
            <Stack>
              <Typography px={1} variant={"h6"}>
                Basecall Results
              </Typography>
              <BaseCallGrid></BaseCallGrid>
            </Stack>
            
            </Stack>

        <Button
        onClick={()=>setOpen(true)}
        >
            Basecalling
        </Button>
        </Box>
        <DialogContainer
        open={open}
        onClose={()=>setOpen(false)}

        >
        </DialogContainer> 
        </Fragment>
    )
}
function AccordionBase(){
    const [expanded, setExpanded]=useState(false); 
    const [loading, setLoading]=useState(false);
      setTimeout(() => {
    if (loading){
      setLoading(false)
    }
   }, 5000);
    return(
        <Box>
        <Accordion 
        elevation={0}
        sx={{
          border:`solid 1px ${darkBlue}`,
          borderRadius:2
        }}
        >
            <AccordionSummary
             expandIcon={<ExpandMore />}
             aria-controls="basecalling-content"
              id="basecalling-header"
            >
                Basecalling
            </AccordionSummary>
            <AccordionDetails>
              {loading ? 
              
            <Loading>

            </Loading> :
                <BasecallingContent loading={loading} setLoading={setLoading}></BasecallingContent>
            
            }
            </AccordionDetails>
        </Accordion>
        </Box>
    )
    
}
function Dropzone(props){
  const {handleFileChange, baseFile, setBaseFile}=props
  const { getRootProps, getInputProps} = useDropzone({
    maxFiles:100,
    
    onDrop:acceptedFiles=>{
      setBaseFile([
        ...baseFile,
        ...acceptedFiles
      ])

    }
  });
  const removeFile=(file)=>{
    const newFiles=[...baseFile]
    newFiles.splice(newFiles.indexOf(file), 1)
    setBaseFile(newFiles)

  }
  const files = baseFile.map(file => (
    <Box key={file.path}>
            <Chip  variant='outlined' size='medium' label={file?.name} onDelete={()=>removeFile(file)}></Chip>
   </Box>
    // <li key={file.path}>
    //   {file.name} 
    //   {/* - {file.size} bytes */}
    // </li>

  ));
// console.log(baseFile, getRootProps, getInputProps)
return(
   <Stack className="" gap={2}>
     
      <Stack {...getRootProps({className: 'dropzone-area'})} sx={{alignItems:'center', borderColor:darkBlue}}>
          <VisuallyHiddenInput
            type="file"
            multiple
         
            
            {...getInputProps()}
            ></VisuallyHiddenInput>  
        {/* <input {...getInputProps()} /> */}
        <CloudUpload/>
        <Typography variant="body1">Upload .pod5 files</Typography>
      </Stack>
      <Stack gap={1}>
        {/* <Typography variant='body1'>Files</Typography> */}
        <Stack gap={1} direction='row' flexWrap={'wrap'}>{files}</Stack>
      </Stack>
    </Stack>
)
}

function BasecallingContent(props){
  const {loading=false, setLoading=()=>{}}=props
    const [speed, setSpeed]=useState('hac')
    const [kit, setKit]=useState('')
    const [refSeq, setRefSeq]=useState();
    const [baseFile, setBaseFile]=useState([]);
      const reader = new FileReader();
    
   setTimeout(() => {
    if (loading){
      setLoading(false)
    }
   }, 5000);
    const handleSpeedChange=(e)=>{
        setSpeed(e.target.value)
    }
    const handleKitChange=(kitSelect)=>{
        setKit(kitSelect)
    }
    const handleRefChange=async (e)=>{
        const file=e.target.files
        setRefSeq(file)
       
    }
    const handleFileChange=async (e)=>{
        const file=e.target.files
          console.log(file)
        setBaseFile(file)
       
    }
    const handleDelete=()=>{
        setRefSeq(undefined)
    }
    const handleBaseFile=(e)=>{
      const file=e.target.files;
      
    
      setBaseFile(file)
    }
    const handleBaseFileDelete=()=>{
        setBaseFile(undefined)
    }
    const handleClick=(e)=>{
      
    }
  
    return(

    
    <Stack maxWidth={500} gap={2} sx={{marginX:'auto'}}>
  
    <Stack gap={2}>
      <Dropzone handleFileChange={handleFileChange} baseFile={baseFile} setBaseFile={setBaseFile}></Dropzone>
         {/* <Box>
         <Button
      component="label"
      role={undefined}
      tabIndex={-1}
      startIcon={<Upload/>}
      variant='outlined'
    
    >
        Upload File
            <VisuallyHiddenInput
            type="file"
            directory="" 
            webkitdirectory=""
            onChange={handleFileChange}
            multiple
            ></VisuallyHiddenInput>
        </Button>
        </Box> */}
        {/* <FileDisplay file={baseFile} handleDelete={handleBaseFileDelete} title={'Basecall file:'}/> */}
        <TextField type='text' id='output' name='output' label='Output Name'></TextField>
        
        <FormControl sx={{ml:1}}>
            <FormLabel id='speed-label'>Model Type</FormLabel>
            <RadioGroup
            aria-labelledby='speed-label'
            name="speed-level"
            value={speed}
            onChange={handleSpeedChange}

            >
              <StyledFormControlLabel sx={{mb:0 }} control={<Radio/>} value='fast' label='Fast'></StyledFormControlLabel>
              <StyledFormControlLabel sx={{mb:0 }} control={<Radio/>} value='hac' label='High-Accuracy'></StyledFormControlLabel>
              <StyledFormControlLabel sx={{mb:0 }} control={<Radio/>} value='sup' label='Super Accurate'></StyledFormControlLabel>
            </RadioGroup>
        </FormControl>
       
       

        <Stack>
        <SelectLabel>Select Sequencing Kit Type</SelectLabel>
        <Select
           menuPortalTarget={document.body}
         styles={{
                menuPortal: (base) => ({
                  ...base, zIndex: 9999 }),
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
        value={kit}
        onChange={handleKitChange}
        options={options}
        name='kitSelect'
        >

        </Select>
        </Stack>
  
    <Box> 
         <Button
      component="label"
      role={undefined}
      tabIndex={-1}
      variant='text'
      color={darkBlue}
      sx={{textDecoration:'underline'}}
    
    >
        Include Custom Barcode
            <VisuallyHiddenInput
            type="file"
            accept=".fasta"
            onChange={handleRefChange}
            ></VisuallyHiddenInput>
        </Button>
        
       
    </Box>
<FileDisplay file={refSeq} handleDelete={handleDelete} title={'Reference Sequence (.fasta):'}/>
    <Box sx={{alignSelf:'flex-end'}}>    
        <Button 
        variant="contained"
        color='primary'
        onClick={()=>setLoading(true)}
        >
            Run Basecaller
        </Button>
        </Box>  
        </Stack>
</Stack>
)
}


function DialogContainer(props){
const {onClose, ...other}=props
    return(
        <Dialog 
        {...props}
        maxWidth={'md'}
        sx={{
            minWidth:'30dvw'
        }}
        aria-labelledby='dialog-title'
        >
            <Stack sx={{minWidth:'40dvw'}}>
                
              <DrawerHeader>
         <Stack direction={'row'} sx={{ justifyContent:'space-between', width:'100%'}}>
            <Typography variant="h6" id='dialog-title'>Basecalling</Typography>
            <IconButton aria-label='close' onClick={onClose}><Close/></IconButton>
        </Stack>
      
    </DrawerHeader>
            <DialogContent>
                <BasecallingContent></BasecallingContent>
            </DialogContent>
            </Stack>
        </Dialog>
    )
};

function Loading(){
  return(
    <Stack>
      <CircularProgress disableShrink></CircularProgress>
      <Typography>Executing Basecall...</Typography>
    </Stack>
  )
}

