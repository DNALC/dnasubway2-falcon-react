import React, { useEffect, useState } from "react";
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { DataGridPro, GridToolbar, gridClasses, GridToolbarColumnsButton, GridToolbarContainer, GridToolbarExport, GridToolbarFilterButton, GridToolbarQuickFilter, useGridApiRef, useGridApiContext } from '@mui/x-data-grid-pro';
import { getData, postData } from "components/pages/FetchData";
import { Stack, Typography } from "@mui/material";
import { useLoaderData } from "react-router-dom";

const columns=[

    {field:'id', headerName:'Sequence Collection',
      display:'flex',
      flex:1,
      renderCell:(params)=><CustomCell {...params}></CustomCell>
    },
    {field: 'date', headerName:'Date'},
    {field:'title', headerName:'Title'},
    

]


const rows=[
    {id:'1', date:'2024-08-02', title:'DS-LCMT_F_R_C07'},
    {id:'2', date:'2024-08-01', title:'SRH-001-M13F_A09'},
    {id:'3', date:'2024-07-31', title:'1-M13F_A07'}

]

function CustomCell(props){
 const {...params}=props
  const apiRef=useGridApiContext();
  console.log(props)
  return(
    <Stack>
     
      <Typography>
        {props.row.title}
      </Typography>
      <Typography variant="caption">
        {props.row.date}
      </Typography>
    </Stack>
  )
}
function CustomToolBar(){
    return(
        <GridToolbarContainer> 
            <GridToolbarFilterButton/>
            <GridToolbarColumnsButton/>
            <GridToolbarQuickFilter/>
           
        </GridToolbarContainer>
    )
}
export default function SavedSequences(props){
  
  const {projectData, uid, pid, selectedIds, setSelectedIds, ...other}=props
  const [sequenceRepositoryFiles, setSequenceRepositoryFiles] = useState(null);
  const [selectedDataFiles, setSelectedDataFiles] = useState([]);
  const apiRef=useGridApiRef()
  useEffect(() => {
    const fetchData = async () => {
      const sequenceFiles = await getData("get_sequence_repository_datafiles", {"user_id": uid});
      const dataFiles = sequenceFiles["sequence_repository_datafiles"];
      setSequenceRepositoryFiles(dataFiles.map(item => ({
        title: item.name,
        date: new Date(item.created).toLocaleString('en-us', {year: 'numeric', month: 'short', day: 'numeric'}),
        id: item.datafile_id
      })));
    }
    fetchData(); 
  }, []);
    const [display, setDisplay] = useState('');
    const handleRowClick= (params) => {
        setDisplay(params.row.id)
    };
    const handleSelectionChange = (ids) => {
      setSelectedDataFiles(ids);
      setSelectedIds(ids);
    };
    const handleDuplicateSequences = () => {
      postData("duplicate_datafiles", {"datafile_id": selectedDataFiles, "pid": pid});
    };
    
    return(
<Box sx={{ height:'auto', width: '100%' }}>
    <DataGridPro
    apiRef={apiRef}
    rows={sequenceRepositoryFiles || rows}
    columns={columns}
    initialState={{
        filter: {
          filterModel: {
            items: [],
            quickFilterExcludeHiddenColumns:false
           
          },
        },
        columns:{
          columnVisibilityModel:{
            title:false,
            date:false,
          }
        }
      }}
      checkboxSelection
      disableColumnResize
     disableColumnFilter
     disableColumnMenu
     disableColumnSelector
      disableDensitySelector
      onRowClick={handleRowClick}
      hideFooter
      onRowSelectionModelChange={handleSelectionChange}
      rowSelectionModel={selectedIds}
      slots={{ toolbar: CustomToolBar }}
     
      slotProps={{
        toolbar: {
          showQuickFilter: true,
        },}}
        sx={{ 
          fontFamily:'poppins',
          border:0,
          borderRadius:0, 
          [`& .${gridClasses.row}`]:{
            minHeight:'36px'
          },
          
          [`& .${gridClasses.cell}:focus, & .${gridClasses.cell}:focus-within`]: {
            outline: 'none',
          },
          [`& .${gridClasses.columnHeader}:focus, & .${gridClasses.columnHeader}:focus-within`]:
            {
              outline: 'none',
            },}}
    ></DataGridPro>
    {/* {display} */}
   
</Box>
    );
}