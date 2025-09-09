import { Stack, useMediaQuery } from "@mui/material";
//import { Fragment } from "react";
import { useMemo, useState } from "react";
import { useLoaderData } from "react-router-dom";
import SequencesGridList from "./SequencesGridList";
//import { GridActionsCell } from "@mui/x-data-grid-pro";
import { DataGridPro, GridActionsCellItem } from "@mui/x-data-grid-pro";
import SequenceDetailsDrawer from "./SequenceDetailsDrawer";
import { Info } from "@mui/icons-material";
import { api } from "features/api/apiSlice.ts";




export default function SequencesGrid(){
    
   
    const sequences=api?.endpoints?.getSequenceRepo?.useQueryState()?.data||[];
    
    const data=sequences?.map((item)=>({
        id:item.datafile_id,
        name: item.name, 
        owner: item.username,
        is_public: item.is_public,
        associated_abi:item.associated_abi,
        can_export:item.can_export && (item.rbcL_primer_valid || item.invertebrate_primer_valid || item.vertebrate_primer_valid	|| item.echinoderm_primer_valid),
        specimen_id:item.specimen_id,
        rbcL_primer_valid: item.rbcL_primer_valid,
        invertebrate_primer_valid: item.invertebrate_primer_valid,
        vertebrate_primer_valid: item.vertebrate_primer_valid,
        echinoderm_primer_valid: item.echinoderm_primer_valid,
        fileType:'File',
        status: item.is_public ? 'Public' : 'Private',
        date:new Date(item.created).toLocaleString('en-us', {year: 'numeric', month: 'short', day: 'numeric'}),
        description:'No Description',
        metadata:item.specimen
    }))?.reverse()

    const isBelowMd=useMediaQuery((theme)=>theme.breakpoints.down('md'));
        
    const [overlayState, setOverlayState] =useState({
    overlay: null,
    params: null,
    });

    const handleCloseOverlay = () => {
    setOverlayState({ overlay: null, params: null });
    };

    const columns=useMemo(
        ()=>[{
            field:'id',
            headerName:''
        },
        
        {
            field:'name',
            headerName:'Sequence Name',
            flex:1,
            minWidth:128,

            renderCell:(params)=>{
                <SequencesGridList {...params}/>
            }
        },
        {
            type:'actions',
            field: 'actions',
            resizable: false,
            hideable:false,
           width:50,
           
            getActions: (params) => {
                return[
                    <GridActionsCellItem
                   label='More Details'
                     icon={<Info fontSize="small"/>}
                    onClick={()=>{
                        setOverlayState({overlay:'details', params});
                    }}
                    />

                ];
            }
        }

    ], []
    )
    // const listColDef=useMemo(
    //     ()=>({
    //         field:'listCell',
    //         renderCell:(params)=>(
                
    //         )
    //     })
    // )
    return(
        
            <Stack display={'flex'} flexDirection={'column'}>  
                <div style={{display:'flex', flexDirection:'column', height:'100%'}}>  
                <DataGridPro
                
                disableDensitySelector
                disableColumnFilter
                disableColumnPinning
                disableColumnMenu
                disableColumnResize
                rows={data}
                columns={columns}
                rowSelection={false}
                hideFooter={true}
                // onRowClick={(params)=>{
                //     setOverlayState({overlay:'details', params:params});
                // }}
                initialState={{
                    // sorting:{
                    //     sortModel:[{field:'id', sort:'desc'}]
                    // },
                    columns:{
                        columnVisibilityModel:{
                            id:false
                        }
                        
                    }
                }}
                sx={{
                    fontFamily:'poppins',
                    border:0,
                    borderRadius:0, 
                    // [`& .${gridClasses.row}`]:{
                    //     minHeight:'36px'
                    // }
                    
                }}
                /></div> 
                <SequenceDetailsDrawer
               open={overlayState.overlay === 'details'}
               params={overlayState.params}
               listView={isBelowMd}
               onClose={handleCloseOverlay}
               
                
                /> 
            </Stack>
        
    )
}
