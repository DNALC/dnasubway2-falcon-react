import React, { createContext, useContext, useRef } from 'react';
import { useEffect, useMemo, useState } from 'react';
import { postData } from "../../FetchData";

import {
    getIsRowSelected,
    getMRT_RowSelectionHandler,
  MaterialReactTable,
  MRT_GlobalFilterTextField,
  MRT_TablePagination,
  MRT_ToggleFullScreenButton,
  MRT_ToggleGlobalFilterButton,
  useMaterialReactTable,
} from 'material-react-table';
import { Box, Button, ButtonBase, Dialog, createTheme, DialogActions, DialogContent, DialogTitle, MenuItem, Paper, Stack, Table, TableCell, TableHead, TableRow, TextField, ToggleButton, ToggleButtonGroup, Typography, useMediaQuery, useTheme, ThemeProvider, IconButton, FormHelperText } from '@mui/material';

import Flex from 'components/common/Flex';
import { TrimData } from './SampleTrim';
import { boolean, number } from 'is_js';
import { propTypes } from 'react-bootstrap/esm/Image.js';
import { blue, darkBlue } from './Colors.js';
import { Delete } from '@mui/icons-material';
import SelectLabel from './SelectLabel';
import { Icon } from 'components/pages/Icons';
import { usePairSequenceMutation, useUndoPairMutation } from 'features/api/blueSlice.ts';
const DialogContext= createContext(null)
export const SelectedContext= createContext(null)
const data =TrimData();
const newTheme=createTheme({

    components:{
        MuiTableCell:{
            styleOverrides:{
                root:{
                    border:'none',
                    boxShadow:'none',
                    padding:0
                }
            }
        },
       
                MuiButton:{
                    defaultProps:{
                        variant:'contained'
                    },
                    styleOverrides:{
                      contained:{
                        backgroundColor:blue,
                      },
                      outlined:{
                        borderColor:blue,
                        color:blue
                      },
                        root:{
                            boxShadow:'none',
                            fontFamily:'poppins',
                            textTransform:'none',
                         
                            
                        }
                    }},
                
        MuiTextField:{
          defaultProps:{
              fullWidth:true, 
              variant:'outlined',
             
              slotProps:{
                select:{
                  MenuProps:{
                    sx:{
                      maxHeight:'50vh'
                    }
                  }
                },
                  inputLabel:{
                      variant:'filled',
                      shrink:false,
                      sx:{
                          fontFamily:'poppins',
                         
                         
                         
                         
                      }
                  },
              
              }
          },
          styleOverrides:{
              root:{
                  
              }
          }
      }
    }
})

const sequenceNames = Object.keys(data.sequences);
const sequenceReads = Object.values(data.sequences);
const target={}
function PairQuestion(props){
    const [currentDialog, setCurrentDialog]=useState(null)
    return(
         <DialogContext.Provider 
        
        value={{
            currentDialog,
            setCurrentDialog
        }}
        >
            <DialogDisplay/>
        </DialogContext.Provider>
    )
function DialogDisplay(){
    const {
        currentDialog,
        setCurrentDialog
    }=useContext(DialogContext);
    if (currentDialog === 'yes'){
        return(
<Box>

<Flex direction='row' className='align-items-center my-2 mx-3'>

Label Your Pair (optional):  
<TextField id="pairLabel"
            name="pairLabel"
            type='text'
            size='small' sx={{mx:1}}>

</TextField>
</Flex>
</Box>
        )
    }
    if (currentDialog ==='no'){

    }
    return(
        <Box >
            <Box>
        Pair?
        </Box>
        <Box>
        <Button
        value='yes'
        onClick={()=>{setCurrentDialog('yes')}}
        >
            Yes
            </Button>
        <Button value='no' onClick={()=>{setCurrentDialog('no')}}>
            No
            </Button>
            </Box>
            </Box>
    )
}

   
//     return(
// <Box>
//     <Typography>Give pair a title</Typography>
// <TextField id='name-pair' variant='outlined' label='Pair Name'></TextField>   
// </Box>
//     );
// }else if (e.target.value==='no'){

// }
//     }
    
} 

const confirmedPairs = {

    }
export default function PairMRT({projectData, titleRefs}) {
    const theme = useTheme();
    const largeScreen = useMediaQuery(theme.breakpoints.up('md'))
    const [pairSequence, {...pairOther}]=usePairSequenceMutation();
    const [undoPair, {...undoPairOther}]=useUndoPairMutation();
    const data = useMemo(() => {
        return projectData?.project?.sequences?.filter(
            (seq) => (seq.read_type === "F" || seq.read_type === "R") /*&& !seq.paired_id*/
        );
    }, [projectData?.project?.sequences]);
    //const data = useMemo(()=>projectData?.project?.sequences?.filter((seq) => ((seq.read_type === "F" || seq.read_type === "R") && !seq.paired_id)))

    const [open, setOpen] = React.useState(false);

  
   
    function PairDialog(){
        const [pair, setPair]=useState({
        sequence1:selectedRows[0]?.original,
        sequence2:selectedRows[1]?.original
    })
    const file1_sequence = selectedRows[0]?.original.sequence;
    const file2_sequence = selectedRows[1]?.original.sequence;
        const handleClickOpen = () => {
            setOpen(true);
          };
        
          const handleClose = () => {
            setOpen(false);

            table.resetRowSelection(true)
            table.resetRowPinning(true)
        };
      const title1=selectedRows[0]?.original.display_name;
      const title2=selectedRows[1]?.original.display_name;

        return(
              
<Dialog open={open} onClose={handleClose}  maxWidth='md'
  closeAfterTransition={false}
  aria-labelledby='dialog-title'
  slotProps={{
    paper:{
        sx:{
            fontFamily:'poppins',
        minWidth:'300px',
        overflow:'hidden'
        },
        component: 'form',
        onSubmit: (event) => { 
          event.preventDefault();
          const formData = new FormData(event.currentTarget);
          const formJson = Object.fromEntries(formData.entries());
        const allPairs={};
          handleClose();
          const newPairs= Object.assign( allPairs, formJson, pair );
        
          const file1_read_type = directions[selectedRows[0]?.original.file_id] || 'F';
          const file2_read_type = directions[selectedRows[1]?.original.file_id] || 'R';
          // postData("consense_sequence", {"pid": projectData?.project?.id, "file1_id": allPairs.sequence1.file_id, "file2_id": allPairs.sequence2.file_id, "file1_read_type": file1_read_type, "file2_read_type": file2_read_type, "pairLabel": allPairs.pairLabel});
          pairSequence(
            {"pid": projectData?.project?.id, "file1_id": allPairs.sequence1.file_id, "file2_id": allPairs.sequence2.file_id, "file1_read_type": file1_read_type, "file2_read_type": file2_read_type, "pairLabel": allPairs.pairLabel}
          )
     
    },
    }
  }}
     

      >
    <DialogTitle id='dialog-title' sx={{ pb:0, fontFamily:'poppins'}}>
        Pair?
    </DialogTitle>
    <DialogContent sx={{justifyContent:'start'}}>
  <Stack direction={'column'} alignItems={'start'} py={2}>
    <Typography variant='p' fontWeight={'bold'}>
      Selected Sequences:
    </Typography>
  <Typography variant='p'>
    {title1}
  </Typography>
   <Typography variant='p'>
    {title2}
   </Typography>
  </Stack>

<Box>

  <SelectLabel
  id='label-pair'
  >
  Label Your Pair (optional):

  </SelectLabel>
<TextField 
fullWidth
id="pairLabel"
aria-labelledby='label-pair'
            name="pairLabel"
            type='text'
            size='small' sx={{fontFamily:'poppins'}}>

</TextField>

</Box>
   <DialogActions sx={{ px:0, justifyContent:'end', gap:1}}>

<Button size='small' variant='outlined' onClick={handleClose} sx={{color:blue, fontFamily:'poppins', textTransform:'none'}}>
Cancel
</Button>
{file1_sequence && file2_sequence && <Button size='small' variant='contained' type='submit' sx={{backgroundColor:blue, fontFamily:'poppins', textTransform:'none', boxShadow:'none'}}>
    Save Pair
</Button>}
  </DialogActions>
   </DialogContent>
  
</Dialog>
        );
    }
    const pairData=projectData?.project?.sequences?.map((seq) => seq)
    const [directions, setDirections] = useState({}) 
    useEffect(() => {
      // Create a new directions object based on the current `data`
      const newDirections = data.reduce((acc, sequence) => {
        acc[sequence.file_id] = sequence.read_type;
        return acc;
      }, {});

      // Set the directions state only once with the new object
      setDirections(newDirections);
    }, [data]);

    const [columnVisibility, setColumnVisibility] = useState({
        sequence:largeScreen, 'mrt-row-expand':!largeScreen
      });

      useEffect(() => {
        setColumnVisibility({ sequence:largeScreen, 'mrt-row-expand':!largeScreen}); 
      }, [largeScreen]);

    //console.log(projectData)
    /*data.forEach((currentData) => {
	const fileId = currentData.file_id;
        if (!titleRefs.current[fileId]) {
            titleRefs.current[fileId] = React.createRef();
        }
    })*/
    const getReverseComplement = (seq) => {
      // Define the complement map for each nucleotide
      const complementMap = { A: 'T', T: 'A', C: 'G', G: 'C' };
      // Get the reverse complement by reversing the string and mapping each character to its complement
      return seq?.split('')?.reverse()?.map(nucleotide => complementMap[nucleotide] || nucleotide).join('');
    };
   
    const columns = useMemo(
        ()=>[
          
            {
                accessorKey:'display_name',
                header:'Title',
                maxSize:largeScreen?200:90,
                grow:largeScreen?false:true,
                Cell: ({renderedCellValue, row})=>{
                    // Store a ref for each title based on file_id
                    const fileId = row.original.file_id;

                    // Initialize a ref for each file_id if not already created
                    if (!titleRefs.current[fileId]) {
                      titleRefs.current[fileId] = React.createRef();
                    }

                    return (
                      <Stack direction='row' width='100%'>
                      <Typography pr={1} overflow={'hidden'} noWrap textOverflow={'ellipsis'} fontFamily={'poppins'} textTransform={'capitalize'} ref={titleRefs.current[fileId]}>
                        {renderedCellValue}
                      </Typography>
                    {row.original.low_quality &&
                    
                     <Icon aria-label='Low Quality' icon='warning' color={'warning'}></Icon>
                    }
                      </Stack>
                    );
		}
            },
       
            {
                accessorKey:'sequence',
                header:'Sequence',
                Cell: ({renderedCellValue, row})=>(
              
                    <Typography px={1} overflow={'hidden'} noWrap textOverflow={'unset'} fontFamily={'"Courier", monospace'}>
                    {(directions[row.original.file_id] === "R"&& renderedCellValue)? getReverseComplement(renderedCellValue) : renderedCellValue}
                    </Typography>
                
                    
                  
                  
                 )

            },
        ],
        [directions],

    );
 
  const handleDirection = (row, newDirection) => {
    if (newDirection !== null) {
      setDirections(prevState => ({
        ...prevState,
        [row.original.file_id]: newDirection,
      }));
    }
  };
    const [rowSelection, setRowSelection] = useState({});

  const [rowColors, setRowColors] = useState([]);

  // Determine row colors based on consensus_id groups
  useEffect(() => {
    const newRowColors = [];
    let previousConsensusId = null;
    let colorToggle = false; // Toggle between lightgrey and dimgrey
    let consecutiveCount = 0;

    data.forEach((row, index) => {
      const consensusId = parseInt(row.consensus_id);

      if (!consensusId) {
        newRowColors.push(''); // No color for rows without a valid consensus_id
        previousConsensusId = null;
        consecutiveCount = 0;
      } else if (consensusId === previousConsensusId) {
        // Continue the current group
        consecutiveCount++;
        newRowColors.push(colorToggle ? 'lightgrey' : '#bfd8ff');
      } else {
        // Start a new group with alternating colors
        previousConsensusId = consensusId;
        colorToggle = !colorToggle;
        consecutiveCount = 1;
        newRowColors.push(colorToggle ? 'lightgrey' : '#bfd8ff');
      }
    });

    setRowColors(newRowColors);
  }, [data]);


    

    const table=useMaterialReactTable({
        columns,
        data,
        enableExpandAll:false,
        enableSelectAll:false,
  
        enableMultiRowSelection:true,
        enableRowSelection:true,
       enableRowPinning:true,
       
        enableRowActions: true,
       enableColumnActions:false,
        enablePagination: true,
        enableSorting: false,
       
        enableColumnVirtualization:true,
        positionToolbarAlertBanner:'none',
        paginationDisplayMode:'pages',
    
         muiTablePaperProps:()=>{
            return{
                elevation:0,
                margin:0,
                height:'40vh',
            }
         },
        muiTableContainerProps:()=>{
            return{
                sx:{
                   
                
                    
                }
            }
        },
      muiSelectCheckboxProps:()=>{
        return{
          disableRipple:true  
        }
        
      },
      defaultColumn:{
    muiTableBodyCellProps:({cell, column})=>{
        
            return{
               
                sx:{

                    "data-pinned='true'":{boxShadow:'none'},
                    "::before":{boxShadow:'none'},
                    ":before":{boxShadow:'none'},
                    overflow:'auto',
                    border:'none',
                    paddingX:0,
                    
                },
                elevation:0,
                size:'small'
            }
        },

        muiTableHeadCellProps:()=>{
            return{
                sx:{
                    ":before":{boxShadow:'none'},
                    fontWeight:500,
                    color:'dimgray',
                    fontFamily:'poppins',
                   boxShadow:'none',
                   paddingX:1,

                }, elevation:0,
                size:'small'
            }
        }, 
      },
    
        muiTableHeadRowProps:()=>{
            return{
                sx:{
                    "::before":{boxShadow:'none'},
                    ":before":{boxShadow:'none'},
                    boxShadow:'none'
                }
            }
        },

      
       
      renderDetailPanel:({row})=>
        
        largeScreen ? null:
        <Typography overflow={'hidden'} noWrap textOverflow={'unset'} px={2}>
        {(directions[row.original.file_id] === "R")? row.original.sequence.split('').reverse().join(''): row.original.sequence}
        </Typography>
       ,
        
    

renderTopToolbar:({table})=>{
    Object.defineProperty(table, 'pairs', {
        pairId: {},
        seq1:{}, 
        seq2:{},
    })
      const handleActivate = () => {
        const selectedObject= new Object(table.getSelectedRowModel().flatRows)
        table.getSelectedRowModel().flatRows.map(row => {
         Object.assign(confirmedPairs, selectedObject) 
        });
        // getIsRowSelected()
       table.resetRowSelection(true)

      };
    //   console.log(table.getCoreRowModel().flatRows)
      return(
        
        <Stack direction={{xs:'column', sm:'row'}} textAlign={'start'} p={1} justifyContent={'right'}>
           {/* <Box>
    <Button
    variant='contained'
    disabled={table.getSelectedRowModel().flatRows.length !== 2}
    onClick={handleActivate}>Pair</Button>
    </Box>  */}
    <Stack direction='row' justifyContent='right' gap={1}>

   <MRT_GlobalFilterTextField table={table}></MRT_GlobalFilterTextField>
   {!largeScreen &&
    <MRT_ToggleGlobalFilterButton table={table}></MRT_ToggleGlobalFilterButton>
   }
   
    {/* <MRT_ToggleFullScreenButton table={table}></MRT_ToggleFullScreenButton> */}
    
    </Stack></Stack>
    )
    },
   renderBottomToolbar:({table})=>{
    return(
    <Stack direction='column' justifyContent={'right'}> 
        <Box justifyContent={'right'}>
      
        </Box>
                <Box
                sx={{
                display:'flex',
                justifyContent: 'right',
                alignItems: 'center',
                }}>
                  <Stack direction='column'>
                   <MRT_TablePagination table={table}></MRT_TablePagination>
                 
                    
                    </Stack>
                  
                </Box>
            </Stack>
    )
   },

   muiPaginationProps:{
    showRowsPerPage:false,
    
    
  },
   
        displayColumnDefOptions:
                                {    
                    'mrt-row-select':{
                        header:'',
                        size:30,
                        grow:false
                    } ,
                    'mrt-row-actions': {
                        header:'', 
                 size: 70, 
                   grow: false},
                'mrt-row-expand':{
                    header:'',
                    enableHiding:true,
                    enableRowActions:true,
                    enableGrouping:true,
                    grow:false,
                    size:40
                    
                    
                    
                
                    
                }
                },
                   
        renderRowActions:({ row, table }) => {
            /*setDirections(prevState => ({
              ...prevState,
              [row.original.file_id]: "F",
            }));*/
           const fSelectedStyles=(directions[row.original.file_id] === "F")?
            {color:'white', backgroundColor:blue}:{color:blue, backgroundColor:'white'}
            const rSelectedStyles=(directions[row.original.file_id] === "R")?
            {color:'white', backgroundColor:'darkred'}:{color:'darkred', backgroundColor:'white'}
                //console.log(row, alignment, data)
                 return(
                    
            <Box sx={{display:'flex'}}>
                {!row.original.paired_id &&
            <ToggleButtonGroup value={directions[row.original.file_id]} color={directions[row.original.file_id] === "F"?`${blue}`:directions[row.original.file_id] === "R"?'#8B0000':'standard'} onChange={(e, newAlignment) => handleDirection(row, newAlignment)} exclusive sx={{'&hover':{color:'white',backgroundColor:'black'}}} >
            
            <ToggleButton value='F' aria-label='forward read' sx={{px:1, py:0, fontWeight:500, fontFamily:'poppins', ...fSelectedStyles }}>F</ToggleButton>
            <ToggleButton value='R' aria-label='reverse read' sx={{px:1, py:0,fontWeight:500,fontFamily:'poppins', ...rSelectedStyles}}>R</ToggleButton>
            </ToggleButtonGroup>}
            {row.original.paired_id &&
            <IconButton 
            aria-label='undo pair'
            loading={undoPairOther.isLoading}
            onClick={()=>
              undoPair({"pid": projectData?.project?.id, "consensus_id": row.original.consensus_id})
              // () => postData("undo_consensus", {"pid": projectData?.project?.id, "consensus_id": row.original.consensus_id})
            }
              ><Delete></Delete></IconButton>
            }
            </Box>);
    },
  
 
       getRowId: (row) => row.id,
       onRowSelectionChange: setRowSelection,
       state: { rowSelection,
        columnVisibility,
    
        },
        rowPinningDisplayMode:"select-sticky" ,
        onColumnVisibilityChange:setColumnVisibility,
       
        muiSelectCheckboxProps:({row})=>({ sx:{display:(row.original.paired_id ? 'none':'flex')}} ),
        muiTableBodyRowProps: ({ row, table }) => {
          
           
            
            return {
                hover:(!row.original.paired_id ),
              sx: {
                overflow:'hidden',
                py:0,

               
                //backgroundColor:( parseInt(row.original.consensus_id)?'lightgrey': '')
                backgroundColor: rowColors[row.index] || '',
              },
            };
        },
    
        initialState: {
            columnOrder:  ['mrt-row-select','mrt-row-actions', 'display_name', 'sequence', 'mrt-row-expand' ],
            showGlobalFilter: largeScreen,
            density:'compact'
          },
      });
       const selectedRows = table.getSelectedRowModel().rows;
      useEffect(() => { 
       
   
        Object.assign(target, selectedRows)
        // console.log(target)
        // console.log( rowSelection )
        // console.info(selectedRows[0])

        if (selectedRows > 0){
        const newTable=selectedRows.map((row, index)=>{
            <tr>{row}</tr>
        })}
        if (table.getSelectedRowModel().rows.length===2){
           setOpen(true)
           
        }
        <PairDialog selectedProps={{selectedRows}}></PairDialog>
       
        //fetch data based on row selection state
      }, [table.getState().rowSelection] ); 
       const pairsSelected= projectData?.project?.sequences?.filter((seq)=> (seq.paired_id))
      

     //console.log(pairsSelected)
      return(<div>
        <ThemeProvider theme={newTheme}>
         <SelectedContext.Provider
        value={{
           rowSelection,
           setRowSelection
        }}>
            <Table>

    </Table>

        <MaterialReactTable 
    
        table={table} 
        
      /><PairDialog></PairDialog>
      
      </SelectedContext.Provider>
      </ThemeProvider>
      </div> );
};
   
