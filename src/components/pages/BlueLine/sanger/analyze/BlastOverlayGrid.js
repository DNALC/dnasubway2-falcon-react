import { Box, ButtonBase, DialogActions, DialogContent, Stack, styled, Typography } from "@mui/material";
import { blue } from "@mui/material/colors";
import { DataGridPro, GRID_CHECKBOX_SELECTION_FIELD, GridCheckIcon, gridClasses, GridToolbarContainer, useGridApiRef, GridToolbarColumnsButton } from "@mui/x-data-grid-pro";
import { useAppDispatch } from "app/hooks.ts";
import { ButtonTooltip } from "components/pages/ButtonTooltip";
import { selectProjectId, sequences } from "features/api/apiSlice.ts";
import { useUploadBlastMutation } from "features/api/blueSlice.ts";
import { showSnackbar } from "features/api/snackbarActions";

import React, { Fragment, useEffect, useMemo, useState } from "react";
import BlastInfo from "./BlastInfo";
import { InfoDrawer } from "components/pages/InfoDrawer";
import { CheckBox } from "@mui/icons-material";

const StyledGrid=styled(DataGridPro)(({theme})=>({
     '& .MuiTablePagination-displayedRows':{
    margin:0
  },
   [`& .${gridClasses.row}.even:not(.Mui-selected)`]:{
    backgroundColor:'rgba(0,0,0,0.04)',
    '&:hover':{
        backgroundColor:'rgba(0,0,0,0.10)',
        
    }
    },
    [`& .${gridClasses.row}.even`]:{
        '&.Mui-selected':{
        backgroundColor:'rgba(0, 57, 166, 0.12)',
        '&:hover':{
        backgroundColor:'rgba(0, 57, 166, 0.16)',

        }
    }
    },
    [`& .${gridClasses.row}:not(.Mui-selected)`]:{
        '&:hover':{
        backgroundColor:'rgba(0,0,0,0.06)'
    }
    },
    [`&.${gridClasses.cellCheckbox} span.Mui-disabled`]:{
        
             visibility:'hidden'

        

    }
    
  }))

export default function BlastOverlayGrid(props){
    const {handleOpen, blastResults, ...other}=props;
    const seqs=sequences()||[];   
    const pid=selectProjectId()
    
    const apiRef=useGridApiRef();
    const dispatch=useAppDispatch();
    const [uploadBlast, {...blastOther}]=useUploadBlastMutation();
    const inProject=seqs?.filter(seq=>seq.source==='hit').map((seq)=>(seq.display_name))
    const [rowSelectionModel, setRowSelectionModel]=useState([])
    const isSelectable=(params)=>{
      
        // console.log(params.row.accession)
       const matches= inProject.map((name)=>{
         return(name.includes(params.row.accession))
            
        })
        if (matches.includes(true)){
             return false 
        }
        return true
       
    }
const allDisabled=document.querySelectorAll('.MuiDataGrid-checkboxInput.Mui-disabled svg');
// console.log(allDisabled, 'console')
// console.log(CheckBox)
// useEffect(()=>{
//     if (allDisabled){

//         allDisabled.forEach((item)=>{
//     item.replaceWith(GridCheckIcon)
// })
//     }
// },
// [allDisabled]
// )

 const handleAdd=async()=>{
    console.log(rowSelectionModel)
    let resp
          try{
            resp = await uploadBlast({pid: pid, blast_result_ids: rowSelectionModel}).unwrap();
            dispatch(showSnackbar(resp.message,'success'))
          }catch(err){
            dispatch(showSnackbar(`Failed:${err}`,'error'))
          }
 }

    const columns=[
            {
                field:'bitscore',
                headerName:'Bit Score',
            },
              {
                field:'evalue',
                headerName:'E',
                width:50
                
            },
              {
                field:'details',
                headerName:'Details',
                flex:1,
                minWidth:300,
                renderCell:(params)=><DetailsCell {...params} handleOpen={handleOpen}/>
            },
            {
                field:'accession',
                headerName:'Accession #',
                minWidth:150,

            },
            {
                field:'length',
                headerName:'Aln. Length'
            },
            {
                field:'mismatches',
                headerName:'Mismatches'
            }
        ]
    
    return(
        <Fragment>

     <DialogContent sx={{
        paddingX:2,
        paddingY:1,
        display:'flex',
        flex: '1 1 auto',
        minHeight:'70dvh'
     }}>

     
        <Stack sx={{display:'flex', width:'100%', flex:'1 1 auto', }}>

        
        <StyledGrid
        rows={blastResults||[]}
        columns={columns}
        checkboxSelection
        disableColumnMenu
        //disableColumnSorting
         onRowSelectionModelChange={(newRowSelectionModel) => {
          setRowSelectionModel(newRowSelectionModel);
        }}
        disableColumnResize
        rowSelectionModel={rowSelectionModel}
        isRowSelectable={(params)=>isSelectable(params)}
        apiRef={apiRef}
        pagination
        autoPageSize
           getRowClassName={(params)=>
            params.indexRelativeToCurrentPage % 2 === 0 ? 'even':'odd'}
        // pageSizeOptions={[10]}
        initialState={{
             pinnedColumns:{
                left:[GRID_CHECKBOX_SELECTION_FIELD]
             }
        }}
        sx={{
            border:'none',
           
        }}
         slotProps={{
            pagination:{
                showFirstButton:true,
                showLastButton:true,
            },
           
        }}
        slots={{
            toolbar:CustomToolbar
        }}
        >

        </StyledGrid>
       
        </Stack>
        </DialogContent>
        <DialogActions
        sx={{
            px:2,
            pb:2
        }}
        >
             <ButtonTooltip
      
            enableConditions={true}
            conditionTest={rowSelectionModel.length>0}
            onClick={()=>handleAdd()}
            buttonProps={{
              loadingIndicator:'Adding...'
            }}
            tooltipProps={{
              title:'Select BLAST results to add'
            }}
            >
              Add to Project
            </ButtonTooltip>
        </DialogActions>
    </Fragment>
    )

}
function CustomToolbar(){
    return(
    <GridToolbarContainer sx={{ justifyContent: 'space-between' }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ width: '100%' }}>
        <GridToolbarColumnsButton />
        <InfoDrawer title="BLAST">
          <BlastInfo />
        </InfoDrawer>
      </Stack>
    </GridToolbarContainer>
    )
}
function ListCell(params){
    console.log(params)
    return(
        <Stack>
         
            <Typography variant='body1'>{params.row.bitscore}</Typography>
            <Typography variant='body1'>{params.row.evalue}</Typography>
            <Typography variant='body1'>{params.row.details}</Typography>


        </Stack>
    )
}
// function DetailPanelContent(){
//     return(

//     )
// }
function DetailsCell(params){
    const {handleOpen, ...other}=params;
    return(
        <ButtonBase
            focusVisibleClassName="process-focused"
            onClick={() => handleOpen(params.value)} // Pass the blast description
            sx={{
                textAlign:'start',
                color: blue, 
                fontWeight: 'bold', 
                textDecoration:'underline',
                width:'100%',

                    '&.Mui-focusVisible':{
                    
                    outline:`2px solid ${blue}`, 
                    }
            }}
            >
            <Typography 
            sx={{width:'100%',overflow:'hidden', textOverflow:'ellipsis'}}
            >
            {params.value}
            </Typography>
        </ButtonBase>
    )

}
