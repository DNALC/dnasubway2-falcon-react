import React, { Fragment, useState } from "react";
//import { useEffect } from "react";
import { DrawerHeader, ProjectDrawer } from "./ProjectDrawer";
//import { IconButton, InputBase, TextField, styled } from "@mui/material";
import { Box, Button, Input, Stack, Typography } from "@mui/material";

//import { Delete, Public, PublicOff } from "@mui/icons-material";
import { Edit, Save } from "@mui/icons-material";
//import { ProjectIcon } from "./ProjectIcon";
import { PROJECT_TYPE_ICON } from "./ProjectIcon";
//import SelectLabel from "../../BlueLine/components/SelectLabel";
import { formatDate } from "./DateFormatter";
//import { blue } from "../../BlueLine/components/Colors";
/*const CustomInput=styled(TextField)`
& .MuiInputBase-root-MuiInput-root.Mui-disabled {
WebkitTextFillColor:'black'
opacity:'1'
}
`;*/
function DrawerContent(props){
    const {params, onDescriptionChange, onTitleChange, onStatusChange, onClose}=props;
    const [description, setDescription] = useState(params.row.description || '');
    const [title, setTitle] =useState(params.row.title || '');
    const [status, setStatus]=useState(params.row.public || '');
    // const avatarProps = stringAvatar(params.row.createdBy);
    const [editState, setEditState] = useState(false)
    const [titleEdit, setTitleEdit] = useState(false)

  const handleDescSave = (event) => {
  
        onDescriptionChange(params.row.id, description);
        setEditState(!editState)
    
  };
  const handleClose = (event)=>{
    onClose(event);
  }
  const handleTitleSave=(event)=>{
    
      onTitleChange(params.row.id, title);
      setTitleEdit(!titleEdit)
  }
  const handleStatus=(event)=>{
    status==='Public'?setStatus('Private'):setStatus('Public');
    onStatusChange(params.row.id, status);
   
    
  }
 
const typeDescription=PROJECT_TYPE_ICON[params.row.type]

  return(
    <Fragment>
     
           <DrawerHeader>
           <Typography variant='h6'>Project Details</Typography>
            <Button
            variant="text"
            onClick={handleClose}
            sx={{
                flexShrink: 0,
                ml: 'auto',
                mr: -1,
              }}
            >
            Close
            </Button>
        
           </DrawerHeader>
        <Stack p={2} gap={1}>
               
             <Stack gap={3}>
                <Stack>
                  <Stack direction={'row'} justifyContent={'space-between'}>
                <Typography variant="body2" id='title' alignContent='center'>Title</Typography>
                <Button
                startIcon={titleEdit?<Save/>:<Edit/>}
               onClick={handleTitleSave}
               size='small'
               sx={{color:typeDescription.color}}
               
                >
                    {titleEdit ?
                   'Save':'Edit'
                }
                  
                </Button>
                </Stack>
                {titleEdit? <Input
                  sx={{ fontSize:'0.875rem', fontWeight:500}}
                  size='small'
                  autoFocus
                  aria-labelledby="title"
                  variant='standard'
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
              
                >

                  </Input>:
                   <Typography fontWeight={500}  gutterBottom variant="body2" flexWrap={'wrap'} sx={{paddingTop:'1px'}}>{title}</Typography>
                  }
              
                </Stack>
                <Stack>
            <Stack direction={'row'}justifyContent={'space-between'}>
              <Typography alignContent='center' variant="body2">
             
              Description 

              </Typography>
              <Button
                startIcon={editState?<Save/>:<Edit/>}
               onClick={handleDescSave}
               size='small'
               sx={{color:typeDescription.color}}
               
                >
                    {editState ?
                   'Save':'Edit'
                }
                  
                </Button>
              {/* <IconButton size="small"> 
                <Edit/>
              </IconButton> */}
             
              </Stack>
              {editState? <Input
                  sx={{ fontSize:'0.875rem', fontWeight:500}}
                  size='small'
                  autoFocus
                 aria-labelledby="description"
                  multiline
                  maxRows={4}
                  variant='standard'
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                
                >

                  </Input>:
                   <Typography gutterBottom fontWeight={500} variant="body2" flexWrap={'wrap'} sx={{paddingTop:'1px'}}>{description}</Typography>
                  }
             
            
            </Stack>
            <Stack>
            <Typography variant="body2" pb={1}>Project Type</Typography>
            <Typography variant="body2" fontWeight={500} >
                {params.row.type} Line: {typeDescription.description}
            </Typography>
            <Typography fontWeight={500} textTransform={'capitalize'}  variant='body2'>
                {params.row.seqType} Sequencing
            </Typography>
            </Stack>
            <Stack direction={'row'} rowGap={3} columnGap={6}>
            <Stack>
            <Typography variant="body2" pb={1}>Date Created</Typography>
            <Typography variant="body2" fontWeight={500}>
            {formatDate(params.row.date)}
            </Typography>
            </Stack>
            <Stack><Typography variant="body2" pb={1}>Owner</Typography>
            <Typography variant="body2" fontWeight={500}>
                Owner Username
            </Typography>
           
            </Stack>
        
            </Stack>
            <Stack>
             <Typography variant="body2" pb={1}>Share Status</Typography>
            <Typography variant="body2" fontWeight={500}>
               
                {status}
                 

            </Typography>
            <Box>
            <Button
            size='small'
            sx={{p:0, mt:1}}
            // startIcon={status==='Public'?<PublicOff/>:<Public/>}
            onClick={handleStatus}
            >
                Change to {status==='Public'?'Private':'Public'}
            </Button>
            </Box>
            </Stack>
            
        </Stack>
        </Stack>
      
    </Fragment>
  )
}

export function DetailsDrawer(props){
    const { params, listView, onDescriptionChange, onTitleChange, onStatusChange, onClose, ...other } = props;
    return(
        <ProjectDrawer
            anchor={listView ? 'bottom' : 'right'}
            width={'50%'}
            onClose={onClose}
            {...other}
        >
            {params && (
                <DrawerContent
                params={params}
                onDescriptionChange={onDescriptionChange}
                onStatusChange={onStatusChange}
                onTitleChange={onTitleChange}
                onClose={onClose}
                />
            )
            
            }
        </ProjectDrawer>
    )
}
