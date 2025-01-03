import React from "react";
import Box from '@mui/material/Box';
import { DataGridPro, GridToolbar, gridClasses, GridToolbarColumnsButton, GridToolbarContainer, GridToolbarExport, GridToolbarFilterButton, GridToolbarQuickFilter, useGridApiRef } from '@mui/x-data-grid-pro';
import { CircularProgress, Stack } from "@mui/material";
import { getIsRowSelected } from "material-react-table";

const selectedSeqs=[{internalId:1, title:'Sequence1',value:'ATGAAGCGCGAGTACCAGGACGGCGGCGGGAGCGGCGGTGGGGGTG' }, {internalId:2, title: 'Sequence2 ', value:'GGGAGCGGCGATGTGGGGGTGTACCAGGAGAAGCGCGAGCGGCGGC'}, { internalId:3,title:'Sequence3', value:'ACCAGGATGTACGGCGGTGGGAAGCGCGAGCGGCGGGAGCGGGGTG'}]
function RenderSeq(props){
    const seqF=selectedSeqs.map((seq)=>seq.value);
    const seqR=seqF.map((seq)=>seq.split("").reverse("").join(""));
    // const [direction, setDirection] = React.useState('forward')
    // const handleReverse =(params)=>{
    //     setDirection(params.row.title)
    // }
  return(
    <Stack sx={{overflowX:'scroll', textWrap:'nowrap'}}>
<Box className='text-monospace'>
{seqF}</Box>
<Box>
    {seqR}
</Box>
</Stack>
  );
}

const columns=[
   
    {field: 'title', headerName:'Title'},
    {field: 'sequence', headerName:'Sequence', renderCell:RenderSeq, width:'100%' },
     
    
   
]
const rows=[
{id:'1', title:'seq title', sequence:'sequences'}
]
export default function PairGrid(){
    
    const apiRef = useGridApiRef();
    const [initialState, setInitialState] = React.useState();

    const saveSnapshot = React.useCallback(() => {
        if (apiRef?.current?.exportState && localStorage) {
          const currentState = apiRef.current.exportState();
          localStorage.setItem('DataGridProState', JSON.stringify(currentState));
        }
      }, [apiRef]);
    
      React.useLayoutEffect(() => {
        const stateFromLocalStorage = localStorage?.getItem('DataGridProState');
        setInitialState(stateFromLocalStorage ? JSON.parse(stateFromLocalStorage) : {});
    
        // handle refresh and navigating away/refreshing
        window.addEventListener('beforeunload', saveSnapshot);
    
        return () => {
          // in case of an SPA remove the event-listener
          window.removeEventListener('beforeunload', saveSnapshot);
          saveSnapshot();
        };
      }, [saveSnapshot]);
     const [display, setDisplay] = React.useState('');
    const handleRowClick= (params) => {
        setDisplay(params.row.title)
      if (!initialState) {
        return <CircularProgress />;
      }

   

    }
    return(
        <Box sx={{ height:'auto', width:'100%', overflowY:'scroll' }}>
            <DataGridPro 
            sx={{}}
            getRowId={(row)=>row.internalId}
            keepNonExistentRowsSelected
            autoHeight
            
            hideFooter
            rows={selectedSeqs} 
            columns={columns} 
            getRowHeight={() => 'auto'} 
            checkboxSelection
            onRowClick={handleRowClick}
            disableColumnResize
            apiRef={apiRef}
            size='small' 
            columnBufferPx={300} 
       
            
            >
                

            </DataGridPro>
             {display}
        </Box>
       
    )
}