//import { Add } from "@mui/icons-material";
import { AddCircle } from "@mui/icons-material";
import { Box, IconButton, Menu, MenuItem, Tooltip } from "@mui/material";
import {Link as RouterLink } from "react-router-dom";
import React, { Fragment, useState } from "react";
//import { forwardRef } from "react";
import { darkBlue } from "../BlueLine/components/Colors";



export default function UserDashCreateIconButton(props){
    //const {title, menuOptions, ...other}=props
    const {title, menuOptions} = props;
    const [anchorEl, setAnchorEl] = useState(null);
    //const [selected, setSelected]=useState(null)
    const open = Boolean(anchorEl);
    const handleClick = (event) => {
      setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
      setAnchorEl(null);
    };
    return(
        <Fragment>
            <Box>
                <Tooltip title={`Create`} placement="right" arrow>
            <IconButton
            aria-label={`create ${title} menu`} 
            aria-haspopup="true"
            aria-expanded={open ? 'true' : undefined}
            aria-controls={open ? `create ${title} menu` : undefined}

             onClick={handleClick}
             sx={{
                color:darkBlue
             }}
             >
                <AddCircle/>
            </IconButton>
            </Tooltip>
            </Box>
            <CustomMenu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            id={`create-${title}-menu`}
            transformOrigin={{ horizontal: 'center', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'center', vertical: 'bottom' }}
            menuOptions={menuOptions}
            ></CustomMenu>
        </Fragment>
        
    )

}

function CustomMenu(props){
   const {menuOptions=[], ...other}=props
//    console.log(props)
    return(
        <Menu
      
        {...other}
        >
            {menuOptions.map((item, index)=>{
                return(
                    <CustomMenuItems key={index} link={item.link}>
                        {item.label}
                    </CustomMenuItems>
                )
            })}

        </Menu>
    )
}
function CustomMenuItems(props){
    //const {children, link, ...other}=props;
    const {children, link} = props;
    return(
        <MenuItem
        component={RouterLink}
        to={link}
        autoFocus
        role="menuitem"
        >
            {children}
        </MenuItem>
    )
}
