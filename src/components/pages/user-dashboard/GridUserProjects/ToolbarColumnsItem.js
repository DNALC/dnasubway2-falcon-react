import React, { Fragment } from "react";
import {
    //GridColumnIcon,
    useGridApiContext,
    useGridSelector,
    gridColumnDefinitionsSelector,
    gridColumnVisibilityModelSelector,
  } from '@mui/x-data-grid-pro';
import { ToolbarButton } from "./ToolbarButton";
import { DrawerHeader, ProjectDrawer } from "./ProjectDrawer";
import { List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography } from "@mui/material";
import { CheckBox, CheckBoxOutlineBlank, ViewWeek } from "@mui/icons-material";
//import { ViewWeekOutlined } from "@mui/icons-material";


  export function ToolbarColumnsItem(props){
    const { listView } = props;
    const [open, setOpen] = React.useState(false);
    const apiRef = useGridApiContext();
    const columns = useGridSelector(apiRef, gridColumnDefinitionsSelector);
    const columnVisibilityModel = useGridSelector(
      apiRef,
      gridColumnVisibilityModelSelector,
    );
  
    const toggleFieldVisibility = (field) => {
      apiRef.current.setColumnVisibility(
        field,
        columnVisibilityModel[field] === false,
      );
    };
    return(
        <Fragment>
            <ToolbarButton label='Column Visibility' onClick={() => setOpen(true)}>
                <ViewWeek fontSize='small'/>
            </ToolbarButton>
            <ProjectDrawer
                anchor={listView ? 'bottom' : 'right'}
                open={open}
                onClose={()=>setOpen(false)}
            >
                <DrawerHeader>
                    <Typography>
                        Fields
                    </Typography>
                </DrawerHeader>
                <List>
                {columns.map((column) => {
            const isVisible = columnVisibilityModel[column.field] !== false;
            return (
              <ListItem key={column.field} disablePadding>
                <ListItemButton
                  onClick={() => toggleFieldVisibility(column.field)}
                  disabled={column.hideable === false}
                >
                  <ListItemIcon>
                    {isVisible ? (
                      <CheckBox color="primary" />
                    ) : (
                      <CheckBoxOutlineBlank />
                    )}
                  </ListItemIcon>
                  <ListItemText>{column.headerName || column.field}</ListItemText>
                </ListItemButton>
              </ListItem>
            );
          })}
                </List>
            </ProjectDrawer>
        </Fragment>
    )
  }
