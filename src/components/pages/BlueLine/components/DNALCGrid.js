import React, { Fragment, useContext, useEffect, useMemo, useRef, useState } from "react";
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
  gridPageSelector,
} from '@mui/x-data-grid-pro';
import { useLazyGetAzentaFileQualityQuery } from "features/api/blueSlice.ts";
import { useGetAzentaDataQuery, useGetAzentaFilesQuery } from "features/api/externalSlice.ts";
import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  DialogActions,
  DialogContent,
  FormControlLabel,
  GlobalStyles,
  IconButton,
  Pagination as MuiPagination,
  Stack,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { ArrowBackIos, KeyboardArrowRight, WarningAmber } from "@mui/icons-material";
import { blue } from "./Colors.js";

import { useImportDNALCMutation } from "features/api/blueSlice.ts";
import { selectProjectId } from "features/api/apiSlice.ts";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";

const formatDate=(dateString)=>{
  const date=new Date(dateString);
  return date.toLocaleDateString('en-us',{
    month:'short',
    day:'2-digit',
    year:'numeric'
  })
}

const columns=[
    {field:'number', headerName:'Tracking #', minWidth:'130', cellClassName:'link-format'},
    {field: 'date', headerName:'Date', valueFormatter: (value) => {
              if (value == null) {
                return '';
              }
              return formatDate(value);
            },},
    {field:'name', headerName:'Name', minWidth:'156'},
    {field:'institution', headerName:'Institution', minWidth:'234'}
]


function CustomToolBar(){
    return (
        <GridToolbarContainer sx={{justifyContent:'start', flexWrap:'nowrap'}}> 
             <GridToolbarQuickFilter />
             {/* <Stack direction={'row'} gap={1}>
             <GridToolbarFilterButton/>
            <GridToolbarColumnsButton/>
           </Stack> */}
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
     fileQuality, 
     setFileQuality,
     isFilesLoading
    }=props
  const [checked, setChecked] = React.useState();

  
  

  if (!rowParams || isFilesLoading) {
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
    <Button variant='text' startIcon={<ArrowBackIos></ArrowBackIos>} onClick={backClick}>Back</Button>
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
      {/* <Button onClick={handleSelectAll} sx={{fontFamily:'poppins', textTransform:'none', color:blue}}>
        {selectedFiles.length === fileKeys.length ? "Deselect All" : "Select All"}
      </Button> */}
      </Box>
      </Stack> 
       <FormControlLabel
      label='Select All'
      control={<Checkbox
      checked={(selectedFiles.length === fileKeys.length)}
      onChange={handleSelectAll}
      ></Checkbox>}
      >

      </FormControlLabel>
      <Stack gap={1} sx={{display:'flex', flexFlow:'row wrap', overflowY:'auto'}}>
    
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
      </Stack>
      
    </Stack>
  )
}
function ListViewCell(params){
const {handleClick, ...other}=params
  const date=formatDate(params.row.date)
  const apiRef=useGridApiContext();
   const currentPage=useGridSelector(apiRef, gridPageSelector)
   
  //  useEffect(()=>{
  //     const first=document.getElementsByClassName('MuiDataGrid-row--firstVisible');
  //   const element=first[0]? first[0]?.getElementsByClassName('MuiDataGrid-cell--textLeft'):[];
  //    if (element[0]){
  //     element[0].setAttribute('tabIndex', 0)
  //   }
  //  }, [currentPage])
  return(
    <Stack direction='row' sx={{flexWrap:'nowrap', width:'inherit'}}>
      <Box sx={{flex:1, justifyContent:'center', display:"inline-block", maxWidth:'90%'}}>
      <Stack direction={'row'} gap={1}>
      <Typography variant='body2' className="link-format">{params.row.number}</Typography>
      <Typography variant="body2">-</Typography>
      <Typography variant="body2" fontWeight={500} textOverflow={'ellipsis'}>{params.row.name}</Typography>
      </Stack>
      
      
      <Typography noWrap variant="body2" textOverflow={'ellipsis'} sx={{textTransform:'capitalize'}}>{params.row.institution}</Typography>
      <Typography variant="body2">{date}</Typography>
    
    </Box>
    <Box>
       <IconButton
        aria-label="More options"
        onClick={(event) => {
          event.stopPropagation();
          handleClick(params)
        }}
        sx={{ mr: -0.75 }}
      >
      <KeyboardArrowRight/>
      </IconButton>
    </Box>
    
   </Stack>
  )
  
}

 
export default function DNALCGrid(props) {
    const {handleClose}=props
    const theme=useTheme();
    const largeScreen=useMediaQuery(theme.breakpoints.up('md'))
    const [rowParams, setRowParams] = React.useState(null);
    const [selectedFiles, setSelectedFiles] = React.useState([]);
    const [fileQuality, setFileQuality] = React.useState({});
    const [anySelected, setAnySelected]= useState(false);
    const dispatch=useAppDispatch();
      const apiRef=useGridApiRef();
    const first=document.getElementsByClassName('MuiDataGrid-row--firstVisible');
    const element=first[0]? first[0]?.getElementsByClassName('MuiDataGrid-cell--textLeft'):[];
 const handleDialogClose=()=>{
  setRowParams(null)
  handleClose()
 }
    //  const currentPage=useGridSelector(apiRef, gridPageSelector)
  //  console.log(currentPage)
// console.log(element)
//    useEffect(()=>{
//     if (element[0]){
//       element[0].setAttribute('tabIndex', 0)
//     }
//    },[element])

      
    const handleRowClick= (params) => {
        setRowParams(params.row)
    }
   
    const listColDef = useMemo(
  ()=>({
  field: 'listCell',
  headerName:'DNALC Files',
  renderCell: (params)=><ListViewCell {...params} handleClick={handleRowClick}/>,
}),[]);

    useEffect(()=>{
        if (selectedFiles.length>0){
          setAnySelected(true)
        }else{
          setAnySelected(false)
        }
    }, [selectedFiles])
  
    const { data: files, isLoading: isFilesLoading } = useGetAzentaFilesQuery(rowParams?.id);
    const [getQuality, { fileData, error, isLoading }] = useLazyGetAzentaFileQualityQuery();
    useEffect(() => {
      const fetchQualityData = async () => {
        if (files && Object.keys(files).length && rowParams?.id) {
          try {
            const result = await getQuality({
              o: rowParams?.id?.toString(),
              f: Object.keys(files),
            }).unwrap();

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

    const addToProject = async() => {
      try {
        let resp
        if (anySelected) {
        resp= await importDNALC({"o": rowParams.id.toString(), "f": selectedFiles, "pid": pid})
      dispatch(showSnackbar('DNALC files added to project.', 'success'));
     
      }else{
        resp= await importDNALC({"o": rowParams.id.toString(), "f": Object.keys(files), "pid": pid})
      dispatch(showSnackbar('DNALC files added to project.', 'success'));
     
      }
      } catch (error) {
        
      }
      
    }
    const addHighQuality=async()=>{
     const filteredObj=Object.fromEntries(
      Object.entries(fileQuality).filter(([key, value])=>value==false)
     );
     try{
      let resp
      resp=await importDNALC({"o": rowParams.id.toString(), "f": Object.keys(filteredObj), "pid": pid});
      dispatch(showSnackbar('DNALC files added to project.', 'success'));
     }catch(err){
      console.error(err)
     }
     
    
    }
    /*const [data, setData] = React.useState();
    useEffect(() => {
      (async () => {
        const result = await getAzentaData();
        setData(result);
      })();
    }, []);*/
    const { data, isLoading: isDataLoading } = useGetAzentaDataQuery();
    // if (!data) {
    //   return (
    //     <Box sx={{ display: 'flex', minHeight:'200px' }}>
    //       <CircularProgress sx={{ margin: '0 auto' }} />
    //     </Box>
    //   );
    // }
    
    return(
      <Fragment>
<DialogContent sx={{py:0, height:'100%', overflowY:'hidden', maxHeight:'900px', minHeight:'200px'}}>
<Box sx={{ 

  
  '& .link-format':{
    textDecoration:'underline',
    fontWeight:500,
    
  }
  }}>
    <DataGridPro
    loading={isDataLoading}
  rowHeight={100}
  disableVirtualization
      rows={data||[]}
      columns={columns}
      apiRef={apiRef}
      autoPageSize
      pagination
      disableColumnMenu
      density="compact"
      hideFooterSelectedRowCount
      disableDensitySelector
      unstable_listColumn={listColDef}
      onRowClick={handleRowClick}
      
      unstable_listView={true}
    
      slots={{ toolbar: CustomToolBar,
        
       }}
      slotProps={{
          loadingOverlay: {
          variant: 'skeleton',
         noRowsVariant: 'skeleton',
      },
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
      files={files}
      fileQuality={fileQuality}
      setFileQuality={setFileQuality}
      isFilesLoading={isFilesLoading}
      />
    }
</Box>
</DialogContent>
<DialogActions sx={{pb:2}}>
  <Stack gap={1} alignItems={'end'}>
  {rowParams &&
  <Stack sx={{pr:1}} gap={1} direction={'row'}>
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
  <Box>
  <Button 
  onClick={handleClose} 
  size="small" 
  variant="text"
>
    Close
  </Button>
  </Box>
</Stack>
 
    
</DialogActions>
</Fragment>
    );
}
