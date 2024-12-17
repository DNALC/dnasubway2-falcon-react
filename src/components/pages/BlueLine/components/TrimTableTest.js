import { MaterialReactTable, useMaterialReactTable } from "material-react-table";
import React, { useMemo } from "react";

export default function TrimTableTest({selectedData}){
    const data=selectedData ? selectedData?.sequence?.split('') :[]
    console.log(data) 
  let newArray = [];
  for (let i = 1; i<= data.length; i++){
    newArray.push(i);
  }
  let obj={newArray, data}
  console.log(obj)
const columns=useMemo(
    ()=> 
    obj.length
    ? (obj.newArray.map((columnId)=>({
        accessorKey:columnId,
   
        
    }))
  
    ) : [],
    [obj],
);
console.log(obj.newArray)
const table=useMaterialReactTable({
    columns,
    data: obj,
    enableTopToolbar:false,
    enableBottomToolbar:false

})

    return(
       <MaterialReactTable table={table}/>
    )
}