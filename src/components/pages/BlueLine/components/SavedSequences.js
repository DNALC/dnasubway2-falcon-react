import React from "react";
import Box from '@mui/material/Box';
import { DataGridPro, GridToolbar, gridClasses, GridToolbarColumnsButton, GridToolbarContainer, GridToolbarExport, GridToolbarFilterButton, GridToolbarQuickFilter, useGridApiRef } from '@mui/x-data-grid-pro';

const columns=[

    {field:'id', headerName:'ID'},
    {field: 'date', headerName:'Date'},
    {field:'title', headerName:'Title'},
    

]


const rows=[
    {id:'1', date:'2024-08-02', title:'DS-LCMT_F_R_C07'},
    {id:'2', date:'2024-08-01', title:'SRH-001-M13F_A09'},
    {id:'3', date:'2024-07-31', title:'1-M13F_A07'}

]
function CustomToolBar(){
    return(
        <GridToolbarContainer> 
            <GridToolbarFilterButton/>
            <GridToolbarColumnsButton/>
            <GridToolbarQuickFilter/>
           
        </GridToolbarContainer>
    )
}
export default function SavedSequences(){
    const [display, setDisplay] = React.useState('');
    const handleRowClick= (params) => {
        setDisplay(params.row.id)
    }
    
    return(
<Box sx={{ height:'auto', width: '100%' }}>
    <DataGridPro
    rows={rows}
    columns={columns}
    initialState={{
        filter: {
          filterModel: {
            items: [],
           
          },
        },
      }}
      checkboxSelection
      autosizeOnMount
      density="compact"
      disableDensitySelector
      onRowClick={handleRowClick}
      slots={{ toolbar: CustomToolBar }}
      slotProps={{
        toolbar: {
          showQuickFilter: true,
        },}}
        sx={{ [`& .${gridClasses.cell}:focus, & .${gridClasses.cell}:focus-within`]: {
            outline: 'none',
          },
          [`& .${gridClasses.columnHeader}:focus, & .${gridClasses.columnHeader}:focus-within`]:
            {
              outline: 'none',
            },}}
    ></DataGridPro>
    {display}
</Box>
    );
}