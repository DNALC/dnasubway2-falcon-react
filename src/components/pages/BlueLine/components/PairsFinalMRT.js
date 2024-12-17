import { Box, Typography } from "@mui/material";
import { flexRender, MaterialReactTable, useMaterialReactTable } from "material-react-table";
import React, { useMemo } from "react";

export default function PairsFinalMRT({projectData}){
    const data=projectData?.project?.sequences?.filter((seq) => ((seq.read_type === "F" || seq.read_type === "R")&& seq.paired_id));
 const pairs=Object.groupBy(data, ({consensus_id})=>consensus_id)
    const columns = useMemo(
        ()=>[
          
            {
                accessorKey:'display_name',
                header:'Title',
                size:50,
                Cell: ({renderedCellValue, row})=>(
                    <Typography overflow={'scroll'} noWrap textOverflow={'unset'}>
                    {row.original.paired_id ? renderedCellValue : ''}
                   
                    </Typography>
                 )
            },
            {
                accessorKey:'consensus_name',
                
                 
                Cell:({cell})=>(
                    
                    <Typography>
                        {cell.row.subRows[0].original.display_name}_{cell?.row?.subRows[1]?.original?.display_name}
                       
                    </Typography>
                )
            }
           
        ],
        [],

    );
    const table=useMaterialReactTable({
        columns,
        data,
       
        enableGrouping:true,
        enableColumnActions:false,
        enableRowActions: false,
        enableColumnFilters: false,
        enablePagination: false,
        enableSorting: false,
        enableBottomToolbar:false,
        enableDensityToggle:false,
        enableSorting:false,
        positionToolbarAlertBanner:'none',
        
         enableTableHead:false,
         groupedColumnMode:'remove',
         muiTablePaperProps:()=>{
            return{
                elevation:0,
                margin:0
            }
         },
         displayColumnDefOptions:{
            'mrt-row-expand': {
                //last item in array of grouping state
             PlaceholderCell:({cell,row})=>(
               <div>{row.original.display_name}</div> 
             ),
                GroupedCell: ({
                    cell,
                  
                  table
                }) => {
                  const {
                    grouping
                  } = table.getState();
                  console.log(grouping)
                  return( cell.row.original.display_name)

                  ;
                }
              }
         },
       
         renderTopToolbar:({table})=>{
            return(
            <Box display='flex' justifyContent={'start'}>
                Pairs
            </Box>)
         },
        
         
        initialState:{
            grouping:['consensus_name'],
          
        }
        })
return(
    
    <MaterialReactTable table={table}>{console.log({pairs})}</MaterialReactTable>
)
}