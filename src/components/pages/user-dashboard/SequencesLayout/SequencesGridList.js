import { Visibility } from "@mui/icons-material";
//import { Typography } from "@mui/material";
import { Box, IconButton, Link, Stack } from "@mui/material";
//import { gridColumnVisibilityModelSelector, gridDensitySelector, useGridApiContext, useGridSelector } from "@mui/x-data-grid-pro";

function Card(props){
    const { children, ...other } = props;
    return (
      <Stack
        direction="row"
        gap={2}
        sx={{
          alignItems: 'center',
          width: '100%',
          height: '100%',
          ...(other.sx || {}),
        }}
        {...other}
      >
        {children}
      </Stack>
    );
}
  
function CardContent(props) {
    const { children, ...other } = props;
    return (
      <Stack gap={0.25} sx={{ flexGrow: 1, ...(other.sx || {}) }} {...other}>
        {children}
      </Stack>
    );
  }
  
function CardTitle(props) {
    const { children, ...other } = props;
    return (
        <Box>
        <Link 
         href={`/sequences/view`}
         style={{
             textDecoration: "underline",
             color: "inherit",
             width: "100%",
             display: "block",
             fontWeight:'500',
             fontFamily:'poppins',
           }}
         {...other}>
       
 
             {children}
         
         </Link>
        </Box>
    );
  }
  export default function SequencesGridList(props){
    const { onOpenActions, ...params } = props;
    //const apiRef = useGridApiContext();
    //const density = useGridSelector(apiRef, gridDensitySelector);
    /*const columnVisibilityModel = useGridSelector(
      apiRef,
      gridColumnVisibilityModelSelector,
    );*/

    //const showCreatedBy = columnVisibilityModel.createdBy !== false;
    //const showSize = columnVisibilityModel.size !== false;
    //const showCreatedAt = columnVisibilityModel.createdAt !== false;
    //const showUpdatedAt = columnVisibilityModel.updatedAt !== false;
    //const showThumbnail = density === 'comfortable';

    return(
        <Card>
            
            <CardContent>
                <CardTitle params={params}>{params.row.name}</CardTitle>
                <IconButton><Visibility/></IconButton>
            </CardContent>
        </Card>
    )

}
