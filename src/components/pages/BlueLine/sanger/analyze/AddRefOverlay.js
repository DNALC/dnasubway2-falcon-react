
import { Box, Button, Chip, Dialog, DialogContent, IconButton, List, ListItem, ListItemButton, ListItemText, ListSubheader, Stack, ToggleButton, ToggleButtonGroup, Typography } from "@mui/material";
import React, { Fragment, useMemo, useState } from "react";
import { DrawerHeader } from "components/pages/user-dashboard/GridUserProjects/ProjectDrawer";
import { Add, Check, Close } from "@mui/icons-material";
import {  useGetRefsQuery } from "features/api/blueSlice.ts";
import { DataGridPro, useGridApiContext, useGridApiRef } from "@mui/x-data-grid-pro";
import { selectProjectId, sequences, useUploadReferenceSetMutation } from "features/api/apiSlice.ts";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";

function OverlayContainer(props){
    //const {children, anchor, width=320, onClose, ...other}=props;
    const {children, anchor, onClose, ...other}=props;
    return(
        <Dialog
        {...other}
         closeAfterTransition={false}
        autoFocus
        onClose={onClose}
        maxWidth='sm'
        fullWidth
        aria-labelledby="dialog-title"
        slotProps={{
            paper:{
                sx:{
                    fontFamily:'poppins',
                minHeight:'300px',
                overflow:'hidden'
                }
            }}}
        >
            {children}
        </Dialog>
    )
}

function OverlayContent(props){
    const {onClose}=props;
    return(
        <Fragment>
            <DialogContent>
                 <RefGrid/>
            </DialogContent>
        </Fragment>
        
    )

}
export function AddRefOverlay(props){
    const {onClose, ...other}=props;
    return(
        <OverlayContainer {...props}>
            <DrawerHeader>
                <Stack direction={'row'} sx={{ justifyContent:'space-between', width:'100%'}}>
                    <Typography variant="h6" id='dialog-title'>Add Reference Data</Typography>
                    <IconButton aria-label='close' onClick={onClose}><Close/></IconButton>
                </Stack>
              
            </DrawerHeader>
            <OverlayContent {...props}>

            </OverlayContent>
        </OverlayContainer>
    )
}
function getUniqueValues(arr){
    return [...new Set(arr)];
}
function RefGrid(){
  const apiRef=useGridApiRef();
    const {data, refetch}=useGetRefsQuery();
    const seqs=sequences();
    const pid=selectProjectId();
    const typeList=Object.entries(data).map(([key, value])=>{

        const child=value.map((value)=>({...value, type:key}))
        return(
        child
        
       
    )});
    const [uploadReferenceSet, {isLoading, error, isSuccess, isError}]=useUploadReferenceSetMutation();
    const dispatch=useAppDispatch()
    const handleAdd=async (id)=>{
        let resp
        try{
            resp=await uploadReferenceSet({pid:pid, reference_id:id}).unwrap();
            dispatch(showSnackbar('Reference data added to project.', 'success'))
        
        }catch(err){
            console.error(err)
        }
    }
    const fullList=typeList[0].concat(typeList[1])
    const finalList=fullList.map((item)=>{
        const inProject=seqs.some((seq)=>seq.source==='reference'&&seq.source_origin===item.id)
        return(
            {
                ...item,
                inProject:inProject
            }
        )
    });
    const [type, setType]=useState('All')
    const handleChange=(event, newType)=>{
        if (newType != null){
            setType(newType)
        }
    }
    const predefinedFilters=[
        {label:'All', filterModel:{items:[]}},
        ...getUniqueValues(finalList.map((item)=>(item.type))).map((item)=>({label:item, filterModel:{ items: [{ field: 'type', operator: 'contains', value: item }] }}))
    ]
   
    const columns=useMemo(
    ()=>[{
        field:'id',
        flex:1,
        renderCell:ListViewCell
    },{
        field:'type'

    }
]
)
function ListViewCell(params){
    return(
        <Stack direction={'row'} sx={{alignItems:'center', height:'100%'}}>
            
            <IconButton
            onClick={()=>handleAdd(params.row.id)}
            disabled={params.row.inProject}
            aria-label= {params.row.inProject ?
                'added to project':'add reference data to project'
            }
            >
                {params.row.inProject ?
                <Check/>:<Add/>
            }
            </IconButton>
            <Typography>
               {params.row.name}
               
            </Typography>
            <Chip label={params.row.type} size="small"></Chip>
        </Stack>
    )
}

const listColDef={
    field:'listColumn',
    renderCell:ListViewCell,
    
}
    return(
       <Stack gap={1}>
        {/* <ToggleButtonGroup
        value={type}
        exclusive
        onChange={handleChange}
        aria-label="project type"

        >
        <ToggleButton value='all'>All Types</ToggleButton>
        <ToggleButton value='COI'>COI (Animals)</ToggleButton>
        <ToggleButton value='rbcL'>rbcL (Plants)</ToggleButton>
        </ToggleButtonGroup>
        <List>
{fullList.map((item, index)=><ListItemButton key={item.id}>{item.name}</ListItemButton>)}
        </List> */}
            <Stack direction={'row'}>
                <ToggleButtonGroup
                exclusive
                value={type}

                >
                {predefinedFilters.map(({label, filterModel}, index)=>{
                    return(
                        <ToggleButton
                        key={label}
                        value={label}
                        onClick={()=>{apiRef.current.setFilterModel(filterModel);
                            setType(label)
                        }}>
                            {label}
                        </ToggleButton>
                    );
                })}
</ToggleButtonGroup>
            </Stack>
        <div style={{width:'100%', display:'flex', flexDirection:'column', height:'400px'}}>

        <DataGridPro
        hideFooter
        apiRef={apiRef}
        rows={finalList}
        rowHeight={45}
        rowSelection={false}
        unstable_listView={true}
        unstable_listColumn={listColDef}
        columns={columns}
        ></DataGridPro>
        </div>
       </Stack> 
    )
}


function RefListItem(props){
    const {value, name, ...other}=props
    return(
        <ListItem
        key={value}>
            <ListItemButton>
                <IconButton aria-label='add to project'>
                    <Add/>
                </IconButton>
                <ListItemText>{name}</ListItemText>
            </ListItemButton>

        </ListItem> 
    )
   
}