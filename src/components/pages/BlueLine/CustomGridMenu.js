import { Button, IconButton, Menu, Tooltip } from "@mui/material";
import React, { Children, useState } from "react";
import { Icon } from "../Icons";
import { MoreVert } from "@mui/icons-material";

export function CustomGridMenu(props){
    const {children,items, ...other}=props
const [anchorEl, setAnchorEl]=useState(null);
const open=Boolean(anchorEl);
const handleClick=(event)=>{
    setAnchorEl(event.currentTarget);
};
const handleClose=()=>{
    setAnchorEl(null)
};
return(
    <span>
        <Tooltip
        title='View Menu'
        >

        
        <IconButton
        aria-label="open-menu"
        onClick={handleClick}
        >
            <MoreVert></MoreVert>
        </IconButton>
        </Tooltip>
        <Menu
        id="grid-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        aria-label="grid-menu"
        >
            {items.map((item)=>{
                
                return(
                  <MenuItem
                  
                  >
                  {item.label}
                </MenuItem>  
                )
                
            })}
        </Menu>
        
    </span>
   
)

}
export function MenuItem(props){
    const {icon, label, onClick, onClose}=props;
    const clickHandler=()=>{
        onClick();
        onClose();
    }
     return(
        <MenuItem
        onClick={clickHandler()}
        
        >
        {label}
        </MenuItem>
     )

}
