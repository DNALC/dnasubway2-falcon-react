
import { Box, ButtonBase } from "@mui/material";
import { MaterialReactTable, MRT_Table, useMaterialReactTable } from "material-react-table";
import React, { useMemo } from "react";

export default function ConsensusMRT({selectedSeq}){
    const rowLength = 3;
    const sequenceArray=selectedSeq?.sequence?.split('')
    const columnLength = sequenceArray.length;
    // Create the row object directly from sequenceArray
    const data = useMemo(() => [
        sequenceArray.reduce((row, value, index) => ({ ...row, [index]: value }), {})
    ], [sequenceArray]);
    /*let obj=Object.assign({}, sequenceArray)
    console.log(obj)
    //const tableArray=[]


   const iterator=sequenceArray.keys();
const columnArray=[]
   for (const key of iterator){
    /*let col=Object.create(Object.prototype,
        {[key]:{value: key, enumerable:true},
            
        },
        {id:{value:key, enumerable:true}},
        {header:{value:key, enumerable:true}}
    
       
    )*/
   
    /*let newData=Object.create({},
        
        {[key]:{value:(obj[key]), enumerable:true}}
    )
   //tableArray.push(col)
    columnArray.push(newData);
  
   };
 
   //const namesArray=(Object.getOwnPropertyNames(columnArray))
   console.log(columnArray)*/
const columns=useMemo(
    ()=>
    
        sequenceArray.map((_, index)=>({
            accessorKey: String(index),
            id: String(index),
            
            size:10,
            Cell:({cell})=>(<Box
            sx={{
                color:cell.getValue()==='A'?'green':cell.getValue()==='T'?'red':cell.getValue()==='G'?'black':cell.getValue()==='C'?'blue':cell.getValue()==='N'?'grey':'grey',
               
            }}>
            {cell.getValue()}
            </Box>),
         
        })),
    //:[],
    [sequenceArray]
    
);
/*const data= useMemo(()=> [
    columnArray.reduce((row, item, index) => ({
        ...row,
        [index]: item[index]
    }), {})
], [columnArray]);*/




    const table=useMaterialReactTable({
        columns,
        data,
        enableBottomToolbar:false,
        enableTopToolbar:false,
        enableColumnActions:false,
       enableColumnVirtualization:true,
        enableSorting:false,
        initialState:{
            density:'compact'
        },
        layoutMode:'grid-no-grow',
        muiTableBodyRowProps:{
            hover:false
        },
        defaultColumn:{
            muiTableBodyCellProps:{
                padding:'none',
                sx:{p:0,
                    minWidth:'0',
                    width:'15px',
                    fontFamily:'monospace',
                    fontSize:'15px'
                },
                
            },
            muiTableHeadCellProps:{
                padding:'none',
            
                sx:{
                    p:0,
                    minWidth:0,
                    width:'15px'

                }
            }
        }
   
    })
    // console.log(table)
    // console.log(table.getRowModel())
    return(
        <MaterialReactTable table={table}/>
      
    )
}
