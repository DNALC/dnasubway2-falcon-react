

import React from "react";
import Box from '@mui/material/Box';
import { DataGridProPro, GridToolbar, gridClasses, GridToolbarColumnsButton, GridToolbarContainer, GridToolbarExport, GridToolbarFilterButton, GridToolbarQuickFilter, useGridApiRef, useGridApiContext } from '@mui/x-data-grid-pro';
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import Flex from "components/common/Flex";
import clsx from 'clsx';
import { Row } from "react-bootstrap";
function TrimMode(){
  return(
    <Flex direction='column' className='mx-0 px-0 justify-content-center align-content-center flex-fill ' style={{}}>

  
    <Row className=" justify-content-center align-content-center">
        Original Length: 716 bp
    </Row>
    <Row className=" justify-content-center align-content-center">
        Left Trim: 14 bp
    </Row>
    <Row className=" justify-content-center align-content-center">
        Right Trim: 29 bp
    </Row>
    <Row className=" justify-content-center align-content-center">
        Consensus Length: 673 bp
    </Row>
    
    
    
    
    </Flex>
  )
}
function ConsensusSelect(value){
  const[pair, setPair]= React.useState('')
    const handleChange=(e) =>{
setPair(e.target.value)
    }
    return(
    <Box fullWidth sx={{py:2}}>
        <FormControl fullWidth>
     <InputLabel id="pair-select-label">Select Pair</InputLabel>
<Select
fullWidth
labelId='pair-select-label'
aria-label='pair-select'
label='Select Pair'
onChange={handleChange}
value={pair}>
    <MenuItem value='0'>Pair 1</MenuItem>
    <MenuItem value='1'>Pair 2</MenuItem> 
    <MenuItem value='2'>Pair 3 </MenuItem>
</Select>
</FormControl>

</Box>
    );
}
/*const selectedSeqs=[{internalId:1, title:'Sequence1',value:'ATGAAGCGCGAGTACCAGGACGGCGGCGGGAGCGGCGGTGGGGGTG' }, {internalId:2, title: 'Sequence2 ', value:'GGGAGCGGCGATGTGGGGGTGTACCAGGAGAAGCGCGAGCGGCGGC'}, { internalId:3,title:'Sequence3', value:'ACCAGGATGTACGGCGGTGGGAAGCGCGAGCGGCGGGAGCGGGGTG'}]
const seqRead=selectedSeqs.map((seq)=>seq.value);
const base=seqRead.map((seq)=>seq.split(""));*/

function InnerGrid(selectedSeq){
  const rowLength = 3;
  const columnLength = selectedSeq.sequence.length;
  const selectedSeqs = [{internalId: selectedSeq.file_id, title: selectedSeq.display_name, value: selectedSeq.sequence }, { internalId: selectedSeq.forward_file_id, title: selectedSeq.forward_display_name, value: selectedSeq.forward_align}, { internalId: selectedSeq.reverse_file_id, title: selectedSeq.reverse_display_name, value: selectedSeq.reverse_align}];
  const seqRead=selectedSeqs.map((seq)=>seq.value);
  const base=seqRead.map((seq)=>seq.split(""));
  // const apiRef=useGridApiContext();
  const [col, setCol]=React.useState(0)
  // const handleCol= ()=>apiRef.current.getColumnIndex()
   const [data, setData] =  React.useState({ columns: [], rows: [] });
   React.useEffect(()=>{
    const rows=[];
    for (let i = 0; i < rowLength; i += 1) {
        const row = {
          id: i,
      title:selectedSeqs[i].title
        };
        for (let j = 1; j <= columnLength; j += 1) {
            row[`${j}`] = `${base[row.id][j-1] || ''} `;
          }

      rows.push(row);
    }
    const columns = [];

    for (let j = 1; j <= columnLength; j += 1) {
      columns.push({ 
        field: `${j}`,
        headerName: `${j}`, 
        flex:'1', 
        align:'center', 
        headerAlign:'center', 
        width:20,
        minWidth:20,
        cellClassName:(params)=>{

        return clsx('selection', {
          selected: params.tabIndex==0,
          notSelected: params.tabIndex==-1
        }) 
        }

        });
    }

    setData({
      rows,
      columns,
    });
  }, [rowLength, columnLength]);

  return data;
    

    
   }


export default function ConsensusGrid({ selectedSeq }) {
    
    const data=InnerGrid(selectedSeq);
    return(
   
  <Box style={{ }} className='flex-fill'
  sx={{height:'auto', width:'100%',
    '& .MuiDataGridPro-root':{
paddingX:0,

    },
    '& .MuiDataGridPro-cell': {
      color: '#1a3e72',
      fontWeight: '600',
      p:0,
      m:0,
      
    },
    '& .MuiDataGridPro-columnHeader': {
      color: '#1a3e72',
      fontWeight: '600',
      p:0,
      m:0,
  height:0,
  minHeight:0
    },
    '& .selection.selected':{
      backgroundColor:'red'
    },
  }}>
      <DataGridPro  sx={{p:0, m:0,
       '& .MuiDataGridPro-root':{
      

        
            },
      
          [`& .${gridClasses.cell}:focus, & .${gridClasses.cell}:focus-within`]: {
             
          },
          [`& .${gridClasses.columnHeader}:focus, & .${gridClasses.columnHeader}:focus-within`]:
            {
             
            },
      }} 
      rowHeight={25} 
      columnHeaderHeight={1} 
      disableColumnFilter 
      disableColumnMenu 
      disableColumnSorting 
      disableColumnResize 
      hideFooter 
      size='small' 
      columnBufferPx={300} 
      {...data} />
    
    </Box>
   
    );
}
