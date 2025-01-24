import React, { useContext } from "react";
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
} from '@mui/x-data-grid-pro';
import { getAzentaData, getAzentaFiles, postData, getData } from "../../FetchData";
import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  GlobalStyles,
  Pagination as MuiPagination,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { ArrowBackIos, WarningAmber } from "@mui/icons-material";
import { blue } from "./Colors.js";
import { ProjectDataContext } from "../Starter";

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
function DetailPage({  rowParams, setRowParams }) {
  const [checked, setChecked] = React.useState();
  const [files, setFiles] = React.useState(null);
  const [selectedFiles, setSelectedFiles] = React.useState([]);
  const [fileQuality, setFileQuality] = React.useState({});
  const {pid}=useContext(ProjectDataContext)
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
            o: rowParams.id.toString(),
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
  const addToProject = () => {
    if (selectedFiles.length > 0) {
      postData("dnalc_import", {"o": rowParams.id.toString(), "f": selectedFiles, "pid": pid});
    }
  }
  return(
    <Stack direction={'column'} sx={{fontFamily:'poppins'}}> 
   
    <Box sx={{pb:2}}>
    <Button style={{fontFamily:'poppins', textTransform:'none', color:blue}} startIcon={<ArrowBackIos></ArrowBackIos>} onClick={() => setRowParams(null)}>Back</Button>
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
      <Box display={'flex'}>
      <Button variant="contained" size='small' disabled={!selectedFiles} sx={{background:blue, fontFamily:'poppins', textTransform:'none'}} onClick={addToProject}>
        Add to Project
      </Button>
      </Box>
      <Box>
      <Button onClick={handleSelectAll} sx={{fontFamily:'poppins', textTransform:'none', color:blue}}>
        {selectedFiles.length === fileKeys.length ? "Deselect All" : "Select All"}
      </Button>
      </Box>
      </Stack>
      <Box style={{display:'flex', flexDirection:'row', flexWrap:'wrap'}}>
        {Object.entries(files).map(([id, fileName]) => (
          <div key={id} style={{minWidth:'200px'}} >
            <FormControlLabel
            sx={{fontFamily:'poppins'}}
              label={
                <span style={{ display: "flex", alignItems: "center" }}>
                  {fileName}
                  {id in fileQuality && fileQuality[id] && (
                    <Tooltip title="Low quality">
                      <WarningAmber style={{ color: "orange", marginLeft: "8px" }} />
                    </Tooltip>
                  )}
                </span>
              }
              control={<Checkbox  name={id} checked={selectedFiles.includes(id)} onChange={handleCheckboxChange}></Checkbox>}
            />
          </div>
	))}
      </Box>
      
    </Stack>
  )
}
function Pagination({ page, onPageChange, className }) {
  const apiRef = useGridApiContext();
  const pageCount = useGridSelector(apiRef, gridPageCountSelector);

  return (
    <MuiPagination
      color="primary"
      defaultPage={1}
      siblingCount={1}
      className={className}
      count={pageCount}
      page={page + 1}
      onChange={(event, newPage) => {
        onPageChange(event, newPage - 1);
      }}
    />
  );
}
function CustomPagination(props) {
  return <GridPagination ActionsComponent={Pagination} {...props} />;
}

export default function DNALCGrid() {
    const [rowParams, setRowParams] = React.useState(null);
    const handleRowClick= (params) => {
        setRowParams(params.row)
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
        <Box sx={{ display: 'flex' }}>
          <CircularProgress sx={{ margin: '0 auto' }} />
        </Box>
      );
    }
    
    return(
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
          border:'none',
          boxshadow:'none',
          fontFamily:'poppins',
          visibility: !rowParams ? 'visible' : 'hidden',
          position: !rowParams ? 'relative' : 'absolute',
          top: !rowParams ? 'auto' : '-9999px',
        }}
    ></DataGridPro>
    {rowParams && 
      <DetailPage rowParams={rowParams} setRowParams={setRowParams} />
    }
</Box>
    );
}
