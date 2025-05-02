import React, { Fragment, useContext, useEffect, useState } from "react";
import {
  DataGridPro,
  GridToolbar,
  GridToolbarColumnsButton,
  GridToolbarContainer,
  GridToolbarExport,
  GridToolbarFilterButton,
  GridToolbarQuickFilter,
  GridPagination,
  gridClasses,
  gridPageCountSelector,
  useGridApiContext,
  useGridApiRef,
  useGridSelector,
  selectedGridRowsSelector,
} from '@mui/x-data-grid-pro';
import { getAzentaData, getAzentaFiles, getData } from "../../FetchData";
import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  DialogActions,
  DialogContent,
  FormControlLabel,
  GlobalStyles,
  Pagination as MuiPagination,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { ArrowBackIos, WarningAmber } from "@mui/icons-material";
import { blue } from "./Colors.js";

import { useImportDNALCMutation } from "features/api/blueSlice.ts";
import { selectProjectId } from "features/api/apiSlice.ts";

const columns=[
    {field:'number', headerName:'Tracking #', minWidth:'130', cellClassName:'link-format'},
    {field: 'date', headerName:'Date'},
    {field:'name', headerName:'Name', minWidth:'156'},
    {field:'institution', headerName:'Institution', minWidth:'234'}
]


function CustomToolBar(){
    return (
        <GridToolbarContainer sx={{justifyContent:'end', flexWrap:'nowrap'}}> 
             <GridToolbarQuickFilter />
             <Stack direction={'row'} gap={1}>
             <GridToolbarFilterButton/>
            <GridToolbarColumnsButton/>
           </Stack>
        </GridToolbarContainer>
    )
}
function DetailPage(props) {
  const {
     rowParams,
     setRowParams, 
     selectedFiles, 
     setSelectedFiles, 
     handleClearSelection,
     files, 
     setFiles,
     fileQuality, 
     setFileQuality 
    }=props
  const [checked, setChecked] = React.useState();

  
  

  if (!rowParams || !files) {
    return (
      <Box sx={{ display: 'flex' }}>
        <CircularProgress sx={{ margin: '0 auto' }} />
      </Box>
    );
  }
  const fileKeys = Object.keys(files);
  const handleCheckboxChange = (event) => {
    const { checked, name } = event.target;

    setSelectedFiles((prevSelectedFiles) =>
      checked
        ? [...prevSelectedFiles, name]
        : prevSelectedFiles.filter((fileId) => fileId !== name)
    );
  };

  const handleSelectAll = () => {
    if (selectedFiles.length === fileKeys.length) {
      setSelectedFiles([]);
    } else {
      setSelectedFiles(fileKeys);
    }
  };

  const backClick =()=>{
    setRowParams(null);
    handleClearSelection();
  }
  return(
    <Stack direction={'column'} sx={{fontFamily:'poppins', height:'100%'}}> 
   
    <Box sx={{}}>
    <Button style={{fontFamily:'poppins', textTransform:'none', color:blue}} startIcon={<ArrowBackIos></ArrowBackIos>} onClick={backClick}>Back</Button>
    </Box>
      <Stack direction='row'>
     
      <Typography variant="p" fontSize={'.9em'}>
        Tracking #: 
      </Typography>
      <Typography  variant="p" fontSize={'.9em'} paddingLeft={1}>
        {rowParams?.number}
      </Typography>
      </Stack>

      <Stack direction='row'>
      <Typography fontSize={'.9em'} variant="p">
        Name:
      </Typography>
      <Typography variant="p" fontSize={'.9em'} paddingLeft={1}>
         {rowParams?.name}
      </Typography>
      </Stack>

      <Stack direction='row'>
      <Typography  variant="p" fontSize={'.9em'}>
        Institution:
      </Typography>
      <Typography  variant="p" paddingLeft={1} fontSize={'.9em'}>
        {rowParams?.institution}
      </Typography>
      </Stack>
      <Stack py={1} gap={1}>
     
      <Box>
      <Button onClick={handleSelectAll} sx={{fontFamily:'poppins', textTransform:'none', color:blue}}>
        {selectedFiles.length === fileKeys.length ? "Deselect All" : "Select All"}
      </Button>
      </Box>
      </Stack>
      <Box sx={{display:'flex', flexFlow:'row wrap', overflowY:'auto'}}>
      
        {Object.entries(files).map(([id, fileName]) => (
          <div key={id} style={{width:'260px', paddingRight:1}} >
            <FormControlLabel
            sx={{fontFamily:'poppins',width:'100%', marginBottom:'0.5', alignItems:'flex-start', backgroundColor:selectedFiles.includes(id)?'lightgray':''}}
              label={
                <span style={{ display: "flex", alignItems: "center" }}>
                  <Typography sx={{lineBreak:'anywhere'}}>
                     {fileName}
                  </Typography>
                 
                  <Box sx={{minWidth:32, minHeight:24}}>
                    
                  {id in fileQuality && fileQuality[id] && (
                    <Tooltip title="Low quality">
                      <WarningAmber style={{ color: "orange", marginLeft: "2px" }} />
                    </Tooltip>
                  )}
                  </Box>

                </span>
              }
              control={<Checkbox  name={id} checked={selectedFiles.includes(id)} onChange={handleCheckboxChange} sx={{paddingY:0}}></Checkbox>}
            />
          </div>
	))}
      </Box>
      
    </Stack>
  )
}


export default function DNALCGrid(props) {
    const {handleClose}=props
    const [rowParams, setRowParams] = React.useState(null);
    const [selectedFiles, setSelectedFiles] = React.useState([]);
    const [files, setFiles] = React.useState(null);
    const [fileQuality, setFileQuality] = React.useState({});
    const [anySelected, setAnySelected]= useState(false);
    const apiRef =useGridApiRef();
    useEffect(()=>{
        if (selectedFiles.length>0){
          setAnySelected(true)
        }else{
          setAnySelected(false)
        }
    }, [selectedFiles])
  
    React.useEffect(() => {
      
      const fetchData = async () => {
        const result = await getAzentaFiles(rowParams?.id);
        setFiles(result);
      };
      fetchData();
    }, [rowParams]);
    React.useEffect(() => {
      const fetchQualityData = async () => {
        if (files) {
          try {
            const result = await getData("azenta_file_quality", {
              o: rowParams?.id.toString(),
              f: Object.keys(files),
            });
            if (result.success && result.quality_map) {
              setFileQuality(result.quality_map);
            }
          } catch (error) {
            console.error("Error fetching quality data:", error);
          }
        }
      };
  
      fetchQualityData();
    }, [files, rowParams]);
    const handleClearSelection = () => {
      apiRef.current.setRowSelectionModel([]);
      setSelectedFiles([]);
    };
    const [importDNALC, {...dnalcOther}]=useImportDNALCMutation();
    const pid=selectProjectId();
    const handleRowClick= (params) => {
        setRowParams(params.row)
    }
    const addToProject = () => {
      
      if (anySelected) {
        importDNALC({"o": rowParams.id.toString(), "f": selectedFiles, "pid": pid})
      }else{
        importDNALC({"o": rowParams.id.toString(), "f": Object.keys(files), "pid": pid})
      }
    }
    const addHighQuality=()=>{
     const filteredObj=Object.fromEntries(
      Object.entries(fileQuality).filter(([key, value])=>value==false)
     );

     importDNALC({"o": rowParams.id.toString(), "f": Object.keys(filteredObj), "pid": pid});
     
    
    }
    const [data, setData] = React.useState(null);
    React.useEffect(() => {
      (async () => {
        const result = await getAzentaData();
        setData(result);
      })();
    }, []);
    if (!data) {
      return (
        <Box sx={{ display: 'flex', minHeight:'200px' }}>
          <CircularProgress sx={{ margin: '0 auto' }} />
        </Box>
      );
    }
    
    return(
      <Fragment>
<DialogContent sx={{py:0, height:'100%', overflowY:'hidden', maxHeight:'900px', minHeight:'200px'}}>
<Box sx={{ 
  height:'70dvh',
  
  '& .link-format':{
    textDecoration:'underline',
    fontWeight:500
  }
  }}>
    <DataGridPro
      rows={data}
      columns={columns}
      apiRef={apiRef}
      autoPageSize
      pagination
      disableColumnMenu
      density="compact"
      disableDensitySelector
      onRowClick={handleRowClick}
      slots={{ toolbar: CustomToolBar,
        
       }}
      slotProps={{
        toolbar: {
          showQuickFilter: true,
        },}}
        sx={{
          height:'70dvh',
          border:'none',
          boxshadow:'none',
          fontFamily:'poppins',
          visibility: !rowParams ? 'visible' : 'hidden',
          position: !rowParams ? 'relative' : 'absolute',
          top: !rowParams ? 'auto' : '-9999px',
        }}
    ></DataGridPro>
    {rowParams && 
      <DetailPage 
      rowParams={rowParams} 
      setRowParams={setRowParams} 
      selectedFiles={selectedFiles} 
      setSelectedFiles={setSelectedFiles} 
      handleClearSelection={handleClearSelection}
      setFiles={setFiles}
      files={files}
      fileQuality={fileQuality}
      setFileQuality={setFileQuality}
      />
    }
</Box>
</DialogContent>
<DialogActions sx={{pb:4}}>
  {rowParams &&
  <Stack sx={{pr:2}} gap={1} direction={'row'}>
    <Button
    size="small"
    onClick={addHighQuality}
    >
      Add All High Quality 
    </Button>
    <Button 
    variant="contained" 
    size='small' 
    sx={{background:blue, fontFamily:'poppins', textTransform:'none'}} 
    onClick={addToProject}>
      {anySelected ?
        "Add to Project":
        "Add All to Project"
      }
      
    </Button>

  </Stack>
  }
  <Button 
  onClick={handleClose} 
  size="small" 
  variant="outlined" 
  sx={{
    fontFamily:'poppins', 
    textTransform:'none', 
    color:blue, mx:4
  }}>
    Close
  </Button>

 
    
</DialogActions>
</Fragment>
    );
}
