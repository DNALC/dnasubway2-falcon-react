import { Box, Button, Collapse, createTheme, FormControlLabel, Radio, RadioGroup, Stack, styled, TextField, Typography, useRadioGroup } from "@mui/material";
import React, { useEffect, useState, useRef } from "react";
import PropTypes from 'prop-types';
import { Card } from "react-bootstrap";
import { blue } from "../components/Colors";
import SelectLabel from "../components/SelectLabel";
import { postData } from '../../FetchData'
import { DriveFolderUpload } from "@mui/icons-material";
import { ButtonTooltip } from "components/pages/ButtonTooltip";
import { selectProjectId } from "features/api/apiSlice.ts";
import { useUploadNanoDirectoryMutation, useUploadNanoFilesMutation } from "features/api/blueSlice.ts";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";

const StyledFormControlLabel = styled((props) => <FormControlLabel {...props}  />)(
    ({ theme }) => ({
      borderRadius:'4px',
      boxSizing:'border-box',
      maxHeight:'40px',
     margin:'0',
      minWidth:'276px',
     color:'rgb(52, 64, 80)',
    //  alignItems:'start',
      paddingRight:'9px',
      border:`1px solid lightgrey`,
      
      variants: [
        {
          props: { checked: true },
          
          style: {
            border:`1px solid ${blue}`,
            color: theme.palette.primary.main,
           '.MuiFormControlLabel-root':{
              
               
           },
            '.MuiFormControlLabel-label': {
              
              
             
            },
          },
        },
      ],
    }),
  );
export default function NanoImport(){
  const [radioValue, setRadioValue]=useState('directory');
  const [folderName, setFolderName]=useState("")
  const [disabled, setDisabled]=useState(false)
  const fileInputRef = useRef(null);
  const dispatch=useAppDispatch();
  const [uploadFiles, {...filesOther}]=useUploadNanoFilesMutation();
  const [uploadDirectory, {...directoryOther}]=useUploadNanoDirectoryMutation();
const pid=selectProjectId();
  function arrayBufferToBase64(buffer) {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary);
  }

  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = async (event) => {
    const files = event.target.files;
    const fileContents = {};
    for (const file of files) {
        const content = await file.arrayBuffer();
        const base64Content = arrayBufferToBase64(content);
        fileContents[file.webkitRelativePath || file.path || file.name] = base64Content;
    }
    if (radioValue === "file") {
      let resp
      try{
        resp=uploadFiles({files: fileContents, folder: folderName, pid: pid}).unwrap()
        dispatch(showSnackbar(`Your files have been successfully uploaded.`, 'success'))
        setFolderName("")
      }catch(err){
        dispatch(showSnackbar(`Failed: ${resp?.data?.message}.`, 'error'))

      }
        // postData("upload_nanopore_files", {files: fileContents, folder: folderName, pid: pid});
    } else {
      let resp
      try{
        resp=uploadDirectory({files: fileContents, pid: pid}).unwrap()
        dispatch(showSnackbar(`Your files have been successfully uploaded.`, 'success'))
      }catch(err){
        dispatch(showSnackbar(`Failed: ${resp?.data?.message}.`, 'error'))

      }
        // postData("upload_nanopore_directory", {files: fileContents, pid: pid});
    }
  };

  const handleChange=(e)=>{
    setRadioValue(e.target.value)
  
  }
  const handleTextChange=(e)=>{
    setFolderName(e.target.value);
    
  }

  useEffect(()=>{
    if (radioValue==='file' && !folderName){
      setDisabled(true)
    }else{
      setDisabled(false)
    }

  })
const directoryLabel=
<Typography variant="p" fontSize={'1.1em'} fontWeight={500}>
  Upload nested folders (fastq_pass)
  {/* if there's a better phrase feel free to change it */}
  </Typography>
const filesLabel=<Typography variant="p" fontSize={'1.1em'} fontWeight={500}>Upload multiple files</Typography>
 
function RadioButtons(){

    return(
        <Stack gap={1}>
          <Typography fontSize={'.9em'} fontWeight={500} color='textPrimary'>Upload Format Options:</Typography>
            <RadioGroup name='upload-options' value={radioValue} onChange={handleChange} style={{display:"flex", flexDirection:'row'}}>
               
       <Stack direction={'row'} gap={2} flexWrap={'wrap'}> 
        <StyledFormControlLabel checked={radioValue==='directory'} value='directory' label={directoryLabel} control={<Radio size="small"/>}></StyledFormControlLabel>
         
        <StyledFormControlLabel value='file' checked={radioValue==='file'}  label={filesLabel} control={<Radio size="small"/>} > </StyledFormControlLabel>
       
       </Stack>
        </RadioGroup>  
        
        </Stack>
    )
}


  
    return(
        <Card className=' justify-content-start align-content-end text-start flex-fill' style={{boxShadow:'none' }}>
              <Card.Header className='pb-3'>
              <div className='h5'>Upload Nanopore Files</div>
              <Typography style={{fontSize:'.95em'}} fontWeight={'500'} >Add nanopore files to your project from your device</Typography>
              </Card.Header>
              <Card.Body style={{paddingTop:0}}>
                <Stack direction={{xs:'column', sm:'row'}} gap={2}>
                <Stack direction='column' width={'fit-content'}>

                    <RadioButtons></RadioButtons>
                     <Collapse in={radioValue==='file'} timeout={600} mountOnEnter unmountOnExit>
                  <Stack direction='column' pt={2} >
                    <Typography variant="p" fontSize={'.85em'} fontFamily={'poppins'} color='textPrimary' paddingBottom={1} fontWeight={500}>Create a name for this file group</Typography>
        
       
        
        <TextField name='folder-name' autoFocus={true} size='small' sx={{height:'40px'}} value={folderName} onChange={handleTextChange}></TextField>
        </Stack>
        </Collapse>
        
      
                </Stack>  <Box alignContent={'end'} alignSelf={'end'}>
         <ButtonTooltip
         onClick={handleButtonClick}
         enableConditions
         conditionTest={!disabled}
         tooltipProps={{title:'Name the file group'}}
         buttonProps={{startIcon:<DriveFolderUpload/>, sx:{height:'40px'}}}

         >
          Upload
          </ButtonTooltip>         
         {/* <Button onClick={handleButtonClick} disabled={disabled} startIcon={<DriveFolderUpload/>} variant='contained' style={{height:'40px', boxShadow:'none'}}>Upload</Button> */}
         <input
           type="file"
           ref={fileInputRef}
           style={{ display: "none" }}
           onChange={handleFileChange}
           multiple={radioValue === "file"}
           webkitdirectory={radioValue === "directory" ? "" : undefined}
         />
         </Box></Stack>
                <Stack direction={'row'}>
                
                  <Box>
                 
                  </Box>
                </Stack>
              </Card.Body>
        </Card>
    )
} 
