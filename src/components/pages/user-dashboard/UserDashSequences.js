// import { Box, ButtonBase, Chip, Collapse, Link, Stack, Typography } from "@mui/material"
// import React, { useMemo, useState, useEffect } from "react";

// import { MaterialReactTable, useMaterialReactTable } from "material-react-table";
// import { KeyboardArrowRight } from "@mui/icons-material";
// import { motion } from "framer-motion";
// import { Card } from "react-bootstrap";
// import { getData } from "../BlueLine/components/FetchData.tsx";




// const sequenceNames = Object.keys(data.sequences);
// const sequenceReads = Object.values(data.sequences);

//  function SequencesTable(){
//     // const data=[
//     //     {
//     //         id:1,
//     //         title:sequenceNames[0],
//     //         sequence:sequenceReads[0],
//     //         date:'3-14-2023',
//     //         source:'DNALC',
//     //         quality:{trimmed:true,
//     //         blast:true,
//     //         muscle:true},
//     //     },
//     //     {
//     //         id:2,
//     //         title:sequenceNames[1],
//     //         sequence:sequenceReads[1],
//     //         date:'5-30-2021',
//     //         source:'Genbank',
//     //         quality:{
//     //         trimmed:false,
//     //         blast:false,
//     //         muscle:false}
//     //     },
//     //     {
//     //         id:3,
//     //         title:sequenceNames[2],
//     //         sequence:sequenceReads[2],
//     //         date:'6-1-2020',
//     //         source:'My Sequence',
//     //         quality:{trimmed:true,
//     //         blast:false,
//     //         muscle:false}
//     //     },
//     //     {
//     //         id:4,
//     //         title:sequenceNames[3],
//     //         sequence:sequenceReads[3],
//     //         date:'6-1-2020',
//     //         source:'My Sequence',
//     //         quality:{trimmed:true,
//     //         blast:false,
//     //         muscle:false}
//     //     },
//     //     {
//     //         id:5,
//     //         title:sequenceNames[4],
//     //         sequence:sequenceReads[4],
//     //         date:'6-1-2020',
//     //         source:'My Sequence',
//     //         quality:{trimmed:true,
//     //         blast:false,
//     //         muscle:false}
//     //     }
//     // ]
//     const columns = useMemo(
//         ()=>[
          
//             {
//                 accessorKey:'name',
//                 header:'Title',
                
//                    Cell:({renderedCellValue, row})=>(
//                     <ButtonBase>
//                     <Link to={'/starter'} color='inherit'>
//                         <Typography variant='p' flexWrap fontWeight={700}>
//                         {renderedCellValue}
//                         </Typography>
//                     </Link>
//                     </ButtonBase>
//                 )

//             },
            
//             // {
//             //     accessorKey:'quality',
//             //     header:'',
//             //     size:120,
//             //     Cell:({cell})=>
//             //       { let chips=[] 
//             //         const quality=cell.getValue();
//             //     const trimmed='Trimmed';
//             //     const blast='Blast';
//             //     const muscle='Muscle'
//             //         const trimmedChip=<Chip variant='outlined' label='T' size='small'></Chip>;
//             //         const blastChip=<Chip variant='outlined' label='B' size='small'></Chip>;
//             //         const muscleChip=<Chip variant="outlined" label='M' size='small'></Chip>
//             //         if (quality.trimmed){
//             //             chips.push(trimmedChip)
//             //         };
//             //         if (quality.blast){
//             //             chips.push(blastChip)
//             //         };
//             //         if (quality.muscle){
//             //             chips.push(muscleChip)
//             //         }
//             //        return(
//             //     <Stack direction={'row'} gap={.5}>
//             //     {chips}
//             //     </Stack>) 
//             // }},
//             /*{
//                 accessorKey:'date',
//                 header:'Date',
                
//             }*/
//         ],
//         [],

//     );
//      const table=useMaterialReactTable({
//         data,
//         columns,
//         enableTopToolbar:false,
       
 
//     muiTableProps:{

//     },
//     muiTablePaperProps:{
//         elevation:0,
//         sx:{
         
//         boxShadow:'none',
//         fontFamily:'poppins',  
//         }
       
       
        
        
//     },
//     defaultColumn:{
//          muiTableBodyCellProps:{
//         size:'small',
//       sx:{
       
//       }   
//     }
  
//     },
//     muiTableBodyRowProps:{

//     },
//     initialState:{ density:'comfortable' },
    
   
        
  
//     })
// return(
//    <MaterialReactTable table={table} ></MaterialReactTable>
// )
// }


// export function UserDashSequences(){
//   const [publicData, setPublicData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   useEffect(() => {
//     const fetchData = async () => {
//       const data = await getData("get_public_datafiles", {"user_id": 3});
//       setPublicData(data);
//       setLoading(false); 
//     };
//     fetchData();
//   },[]);
//   if (loading) {
//     return;
//   }
//   console.log("Public data");
//   console.log(publicData);

//     return(
       
        
//      <SequencesTable data={publicData}></SequencesTable>
     
//     )
// }
