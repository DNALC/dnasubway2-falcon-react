import React, { Children, cloneElement, createRef, useContext, useEffect, useRef, useState } from "react";


import Select, { components, MenuListProps } from 'react-select';

import {Box, Button, ButtonBase, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, FormControl, InputLabel, MenuItem, Stack, useTheme, Typography, useMediaQuery, FormHelperText, Divider, createTheme, ThemeProvider } from "@mui/material";
import { blue, darkBlue, medGrey } from "../../components/Colors.js";
import { Close, InfoOutlined } from "@mui/icons-material";
import BlastData from "./BlastData";
import SelectLabel from "../../components/SelectLabel.js";
import InfoAlert from "../../components/InfoAlert.js";
import { postData } from "components/pages/FetchData.js";
import { ProjectDataContext } from "../../Starter.js";
import { ButtonTooltip } from "components/pages/ButtonTooltip.js";
import { BlastViewGrid } from "./BlastViewGrid.js";
import { Icon } from "components/pages/Icons.js";
import { api, useGetProjectQuery, selectSequences, projectSeqs, selectUserResult, sequences, useGetProfileQuery, selectSequenceById, useGetSequenceRepoQuery, selectUserId, selectSequencingType,} from "features/api/apiSlice.ts";
import { createSelector } from "@reduxjs/toolkit";
import { useAppSelector } from "app/hooks.ts";
import { useGetRefsQuery } from "features/api/blueSlice.ts";


function MenuList(props){ 
  // const ref=useRef(null);
 const [childRefs, setChildRefs]= useState([]);
 const [nodesArray, setNodesArray]=useState([]);

 const children=props?.children
//  useEffect(()=>{
//   setChildRefs(Children.map( ()=> useRef()));
//  }, [children]);
//  const childrenWithRefs=children.map((child, index)=>{
//   return cloneElement(child, {ref:childRefs[index]});
//  }) 
 const ids=props?.children?.map((item)=>item?.key)
 const element=document.getElementById("react-select-7-listbox")

const scroll=(e)=>{
  const index=1
  e.stopPropagation();
  e.preventDefault();
  document.body.style.position='fixed!important'
  const node=element.querySelector(`#${ids[index]}-heading`);
  console.log(node)
  if(node){
    node.scrollIntoView({

    behavior:'smooth',
    inline:'center',
    block:'center'
  })
  }
  

 }

  
  // console.log(childrenWithRefs)


  const nodes=document.querySelector(`#${ids[0]}-heading`)
 
  // console.log(nodes)
  // console.log(ids)
  return(
    <div>
    <div style={{position:'sticky'}}>MenuList </div>
    <Button
    onClick={scroll}
    tabIndex={-1}
    sx={{
      
    }}
    >
      Sample
    </Button>
    <components.MenuList {...props}>
      
      {props.children}
     
    </components.MenuList>
    </div>
  )

}
function Group(props){
 
 
  return(
<div >
   <components.Group {...props}></components.Group>
</div>
 
 
)}

function GroupHeading(props){
  
  
  
  
  return(
    <components.GroupHeading {...props}/>

 
  )

}


export default function BlastUI() {
 
  useGetProfileQuery();
const userId=selectUserId()

const repo=useGetSequenceRepoQuery(userId);

    const {projectData}=useContext(ProjectDataContext)
    const [selected, setSelected] = useState([]); 
    const theme=useTheme();
    const [loading, setLoading]=useState();

const useQueryResult=api.endpoints.getProject.useQueryState().data
const projectSequences=projectSeqs() 
const appSeqs=useAppSelector(state=>selectUserResult(state))
const seqs=sequences()
const seqById=useAppSelector((state)=>selectSequenceById(state, '24273'))
// console.log(seqById)
// console.log(seqs)
// console.log(appSeqs)
// console.log(useQueryResult)
// console.log(projectSequences)
const handleChange = (blastSelect) => {

    setSelected(blastSelect.map(item=>item.value));

  };
  const selectRef=useRef(null);
  const clearValue=()=>{
        selectRef.current?.clearValue();
       }
  const handleBlast=()=>{
    postData("blast_sequence", {"pid": projectData.project.id, "file_id": selected});
    setLoading(true)
  }
      const filteredSequences = projectData?.project?.sequences?.filter((seq) => !seq.consensus_id && seq.sequence);
      
      //sorts by whether or not a blast job was already done
      const blastOptions=filteredSequences ? filteredSequences?.sort(function(x, y){return !y.blast_job-!x.blast_job})?.map((item)=>({ value: item.file_id, label: item.display_name, source: item.source, blastJob:item.blast_job })) : {};
      
      
      const refOptions=blastOptions?.filter((item)=>item.source==='reference');
      const sampleOptions=blastOptions?.filter((item)=>item.source==='sample');
      const importOptions=blastOptions?.filter((item)=>item.source==='import');
      const nanoporeOptions=blastOptions?.filter((item)=>item.source==='nanopore');
      const consensusOptions=blastOptions?.filter((item)=>item.source==='consensus');
      const uploadOptions=blastOptions?.filter((item)=>item.source==='upload');
      const boldOptions=blastOptions?.filter((item)=>item.source==='bold');
      const pasteOptions=blastOptions?.filter((item)=>item.source==='paste');
      const genbankOptions=blastOptions?.filter((item)=>item.source==='genbank');
      const groupedOptions=[{label: 'Imported', options:importOptions}, {label: 'Nanopore', options:nanoporeOptions}, {label: 'Consensus', options:consensusOptions},{label: 'Reference', options:refOptions}, {label: 'Sample', options:sampleOptions}, {label: 'Uploaded', options:uploadOptions}, {label: 'Paste', options:pasteOptions}, {label: 'Bold', options:boldOptions}, {label:'GenBank', options:genbankOptions} ]

   
      const selectedId = selected?.length === 1 ? selected[0] : undefined;
      const allSelectedRun = selected && selected?.length > 0
        ? selected.every(id => {
          const selection = projectData?.project?.sequences.find(itm => itm.file_id === id);
          return selection?.blast_job ?? false;
        })
        : false;
      const allSelectedDone = selected && selected?.length > 0
        ? selected.every(id => {
          const selection = projectData?.project?.sequences.find(itm => itm.file_id === id);
          return selection?.blast_results ?? false;
        })
        : false;
      const currentSequence=projectData?.project?.sequences?.find((item)=>item.file_id===selectedId)
       const loadingClear=()=>{
        setLoading(false);
        clearValue();
       }
      useEffect(()=>{
      
  { !allSelectedDone && allSelectedRun ?
      setLoading(true):
    allSelectedDone?
    loadingClear()
    :
    setLoading(false)
    }
    
    
  });
  const conditionTest=selected?.length>0 

      return (
        <Stack direction={'column'} width={'100%'}>
   
            {/* <FormControl fullWidth>  */}
            <SelectLabel children={'Select reads to BLAST'}></SelectLabel>
              <Stack gap={2} direction={{xs:'column', sm:'row'}} width={'100%'}>
            
                      <Select
            styles={{
              container:(base)=>({
                ...base,
                fontFamily:'poppins',
                width:'100%',
                color:darkBlue
              }),
              control:(base)=>({
                ...base,
                minHeight:'44px'
              }),
              placeholder:(base)=>({
                ...base,
              
              }),
              valueContainer: (base) => ({
                ...base,
                maxWidth:'100%',
                overflow:'hidden',
                height: "100%",
          
              }),
               groupHeading:(base)=>({
                      ...base,
                      color:darkBlue,
                      background:medGrey,
                      fontSize:'14px',
                      marginTop:0,
                      paddingTop:'6px',
                      paddingBottom:'6px'
                    })
            }}
            theme={(theme)=>({
              ...theme, 
              colors:{
                ...theme.colors,
                primary:darkBlue
              }
              
            })}
               
                ref={selectRef}
                closeMenuOnSelect={false}
                isMulti={true}
                blurInputOnSelect={false}
                name='blastSelect'
                isClearable={false}
                onChange={handleChange}
                options={groupedOptions}
                isOptionDisabled={(option)=>option.blastJob}
                hideSelectedOptions={false}
               
                
                >

         </Select>
         <Box alignContent={'end'} display={'flex'} sx={{display:'flex', justifyContent:'end'}}>
          <Box sx={{justifyContent:'flex-end', display:'flex'}}>
          <ButtonTooltip
          enableConditions
          conditionTest={conditionTest}
          loading={loading}
          onClick={handleBlast}
          buttonProps={{sx:{height:'44px'}}}
          tooltipProps={{title:'Select sequences to BLAST'}}
          >
            BLAST
          </ButtonTooltip>
          </Box>
              
                </Box>
      </Stack>
                  
    
      <InfoAlert>This process can take up to 60 seconds</InfoAlert>
   
            
         
           
               <BlastViewGrid/>
         
         
        </Stack>
    );
}

