import React, { Fragment, useState } from "react";
import { DrawerHeader, ProjectDrawer } from "../GridUserProjects/ProjectDrawer";
import { Box, Button, Collapse, Divider, Stack, Typography } from "@mui/material";
//import { Add } from "@mui/icons-material";
import { Icon } from "components/pages/Icons";


function DrawerContent(props){
    //const {params, ...other}=props;
    const {params} = props;
    const [expanded, setExpanded]=useState(false)
    const [icon, setIcon]=useState("more")
    const handleClose = (event)=>{
        props.onClose(event);
      }
      const handleExpand=()=>{
        setExpanded((prev)=>!prev);
        if (expanded){
             setIcon('more')
        }else{
            setIcon('less')
        }
       

      };
      //const array=Object.entries(params.row)
        console.log(params.row.metadata)
    return(
        <Fragment>
            <DrawerHeader>
                <Typography variant='h6'>Sequence Details</Typography>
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

            <Stack gap={1} p={2}>
             
                {/* {params && array.map((item)=>(
                    <Stack>
                        <Typography fontWeight={500} textTransform={'capitalize'}>{item[0]}</Typography>
                        <Typography flexWrap={'wrap'} sx={{wordBreak:'break-all'}}>{item[1]}</Typography>
                    </Stack>
                ))} */}
                  <Stack>
                        <Typography fontWeight={500} textTransform={'capitalize'}>Name</Typography>
                        <Typography flexWrap={'wrap'} sx={{wordBreak:'break-all'}}>{params.row.name}</Typography>
                    </Stack>
                    <Stack>
                        <Typography fontWeight={500} textTransform={'capitalize'}>Description</Typography>
                        <Typography flexWrap={'wrap'} sx={{wordBreak:'break-all'}}>{params.row.description}</Typography>
                    </Stack>
                    <Stack>
                        <Typography fontWeight={500} textTransform={'capitalize'}>Date</Typography>
                        <Typography flexWrap={'wrap'} sx={{wordBreak:'break-all'}}>{params.row.date}</Typography>
                    </Stack>
                    <Stack>
                        <Typography fontWeight={500} textTransform={'capitalize'}>Owner</Typography>
                        <Typography flexWrap={'wrap'} sx={{wordBreak:'break-all'}}>{params.row.owner}</Typography>
                    </Stack>
                    
            </Stack>
            <Divider></Divider>
            <Box margin={1}>
                    <Button
                    endIcon={<Icon icon={icon}/>}
                    onClick={handleExpand}
                    >
                       Metadata Details
                    </Button>
                    </Box>
                    <Collapse
                    in={expanded}
                    >
                        <Stack direction={'row'} p={1} flexWrap={'wrap'} gap={2}>
                            
                    {params && Object.entries(params.row.metadata).map((item, index)=>{
                        return(
                          <Stack key={index} direction={'column'} width={'200px'} flex={'auto'} flexGrow={0}>
                            <Typography fontWeight={500} textTransform={'capitalize'}>{item[0].replace(/_/g, " ")}</Typography>
                            <Typography flexWrap={'wrap'} sx={{wordBreak:'break-all'}}>{item[1]||'none'}</Typography>
                          </Stack>
                          )
                    })}
                    </Stack>
                    </Collapse>
        </Fragment>
    )

}
export default function SequenceDetailsDrawer(props){
    const {listView,  ...other}=props;

    return(
        <ProjectDrawer
        anchor={listView ? 'bottom' : 'right'}
        width={'50%'}
        onClose={props.onClose}

        {...other}
        >
            {props.params &&
                <DrawerContent
                {...other}
                />  
             }
        </ProjectDrawer>
    )
}
