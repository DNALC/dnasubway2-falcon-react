import React, { Fragment } from "react";
import {
    GridClearIcon,
    GridDeleteIcon,
    GridToolbarContainer,
    GridToolbarQuickFilter,
    selectedGridRowsSelector,
    useGridApiContext,
    useGridSelector,
  } from '@mui/x-data-grid-pro';
import { ToolbarButton } from "./ToolbarButton";
import { Box, iconButtonClasses, outlinedInputClasses, Typography } from "@mui/material";
import { ToolbarColumnsItem } from "./ToolbarColumnsItem";
import { ToolbarFilterItem } from "./ToolbarFilterItem";
import { ToolbarSortItem } from "./ToolbarSortItem";
import { darkBlue } from "components/pages/BlueLine/components/Colors";

export function Toolbar(props){
    //const { listView = false, container, handleUpload, handleDelete } = props;
    const { listView = false, handleDelete } = props;
    const apiRef = useGridApiContext();
    const selectedRows = useGridSelector(apiRef, selectedGridRowsSelector);
    const selectionCount = selectedRows.size;
    const showSelectionOptions = selectionCount > 0;
  
    const handleClearSelection = () => {
      apiRef.current.setRowSelectionModel([]);
    };
  
    const handleDeleteSelectedRows = () => {
      handleClearSelection();
      handleDelete?.(Array.from(selectedRows.keys()));
    };
  
    const itemProps = {
      listView,

    };
    return(
        <GridToolbarContainer
            sx={{
                fontFamily:'poppins',
                borderBottom: '1px solid',
                borderColor: 'divider',
                minHeight: 45,
                px: 0.5,
                py: 0.25,
                pb:1,
                gap: 0,
            }}
        >{showSelectionOptions ? (
            <Fragment>
                <ToolbarButton sx={{ mr: 0.5 }} onClick={handleClearSelection}>
                    <GridClearIcon fontSize="small"></GridClearIcon>
                </ToolbarButton>
                <Typography>{selectionCount} selected</Typography>
                <ToolbarButton sx={{ ml: 'auto' }} onClick={handleDeleteSelectedRows}>
                <GridDeleteIcon fontSize="small" />
          </ToolbarButton>
            </Fragment>
        ):(
            <Fragment>
                <Box
                 sx={{ ml: 0.5, flex: 1, display: 'flex', justifyContent: 'space-between' }}
                >
                    <GridToolbarQuickFilter
                    variant="outlined"
                    fontFamily='poppins'
                    size='small'
                    color={darkBlue}
                    sx={{
                        width: '100%',
                        maxWidth: 260,
                        pb: 0,
                        [`& .${iconButtonClasses.root}`]: {
                          mr: -0.5,
                        },
                        [`& .${outlinedInputClasses.root}`]: {
                          px: 1,
                          fontSize:'14px',
                          gap:'6px'
                        },
                        [`& .${outlinedInputClasses.notchedOutline}`]: {
                          display: 'none',
                        },
                        [`& .${outlinedInputClasses.root}.Mui-focused .${outlinedInputClasses.notchedOutline}`]:
                          {
                            display: 'block',
                          },
                      }}
                    />
                    <Box sx={{display:'flex', flex:1, justifyContent:'end'}} >
                      <ToolbarSortItem {...itemProps}/>
                       <ToolbarFilterItem {...itemProps}/>
                      <ToolbarColumnsItem {...itemProps}/>
                   
                    
                    </Box>
                    
                </Box>
            </Fragment>
        )}
            
        </GridToolbarContainer>
    )

}
