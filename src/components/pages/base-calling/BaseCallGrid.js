import { DataGridPro, useGridApiRef } from "@mui/x-data-grid-pro";
import React, { useMemo } from "react";

export default function BaseCallGrid(){
const apiRef=useGridApiRef();
const data=[
    {
        id:'id',
        name:'basecall name',
        status:'Processing',
        date:'Jul 10, 2025'
    }
]
const  columns=useMemo(
        ()=>[
        {
            field:'id'
        },
        {
            field:'name',
            headerName:'Name'
        },
        {
            field:'date',
            headerName:'Date'

        },
        {
            field:'status',
            headerName:'Status'
        },
            
           
        ], []
      );

    return(
        <DataGridPro
        apiRef={apiRef}
        rows={data}
        autosizeOnMount
        columns={columns}
        disableColumnMenu
        hideFooterRowCount
        hideFooterSelectedRowCount
        disableColumnResize
        rowSelection={false}
        autosizeOptions={{
    
            includeOutliers: true,
            includeHeaders: true,
  }}
        initialState={{
            columns:{
                    columnVisibilityModel:{
                        id:false,
                        
                    }
                }
        }}
           sx={{
                    fontFamily:'poppins',
                    border:0,
                    borderRadius:0, 
                    // [`& .${gridClasses.row}`]:{
                    //     minHeight:'36px'
                    // }
                    
                }}

        >

        </DataGridPro>
    )
}