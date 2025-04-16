//import { GridFilterListIcon } from "@mui/x-data-grid-pro";
import { gridFilterActiveItemsSelector, useGridApiContext, useGridSelector } from "@mui/x-data-grid-pro";
import React, { Fragment, useState } from "react";
import { ToolbarButton } from "./ToolbarButton";
import { Badge, List, ListItem, ListItemButton, ListItemIcon, ListItemText, ListSubheader, Typography } from "@mui/material";
import { DrawerHeader, ProjectDrawer } from "./ProjectDrawer";
import { PROJECT_TYPE_ICON } from "./ProjectIcon";
import { CheckBox, CheckBoxOutlineBlank, FilterAlt } from "@mui/icons-material";

/*const DATE_CREATED_FILTERS = [
    {
      label: 'All',
      id: 'all',
    },
    {
      label: 'Today',
      id: 'today',
      operator: 'onOrAfter',
      value: new Date(new Date().setHours(0, 0, 0, 0)).toISOString(),
    },
    {
      label: 'Last week',
      id: 'last-week',
      operator: 'onOrAfter',
      value: new Date(
        new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).setHours(0, 0, 0, 0),
      ).toISOString(),
    },
    {
      label: 'Last month',
      id: 'last-month',
      operator: 'onOrAfter',
      value: new Date(
        new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).setHours(0, 0, 0, 0),
      ).toISOString(),
    },
    {
      label: 'Last 3 months',
      id: 'last-3-months',
      operator: 'onOrAfter',
      value: new Date(
        new Date(Date.now() - 3 * 30 * 24 * 60 * 60 * 1000).setHours(0, 0, 0, 0),
      ).toISOString(),
    },
  ];*/

  export function ToolbarFilterItem(props){

    const { listView} = props;
    const [open, setOpen] =useState(false);
    const apiRef = useGridApiContext();
    const activeFilters = useGridSelector(apiRef, gridFilterActiveItemsSelector);
    const currentProjectTypeFilter =
      activeFilters.filter((filter) => filter.field === 'type')?.[0]?.value ?? [];
    /*const currentDateCreatedFilter = activeFilters.find(
      (filter) => filter.field === 'date',
    );*/
  
    /*const applyDateCreatedFilter = (filterItem) => {
        if (currentDateCreatedFilter) {
          apiRef.current.deleteFilterItem(currentDateCreatedFilter);
        }
    
        apiRef.current.upsertFilterItem({
          field: 'date',
          ...filterItem,
        });
      };
    
      const resetDateCreatedFilter = () => {
        if (currentDateCreatedFilter) {
          apiRef.current.deleteFilterItem(currentDateCreatedFilter);
        }
      };*/
    
  const applyProjectTypeFilter = (projectType, enable) => {
    apiRef.current.upsertFilterItem({
      id: 'project-type',
      field: 'type',
      operator: 'isAnyOf',
      value: enable
        ? [...currentProjectTypeFilter, projectType]
        : currentProjectTypeFilter.filter((type) => type !== projectType),
    });
  };

  /*const clearFilters = () => {
    apiRef.current.setFilterModel({
      items: [],
    });
  };*/
  return(
    <Fragment>
        
         <ToolbarButton label='Filter' sx={{mx:1}} onClick={() => setOpen(true)}>
        <Badge badgeContent={activeFilters.length} color="warning" variant="dot">
          <FilterAlt fontSize="small" />
        </Badge>
      </ToolbarButton>
      <ProjectDrawer
        anchor={listView ? 'bottom' : 'right'}
        open={open}
       
        onClose={() => setOpen(false)}>
            <DrawerHeader>
                <Typography>Filters</Typography>
            </DrawerHeader>
            <List
            disablePadding
            subheader={
                <ListSubheader
                component="div"
                id="nested-list-subheader"
                sx={{
                  top: 57,
                }}
                >
                    Project types
                </ListSubheader>
            }>
               {Object.entries(PROJECT_TYPE_ICON).map((type)=>{
                const typeColor=type[1].color
                 const isActive = currentProjectTypeFilter.includes(type[0]);
                 return(
                    <ListItem disablePadding key={type[0]}>
                        <ListItemButton onClick={() => applyProjectTypeFilter(type[0], !isActive)}>
                            <ListItemIcon>
                            {isActive ? (
                      <CheckBox sx={{fill:typeColor}} />
                    ) : (
                      <CheckBoxOutlineBlank />
                    )}
                            </ListItemIcon>
                            <ListItemText>
                                {type[0]} Line
                            </ListItemText>
                        </ListItemButton>
                    </ListItem>
                 )

               })}
                <ListItem>

                </ListItem>
            </List>
      </ProjectDrawer>
    </Fragment>
  )
  }
