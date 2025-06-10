import { Box, Collapse, Dialog, DialogActions, DialogContent, DialogTitle, GlobalStyles, IconButton,Typography, Modal, Paper, Portal, Stack, TextField, useMediaQuery } from "@mui/material";
import Flex from "components/common/Flex";

import React, { createContext, Fragment, useContext, useState } from "react"
import { Card, Row, Col, ButtonGroup, AccordionCollapse, Accordion, useAccordionButton, AccordionContext} from "react-bootstrap"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAngleRight } from '@fortawesome/free-solid-svg-icons'
import Divider from "components/common/Divider";
import { createTheme, styled, ThemeProvider, useTheme } from '@mui/material/styles';
import Button from '@mui/material/Button';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { Add, Bookmark, CloseOutlined, ContentPaste, ManageSearch, PostAdd, Remove, TravelExplore } from "@mui/icons-material";
import PasteFiles from "./PasteFiles";
import { GridCloseIcon } from "@mui/x-data-grid";
import DNALCGrid from "./DNALCGrid";
import SavedSequences from "./SavedSequences";
import { blue } from "./Colors";
import { postData } from "../../FetchData";

import ImportFilesDialog from "./ImportFilesDialog";
import { selectProjectId } from "features/api/apiSlice.ts";
import { useUploadBoldDataMutation, useUploadGenbankDataMutation, useUploadSangerFilesMutation } from "features/api/blueSlice.ts";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";
const BootstrapDialog = styled(Dialog)(({ theme }) => ({

}));

const ExpandContext=createContext(null) 
const boldSystems = "BOLD\u00A0Systems"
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
const ImportFiles = () => {
  const pid=selectProjectId()||''

const [expand, setExpand]=React.useState(false);
  const expandClick=()=>{
    setExpand(!expand)
  }
const [clickDisplay, setClickDisplay]=useState('')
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
    MuiButton:{
      styleOverrides:{
        root:{
          boxShadow:'none'


        },
        contained:{
          "&:disabled":{
            color:'darkgrey'
          }
          
        },
        outlined:{
          color:blue,
           borderColor:blue,
          '&:disabled':{
            borderColor:'grey',
            color:'grey'
          }
        },
        disabled:{
          
          
        }
      }
    }
  }
  
})


function CustomToggle({ children, eventKey, callback,  }) {

  const { activeEventKey } = useContext(AccordionContext);
  const decoratedOnClick = useAccordionButton(eventKey,
      () => callback && callback(eventKey)
  );
  const isCurrentEventKey = activeEventKey === eventKey;
  
  return (
    <Button style={{borderRadius:6, color:'#0039A6', margin:1, fontFamily:'poppins', textTransform:'none', marginTop:10}}
      className=" align-content-center my-1" 
     
      role={undefined}
      variant="text"
     
      endIcon={expand?<Remove/>:<Add />}
      onClick={expandClick}>
{expand?'Fewer Options':'More Options'}
      </Button>
       
  );
}

function PasteToggle({   }) {

 

  return (
   <Button
   style={{borderRadius:6, fontFamily:'poppins', textTransform:'none', boxShadow:'none', flex:'auto'}}
      className="align-content-center bg-primary text-base " 
     
      role={undefined}
      variant="contained"
    
      startIcon={<ContentPaste />} 
      onClick={()=>setClickDisplay('paste')}
    >Paste Sequence
   </Button>
       
  );
}
function GenBankToggle() {


  return (
    <Button 
    className="align-content-center bg-primary text-base " 
    style={{borderRadius:6, boxShadow:'none', fontFamily:'poppins', textTransform:'none', flex:'auto'}}
    role={undefined}
    variant="contained"

    startIcon={<TravelExplore />} 
    onClick={()=>setClickDisplay('genbank')}
  >GenBank
  </Button>
       
  );
}
function BOLDToggle({ }) {
  
  const [currentExpand, setCurrentExpand] = useState(ExpandContext);

  return (
    <Button
    style={{borderRadius:6, boxShadow:'none', fontFamily:'poppins', textTransform:'none'}}
    className="align-content-center bg-primary text-base " 
   
    role={undefined}
    variant="contained"
   
    startIcon={<TravelExplore />} 
    onClick={()=>setClickDisplay('boldsystems')}
  >BOLD Systems
  </Button>
       
  );
}
function GenBankDisplay(){
  const [accessionNumber, setAccessionNumber] = useState('');
  const [uploadGenbankData, {...genbankOther}]=useUploadGenbankDataMutation();
  // Handle the text field value change
  const handleInputChange = (event) => {
    setAccessionNumber(event.target.value);
  };

  // Handle the button click
  const handleSubmit = () => {
    uploadGenbankData({"pid": pid, "accessions": accessionNumber});
    // postData("upload_genbank_data", {"pid": pid, "accessions": accessionNumber});
  };
  return(
    <Stack direction='row' pt={2} gap={1}>
      <TextField

      size='small'
      id="outlined-textarea"
      label="Enter Accession Number:"
      fullWidth
      sx={{maxWidth:'400px'}}
      onChange={handleInputChange}
     >
      

      </TextField>
   
      <Button 
      className="align-content-center" 
      component="label"
      role={undefined}
      variant="outlined"
      sx={{WebkitTextFillColor:blue, borderColor:blue}}
      onClick={handleSubmit}
      >
      Submit
     </Button>
     
      </Stack>
  );
  
  
}
function BoldDisplay(){
  const [processId, setProcessId] = useState('');
  const [uploadBoldData, {...boldOther}]=useUploadBoldDataMutation()
  // Handle the text field value change
  const handleInputChange = (event) => {
    setProcessId(event.target.value);
  };

  // Handle the button click
  const handleSubmit = () => {
    uploadBoldData({"pid": pid, "processids": processId});
   
    // postData("upload_bold_data", {"pid": pid, "processids": processId});
  };
 
  return(
    
    <Stack direction={'row'} pt={2} gap={1}>
      <TextField

      size='small'
      id="outlined-textarea"
      label="Enter Process ID:"
      fullWidth
      sx={{maxWidth:'400px'}}
      value={processId}
      onChange={handleInputChange}
     >
      

      </TextField>
     
      <Button 
        loading={boldOther.status==='pending'}
        className="align-content-center " 
        component="label"
        role={undefined}
        variant="outlined"
        sx={{WebkitTextFillColor:blue, borderColor:blue}}
        onClick={handleSubmit}
        
      >
      Submit
     </Button>
    
      </Stack>
  );
  
}


function ExpandDisplay(){
  const {currentExpand} = useState(ExpandContext);
  
if (currentExpand === 'paste'){
  return(

    <PasteFiles></PasteFiles>
  )
}else if (currentExpand==='genbank'){
  return(
    <GenBankDisplay></GenBankDisplay>
  )
}else if (currentExpand==='boldsystems'){
  return(
  <BoldDisplay/>
)
}

}
  const dispatch=useAppDispatch();

  const [uploadSangerFiles, {...sangerOther}]=useUploadSangerFilesMutation();
  const [currentExpand, setCurrentExpand] = useState(null);
    const style = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
      
        bgcolor: 'background.paper',
        border: '2px solid #000',
        boxShadow: 24,
        p: 4,
      };
      
    
        const [show, setShow] = React.useState(false);
        const container = React.useRef(null);
        const handleClick = () => {
            setShow(!show);
          };

          const [open, setOpen] = React.useState(false);

          const handleClickOpen = () => {
            setOpen(true);
          };
          const handleClose = () => {
            setOpen(false);
          };
          const [open2, setOpen2] = React.useState(false);

          const handleClickOpen2 = () => {
            setOpen2(true);
          };
          const handleClose2 = (event, reason) => {
            if ( reason!=='backdropClick'){
              setOpen2(false);
            }
            
          };
        const [current, setCurrent]=React.useState(false)
        const handleCurrent = (props) =>{
         setCurrent(true) 
        }
  
const fileReader= new FileReader();
const [uploadLoading, setUploadLoading]=useState(false)
    // Helper function to encode ArrayBuffer to Base64
    const arrayBufferToBase64 = (buffer) => {
      let binary = '';
      const bytes = new Uint8Array(buffer);
      for (let i = 0; i < bytes.length; i++) {
        binary += String.fromCharCode(bytes[i]);
      }
      return btoa(binary);
    };

    const handleFileChange=async(event)=>{

      setUploadLoading(true)
        const acceptedFiles = event.target.files;
        console.log(acceptedFiles);
        const fileContents = {};
        for (const file of acceptedFiles) {
          const content = await file.arrayBuffer();
          const base64Content = await arrayBufferToBase64(content);
          fileContents[file.webkitRelativePath || file.path || file.name] = {
            content: base64Content,
          };
        }
        let resp
        try{
        resp=await uploadSangerFiles({ files: fileContents, pid: pid })
          // console.log(resp)
          if (resp?.data?.warnings.length>0){
           
              throw new Error('This file name already exists in your project.');
        
          }
        dispatch(showSnackbar(`Your files have been successfully uploaded.`, 'success'))
        setUploadLoading(false)
        }catch(err){

        dispatch(showSnackbar(`${err}`, 'error'))
        setUploadLoading(false)
      }
    }
    const dialogTheme=useTheme();
    const fullScreen = useMediaQuery(dialogTheme.breakpoints.down('md'));
    return (
      <ThemeProvider theme={theme}>
     <Fragment>
      
        <Card className=' justify-content-start align-content-end text-start flex-fill' style={{boxShadow:'none' }}>
 <Card.Header className=' pb-3'>
 <GlobalStyles styles={{p:{fontFamily:'poppins', textTransform:'none'}, button:{fontFamily:'poppins', textTransform:'none'}}}/>
            <div className='h5'>Import Sequences</div>
            <Typography style={{fontSize:'.95em'}} >Add DNA sequences to your project from several source options</Typography>
                
            
</Card.Header>
<Accordion>
<Card.Body className='mt-0 pt-0 px-3'>

            <Flex className='flex-wrap mt-0'>
          

                <ButtonGroup className='flex-wrap' style={{ gap: 8 }}>   
                    <Button style={{borderRadius:6, boxShadow:'none',  fontFamily:'poppins', textTransform:'none', flex:'auto'}}
            className="bg-primary text-base" 
  
      role={undefined}
      variant="contained"
  
      startIcon={<ManageSearch />} 
      onClick={handleClickOpen}
    >
    DNALC Trace Files
    </Button>
    <Button
     loading={uploadLoading|| sangerOther.status==='pending'}
     style={{borderRadius:6,boxShadow:'none', fontFamily:'poppins', textTransform:'none', flex:'auto'}}
     className="bg-primary text-base" 
      component="label"
      role={undefined}
      variant="contained"
      tabIndex={-1}
      startIcon={<CloudUploadIcon />}
    >
      Upload from device
      <VisuallyHiddenInput 
      type="file" 
      accept=".fasta,.fa,.txt,.abi,.ab1"
      onChange={handleFileChange}
      multiple
      />
    </Button>
    <Button
    loading={sangerOther.status==='pending'}
            style={{borderRadius:6, boxShadow:'none', fontFamily:'poppins', textTransform:'none', flex:'auto'}}
            className="bg-primary text-base" 
   
      role={undefined}
      variant="contained"
     
      startIcon={<Bookmark />}
      onClick={handleClickOpen2}
    >
      Sequence Collection
      
    </Button>
    {expand &&
   <>
  <PasteToggle ></PasteToggle>
  <GenBankToggle/>
  <BOLDToggle/>
 </>
  }

                </ButtonGroup>

            </Flex>
{expand &&
        <Box >
        <Collapse in={!!clickDisplay}>
{ clickDisplay==='paste' ? 
<PasteFiles></PasteFiles> :
clickDisplay==='genbank' ?
<GenBankDisplay></GenBankDisplay> :
clickDisplay==='boldsystems' ?
<BoldDisplay></BoldDisplay> :
<></>


}</Collapse></Box>}
            
<CustomToggle eventKey='1' ></CustomToggle>
              
              
                 </Card.Body>
                 </Accordion>

             <BootstrapDialog onClose={handleClose}
             
             maxWidth='lg'
             fullWidth
             fullScreen={fullScreen}
             aria-labelledby="customized-dialog-title"
             open={open}
             className='flex-fill'
             scroll='paper'>
<DialogTitle sx={{ fontFamily:'poppins' }} id="customized-dialog-title" >
<Stack>
  <div className='h5'>DNALC Trace Files</div>
<Typography style={{fontSize:'.8em'}} >Click on a project to view trace files</Typography>
   
</Stack>
             
            
</DialogTitle>
<IconButton
aria-label='close'
onClick={handleClose}
sx={{
  position: 'absolute',
  right: 8,
  top: 8,
  color: (theme) => theme.palette.grey[500],
}}>
<CloseOutlined></CloseOutlined>
</IconButton>
<DNALCGrid handleClose={handleClose}></DNALCGrid>

</BootstrapDialog>
<ImportFilesDialog
open={open2}
onClose={handleClose2}
fullScreen={fullScreen}
></ImportFilesDialog>
{/* <BootstrapDialog onClose={handleClose2}
maxWidth='xl'
fullWidth
fullScreen={fullScreen}
aria-labelledby="customized-dialog-title"
open={open2}
className='flex-fill'
scroll='paper'>
<DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title" >
Sequence Collection
</DialogTitle>
<IconButton
aria-label='close'
onClick={handleClose2}
sx={{
  position: 'absolute',
  right: 8,
  top: 8,
  color: (theme) => theme.palette.grey[500],
}}>
<CloseOutlined></CloseOutlined>
</IconButton>
<DialogContent>
<SavedSequences projectData={projectData}></SavedSequences>
</DialogContent>
<DialogActions >
  <Button onClick={handleClose2}
  sx={{mb:2}}
  >
Close
  </Button>
</DialogActions>
</BootstrapDialog> */}
        </Card>  
        </Fragment>
        </ThemeProvider>
    );
};

export default ImportFiles
