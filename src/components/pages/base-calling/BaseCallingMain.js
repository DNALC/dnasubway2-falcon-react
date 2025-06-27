import { Box, Button, Chip, Dialog, DialogContent, FormControl, FormControlLabel, FormLabel, IconButton, Radio, RadioGroup, Stack, styled, TextField, Typography } from "@mui/material";
import React, { Children, Fragment, useState } from "react";
import { DrawerHeader } from "../user-dashboard/GridUserProjects/ProjectDrawer";
import SelectLabel from "../BlueLine/components/SelectLabel";
import Select from 'react-select';
import { blue, darkBlue, medGrey, offWhite } from "../BlueLine/components/Colors";
import { Close, CloudUpload } from "@mui/icons-material";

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
   const {file=[{name:'Automatic'}],handleDelete, ...other}=props
   
    return(
        <Box>
            <Typography variant='body1' sx={{color:darkBlue}}>Reference Sequence (.fasta):</Typography>
            <Chip variant='outlined' size='medium' label={file[0].name} onDelete={file[0].name==='Automatic'?undefined:handleDelete}></Chip>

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
          outline:`solid 2px ${blue}`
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

function BasecallingContent(props){
    const {onClose, ...other}=props;
    const [speed, setSpeed]=useState('hac')
    const [kit, setKit]=useState('')
    const [refSeq, setRefSeq]=useState();
    const [baseFile, setBaseFile]=useState();
    
   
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
        setBaseFile(file)
       
    }
    const handleDelete=()=>{
        setRefSeq(undefined)
    }
    
    return(

    
    <Stack maxWidth={500} gap={2}>
    <DrawerHeader>
         <Stack direction={'row'} sx={{ justifyContent:'space-between', width:'100%'}}>
            <Typography variant="h6" id='dialog-title'>Basecalling</Typography>
            <IconButton aria-label='close' onClick={onClose}><Close/></IconButton>
        </Stack>
      
    </DrawerHeader>
    <Stack gap={2}>

        <TextField type='text' id='output' name='output' label='Output File Name'></TextField>
        
         <Button
      component="label"
      role={undefined}
      tabIndex={-1}
      startIcon={<CloudUpload />}
      variant='outlined'
    
    >
        Upload File
            <VisuallyHiddenInput
            type="file"
            onChange={handleFileChange}
            ></VisuallyHiddenInput>
        </Button>
        <FormControl sx={{ml:1.5}}>
            <FormLabel id='speed-label'>Speed & Accuracy</FormLabel>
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
      startIcon={<CloudUpload />}
      variant='outlined'
    
    >
        Upload Custom Reference
            <VisuallyHiddenInput
            type="file"
            accept=".fasta"
            onChange={handleRefChange}
            ></VisuallyHiddenInput>
        </Button>
        
       
    </Box>
<FileDisplay file={refSeq} handleDelete={handleDelete}/>
    <Box>    
        <Button 
        variant="contained"
        color='primary'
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
        <Dialog {...props}>
            <DialogContent>
                <BasecallingContent onClose={onClose}></BasecallingContent>
            </DialogContent>
        </Dialog>
    )
};


