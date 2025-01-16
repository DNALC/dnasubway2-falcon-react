import React, { useEffect, useState } from "react";
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { DataGridPro, GridToolbar, gridClasses, GridToolbarColumnsButton, GridToolbarContainer, GridToolbarExport, GridToolbarFilterButton, GridToolbarQuickFilter, useGridApiRef } from '@mui/x-data-grid-pro';
import { getData, postData } from "components/pages/FetchData";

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
export default function SavedSequences({projectData}){
  const [sequenceRepositoryFiles, setSequenceRepositoryFiles] = useState(null);
  const [selectedDataFiles, setSelectedDataFiles] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      const sequenceFiles = await getData("get_sequence_repository_datafiles", {"user_id": projectData?.project?.uid});
      const dataFiles = sequenceFiles["sequence_repository_datafiles"];
      setSequenceRepositoryFiles(dataFiles.map(item => ({
        title: item.name,
        date: new Date(item.created),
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
    };
    const handleDuplicateSequences = () => {
      postData("duplicate_datafiles", {"datafile_id": selectedDataFiles, "pid": projectData?.project?.id});
    };
    
    return(
<Box sx={{ height:'auto', width: '100%' }}>
    <DataGridPro
    rows={sequenceRepositoryFiles || rows}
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
      onRowSelectionModelChange={handleSelectionChange}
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
    <Button onClick={handleDuplicateSequences}
  sx={{mb:2}}
  >
Add to Project
  </Button>
</Box>
    );
}