import React, { Fragment } from "react";
import { DrawerHeader, ProjectDrawer } from "./ProjectDrawer";
import { List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography } from "@mui/material";
//import { Preview } from "@mui/icons-material";
import { Delete, Info } from "@mui/icons-material";

function DrawerContent(props){
    const { params, onPreview} = props;
    return(
        <Fragment>
            <DrawerHeader>
                
            <Typography variant='h6'>{params.row.title}</Typography>
            </DrawerHeader>
            <List>
                <ListItem disablePadding>
                    <ListItemButton onClick={onPreview}>
                        <ListItemIcon>
                            <Info/>
                        </ListItemIcon>
                        <ListItemText>More Details</ListItemText>
                    </ListItemButton>

                </ListItem>
                {false && <ListItem disablePadding>
                    <ListItemButton>
                        <ListItemIcon>
                            <Delete/>
                        </ListItemIcon>
                        <ListItemText>Delete</ListItemText>
                    </ListItemButton>

                </ListItem>}
               
            </List>
        </Fragment>
    )
}

export function ActionDrawer(props){
    const { params, onPreview, onRename, onDelete, ...other } = props;
    return(
        <ProjectDrawer anchor='bottom' {...other}>
            {params && (
                <DrawerContent
                params={params}
                onPreview={onPreview}
                />
            )}
        </ProjectDrawer>
    )
}
