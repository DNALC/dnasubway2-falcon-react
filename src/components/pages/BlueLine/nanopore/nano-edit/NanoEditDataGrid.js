import { DataGridPro,  gridClasses, GridActionsCellItem, selectedGridRowsSelector, useGridApiRef, useGridSelector } from "@mui/x-data-grid-pro";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { NanoEditListCell } from "./NanoEditListCell";
import { Box, Button, IconButton, styled, Tooltip, useMediaQuery, useTheme } from "@mui/material";
import { NanoEditToolbar } from "./NanoEditToolbar";
import { postData } from "components/pages/FetchData";
import { Loop, NotStarted, NotStartedOutlined, OpenInNew, PlayCircleOutline, TaskAlt } from "@mui/icons-material";
import { blue, darkBlue } from "../../components/Colors";
import { NanoDetailsDrawer } from "./NanoDetailsDrawer";



const StyledGrid=styled(DataGridPro)(({theme})=>({
   [`& .${gridClasses.row}.even`]:{
    backgroundColor:'rgba(0,0,0,0.04)',
    '&:hover':{
        backgroundColor:'rgba(0,0,0,0.04)'
    }
    },
    [`& .${gridClasses.row}`]:{
        '&:hover':{
        backgroundColor:'rgba(0,0,0,0.00)'
    }
    }
    
  }))
export function NanoEditDataGrid({projectData}){
    const theme= useTheme();
    const isBelowMd=useMediaQuery(theme.breakpoints.down('md'));
    const isListView=isBelowMd;

    const apiRef=useGridApiRef();
    const [loading, setLoading]=useState(false);
    const [data, setData]= useState([]);
    const [rowSelectionModel, setRowSelectionModel] =useState([]);
    const [viewer, setViewer]=useState('');
    useEffect(()=>{
        if (projectData?.project?.nanopore_sequences){
            const mappedSeqs=projectData?.project?.nanopore_sequences.map((item)=>({
                id: item.nanopore_sequence_id,
                name: item.name,
                sample: item.sample,
                fastpRun: item.fastp_run,
                fastpResult: item.fastp_result,
                medakaRun: item.medaka_run,
                medakaResult: item.medaka_result,
                porechopRun: item.porechop_run,
                porechopResult: item.porechop_result,
                fastpStatus: 
                    item.fastp_result
                    ? 'done'
                    : item.fastp_run ? 'running'
                    : 'not run',
                porechopStatus: 
                    item.porechop_result
                    ? 'done'
                    : item.porechop_run ? 'running'
                    : 'not run',
                medakaStatus: 
                    item.medaka_result
                    ? 'done'
                    : item.medaka_run ? 'running'
                    : 'not run'

            }))
            setData(mappedSeqs);
            setLoading(false)
        }
    },[projectData]);

   const [overlayState, setOverlayState]=useState({
    overlay:null,
    viewer:null,
    params:null
   })

   const handleCloseOverlay=(event, reason)=>{
    if ( reason!=='backdropClick'){
        setOverlayState({ overlay: null, viewer:null , params: null });
    }
    
   }

const handleFastp=(id)=>()=>{
    
    postData("run_fastp", {"pid": projectData.project.id, "nanopore_sequence_id":id })
      
}
const handlePorechop=(id)=>()=>{
    
    postData("run_porechop", {"pid": projectData.project.id, "nanopore_sequence_id":id })
      
}
const handleMedaka=(id)=>()=>{
    
    postData("run_medaka", {"pid": projectData.project.id, "nanopore_sequence_id":id })
      
}
    const columns=useMemo(
        ()=>[
        {
            field:'name',
            headerName:'Sequence',
            display:'flex',
            flex:1
          
        },
        // {
        //     field:'fastpRun',
        //     headerName:'FP',
        //     type:'boolean',
        //      width:40
        // },
        // {
        //     field:'porechopRun',
        //     headerName:'PC',
        //     type:'boolean',
        //     width:40
        // },
        // {
        //     field:'medakaRun',
        //     headerName:'MK',
        //     type:'boolean',
        //     width:40
        // },
        {
            field:'fastpStatus',
            headerName:'FP',
            type:'actions',
            width:40,
            getActions:(params)=>{
                
                if (params.row.fastpStatus=== 'not run'){
                    return[ 
                        <GridActionsCellItem
                        label='Run Fastp'
                        color="info"
                        icon={<Tooltip 
                            title='Run Fastp'
                            slotProps={{
                                popper: {
                                  modifiers: [
                                    {
                                      name: 'offset',
                                      options: {
                                        offset: [0, -14],
                                      },
                                    },
                                  ],
                                },
                              }}
                            ><NotStartedOutlined/></Tooltip>}
                        onClick={handleFastp(params.id)}
                        />                            
                ]
                   
                }
                else if (params.row.fastpStatus=== 'running'){
                    return[
                        <GridActionsCellItem
                        color="primary"
                        label='Running'
                        icon={<Tooltip title='Running'><Loop/></Tooltip>}
                        />     
                          
                        
                    ]
                }
                else{
                    return[
                        <GridActionsCellItem
                        label='View'
                        color="success"
                        icon={<Tooltip title='View Fastp'><OpenInNew/></Tooltip>} 
                        onClick={()=>{setOverlayState({overlay:'details',viewer:'fastp', params:params})}}
                        />   
                       
                      
                    ]
                }
            }

        },
        {
            field:'porechopStatus',
            headerName:'PC',
            type:'actions',
            width:40,
            getActions:(params)=>{
                
                if (params.row.porechopStatus=== 'not run'){
                    return[ 
                        <GridActionsCellItem
                        label='Run Porechop'
                        color="info"
                        icon={<Tooltip title='Run Porechop'><NotStartedOutlined/></Tooltip>}
                        onClick={handlePorechop(params.id)}
                        disabled={!params.row.fastpResult}
                        />                            
                ]
                   
                }
                else if (params.row.porechopStatus=== 'running'){
                    return[
                        <GridActionsCellItem
                        color="primary"
                        label='Running'
                        icon={<Tooltip title='Running'><Loop/></Tooltip>}
                        />       
                        
                    ]
                }
                else{
                    return[
                        <GridActionsCellItem
                        label='View Porechop'
                        color='success'
                        icon={<Tooltip title='View Porechop'><OpenInNew/></Tooltip>} 
                        onClick={()=>{setOverlayState({overlay:'details', viewer:'porechop', params:params})}}
                        />   
                       
                      
                    ]
                }
            }

        },
        {
            field:'medakaStatus',
            headerName:'MK',
            type:'actions',
            width:40,
            getActions:(params)=>{
                
                if (params.row.medakaStatus=== 'not run'){
                    return[ 
                        <GridActionsCellItem
                        label='Run Medaka'
                        color='info'
                        icon={<Tooltip title='Run Medaka'><NotStartedOutlined/></Tooltip>}
                        onClick={handleMedaka(params.id)}
                        disabled={!params.row.porechopResult}
                        />                            
                ]
                   
                }
                else if (params.row.medakaStatus=== 'running'){
                    return[
                        <GridActionsCellItem
                        color="primary"
                        label='Running'
                        icon={<Tooltip title='Running'><Loop/></Tooltip>}
                        />     
                        
                    ]
                }
                else{
                    return[
                        
                        <GridActionsCellItem
                        label='View Medaka'
                        color="success"
                        icon={<Tooltip title='View Medaka'><OpenInNew/></Tooltip>} 
                        onClick={()=>{setOverlayState({overlay:'details',viewer:'medaka', params:params})}}
                        />   
                       
                      
                    ]
                }
            }

        },
        // {
        //     type:'actions',
        //     field:'actions',
        //     resizable:false, 
        //     hideable:false,
        //     key:0,
        //     getActions: (params)=>{
              
        //         if (params.row.fastpResult && !params.row.porechopResult){
        //         return[
        //             <GridActionsCellItem
        //             label="View Fastp"
        //             showInMenu
                    
        //             />,
        //             <GridActionsCellItem
        //             label="Run Porechop"
        //             showInMenu
        //             closeMenuOnClick={false}
        //             onClick={handlePorechop(params.id)}
        //             />,
        //             <GridActionsCellItem
        //             label="Run Medaka"
        //             onClick={handleMedaka(params.id)}
        //             showInMenu
        //             disabled
        //             />
        //         ]}
        //         if (params.row.porechopResult && !params.row.medakaResult){
        //             return[
        //             <GridActionsCellItem
        //             label="View Fastp"
        //             showInMenu
                    
        //             />,
        //             <GridActionsCellItem
        //             label="View Porechop"
        //             showInMenu
        //             />,
        //             <GridActionsCellItem
        //             label="Run Medaka"
        //             onClick={handleMedaka(params.id)}
        //             showInMenu
        //             closeMenuOnClick={false}
        //             />

        //         ]
        //         }
        //         if (params.row.medakaResult){
        //             return[
        //                 <GridActionsCellItem
        //                 label="View Fastp"
        //                 showInMenu
                        
        //                 />,
        //             <GridActionsCellItem
        //             label="View Porechop"
        //             showInMenu
        //             />,
        //             <GridActionsCellItem
        //             label='View Medaka'
        //             showInMenu
        //             />
        //         ]
        //         }
        //         return[
        //             <GridActionsCellItem
        //             label='Run Fastp'
        //             onClick={handleFastp(params.id)}
        //             closeMenuOnClick={false}
        //             showInMenu
        //             />,
        //             <GridActionsCellItem
        //             label="Run Porechop"
        //             showInMenu
        //             closeMenuOnClick={false}
        //             onClick={handlePorechop(params.id)}
        //             disabled
        //             />,
        //             <GridActionsCellItem
        //             label="Run Medaka"
        //             onClick={handleMedaka(params.id)}
        //             showInMenu
        //             disabled
        //             />
        //         ]
        //     }
        // },
        
        
        

        ],
        [apiRef]
      

    );
    
    const listColDef=useMemo(()=>({
        field:'listCell',
        renderCell:(params)=>(
            <NanoEditListCell {...params}/>
            
        )
    }))

    return(
        
        <Box sx={{height:'500px', backgroundColor:'white', borderRadius:2, paddingY:2}}>
            <StyledGrid
     
        apiRef={apiRef}
        
          rows={data}
          columns={columns}
          loading={loading}
        //  unstable_listView
        //  unstable_listColumn={listColDef}
        disableColumnMenu
        disableColumnSorting
        disableRowSelectionOnClick
        hideFooter
        // isRowSelectable={(params)=>!params.row.medakaResult}
        //   rowHeight={44}
        //   checkboxSelection
        //   onRowSelectionModelChange={(newRowSelectionModel)=>{
        //     setRowSelectionModel(newRowSelectionModel)
        //   }}
        //   rowSelectionModel={rowSelectionModel}
         autoPageSize
         slots={{toolbar: NanoEditToolbar}}
         slotProps={{
            toolbar:{
                projectData:projectData
            },
        
            
         }}
         getRowClassName={(params)=>
            params.indexRelativeToCurrentPage % 2 === 0 ? 'even':'odd'
         }
         sx={{
            
            fontFamily:'poppins',
            border: 0,
            borderRadius: 0,
            [`& .${gridClasses.cell}`]: { display: 'flex', alignItems: 'center' },
            [`&.${gridClasses['root--densityCompact']} .${gridClasses.cell}`]: {
                py: 1,
            },
            [`&.${gridClasses['root--densityStandard']} .${gridClasses.cell}`]: {
                py: 1.5,
            },
            [`&.${gridClasses['root--densityComfortable']} .${gridClasses.cell}`]: {
                py: 2,
            },
         }}
          
        />
        <NanoDetailsDrawer
       
        open={overlayState.overlay==='details'}
        params={overlayState.params}
        selectedId={overlayState.params?.id}
        viewer={overlayState.viewer}
        listView={isListView}
        onClose={handleCloseOverlay}
        >

        </NanoDetailsDrawer>
        </Box>
      

    )
}