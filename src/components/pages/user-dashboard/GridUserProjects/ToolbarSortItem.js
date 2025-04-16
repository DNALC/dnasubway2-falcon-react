import { GridArrowDownwardIcon, GridArrowUpwardIcon, gridColumnDefinitionsSelector, gridSortModelSelector, useGridApiContext, useGridSelector } from "@mui/x-data-grid-pro";
import React, { Fragment, useState } from "react";
import { ToolbarButton } from "./ToolbarButton";
import { Badge, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography } from "@mui/material";
//import { SwapVert } from "@mui/icons-material";
import { Sort } from "@mui/icons-material";
import { DrawerHeader, ProjectDrawer } from "./ProjectDrawer";

export function ToolbarSortItem(props){
    const {listView} = props;
    const [open, setOpen] = useState(false);
    const apiRef = useGridApiContext();
    const fields = useGridSelector(apiRef, gridColumnDefinitionsSelector);
    const sortModel = useGridSelector(apiRef, gridSortModelSelector);
    const sortableFields = fields.filter((field) => field.sortable);
    const sortCount = sortModel.length;
    

  const handleSortChange = (field, sort) => {
    apiRef.current.sortColumn(field, sort, true);
  };

  return(
    <Fragment>
        <ToolbarButton label='Sort' onClick={() => setOpen(true)}>
        <Badge badgeContent={sortCount} color="warning" variant="dot">
          <Sort fontSize="small"/>
        </Badge>
      </ToolbarButton>
      <ProjectDrawer
           anchor={listView ? 'bottom' : 'right'}
           open={open}
           onClose={() => setOpen(false)}
      >
        <DrawerHeader>
            <Typography>Sort by</Typography>
        </DrawerHeader>
        <List>
        {sortableFields.map((field) => {
            const fieldIndexInSortModel = sortModel.findIndex(
              (sort) => sort.field === field.field,
            );
            const fieldInSortModel = sortModel[fieldIndexInSortModel];
            let nextSort = 'asc';

            if (fieldInSortModel) {
              nextSort = fieldInSortModel.sort === 'asc' ? 'desc' : null;
            }
            return(
                <ListItem key={field.field} disablePadding>
                <ListItemButton
                  onClick={() => handleSortChange(field.field, nextSort)}
                >
                  <ListItemIcon>
                    {fieldInSortModel && (
                      <Badge
                        badgeContent={
                          sortCount > 1 ? fieldIndexInSortModel + 1 : null
                        }
                      >
                        {fieldInSortModel.sort === 'asc' ? (
                          <GridArrowUpwardIcon />
                        ) : (
                          <GridArrowDownwardIcon />
                        )}
                      </Badge>
                    )}
                  </ListItemIcon>
                  <ListItemText>{field.headerName}</ListItemText>
                </ListItemButton>
              </ListItem>
            )

        })}
        </List>
      </ProjectDrawer>
    </Fragment>
  )


}
