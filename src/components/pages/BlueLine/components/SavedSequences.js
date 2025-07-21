import React, { useEffect, useState } from "react";
import Box from '@mui/material/Box';
import { DataGridPro, GridToolbarColumnsButton, GridToolbarContainer, GridToolbarFilterButton, GridToolbarQuickFilter, gridClasses, useGridApiRef, useGridApiContext } from '@mui/x-data-grid-pro';
import { Stack, Typography } from "@mui/material";
import { useGetSequenceRepoQuery } from "features/api/apiSlice.ts";

const columns=[
  {
    field:'id',
    headerName:'Sequence Collection',
    display:'flex',
    flex:1,
    renderCell:(params)=><CustomCell {...params}></CustomCell>
  },
  { field: 'date', headerName:'Date' },
  { field:'title', headerName:'Title' },
]
/*

const rows=[
    {id:'1', date:'2024-08-02', title:'DS-LCMT_F_R_C07'},
    {id:'2', date:'2024-08-01', title:'SRH-001-M13F_A09'},
    {id:'3', date:'2024-07-31', title:'1-M13F_A07'}

]*/

function CustomCell(props) {
  return (
    <Stack> 
      <Typography>
        {props.row.title}
      </Typography>
      <Typography variant="caption">
        {props.row.date}
      </Typography>
    </Stack>
  );
}
function CustomToolBar(){
    return(
        <GridToolbarContainer> 
            <GridToolbarFilterButton/>
            <GridToolbarColumnsButton/>
            <GridToolbarQuickFilter/>       
        </GridToolbarContainer>
    );
}
export default function SavedSequences(props){
  const { uid, pid, selectedIds, setSelectedIds} = props;
  const apiRef = useGridApiRef();
  const { data: sequenceFiles = [], isLoading, isError } = useGetSequenceRepoQuery({ user_id: uid });
  const rows = sequenceFiles.map(item => ({
    title: item.name,
    date: new Date(item.created).toLocaleString('en-us', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }),
    id: item.datafile_id,
  }));
  const [display, setDisplay] = useState('');
  const handleRowClick= (params) => {
    setDisplay(params.row.id)
  };
  const handleSelectionChange = (ids) => {
    setSelectedIds(ids);
  };  
  return(
    <Box sx={{ height:'auto', width: '100%' }}>
      <DataGridPro
        apiRef={apiRef}
        rows={rows}
        loading={isLoading}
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
          }
        }}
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
          [`& .${gridClasses.columnHeader}:focus, & .${gridClasses.columnHeader}:focus-within`]: {
            outline: 'none',
          },
        }}
      />
      {/* {display} */}
    </Box>
  );
}
