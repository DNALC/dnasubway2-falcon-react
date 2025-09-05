import {
  Button,
  IconButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Tooltip,
  Typography,
} from "@mui/material";
import React, { Children, useState } from "react";
import { Icon } from "../Icons";
import { MoreVert } from "@mui/icons-material";

/**
 * CustomGridMenu is a reusable component that renders an icon button which, when clicked,
 * displays a dropdown menu with customizable menu items and optional children.
 * Used in CustomGridCell to provide additional actions for grid rows.
 * @component
 * @param {Object} props - The component props.
 * @param {Array<{
 *   label: string,
 *   icon: React.ReactNode,
 *   onClick: function,
 *   disabled?: boolean
 * }>} props.items - Array of menu item objects, each containing a label, icon, onClick handler, and optional disabled state.
 * @param {React.ReactNode} [props.children] - Optional additional elements to render inside the menu.
 * param {...any} [props.other] - Additional props spread to the root element.
 * @returns {JSX.Element} The rendered CustomGridMenu component.
 */
export function CustomGridMenu(props) {
  const { children, items, ...other } = props;
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleItemClick = (onClick) => {
    onClick();
    handleClose();
  };
  return (
    <span>
      <Tooltip title="Actions" arrow placement="left">
        <IconButton
          aria-label="open-menu"
          aria-haspopup="true"
          aria-expanded={open ? "true" : undefined}
          onClick={handleClick}
          aria-controls="grid-menu"
        >
          <MoreVert
            sx={{ border: "solid 2px #757575", borderRadius: "50px" }}
          />
        </IconButton>
      </Tooltip>
      <Menu
        id="grid-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        aria-label="grid-menu"
      >
        {items.map((item, index) => {
          return (
            <MenuItem
              key={index}
              onClick={() => handleItemClick(item.onClick)}
              disabled={item?.disabled || false}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <Typography variant="body2" fontWeight={500}>
                {item.label}
              </Typography>
            </MenuItem>
          );
        })}
        {children}
      </Menu>
    </span>
  );
}
export function CustomMenuItem(props) {
  const { icon, label, onClick, onClose } = props;
  const clickHandler = () => {
    onClick();
    onClose();
  };
  return <MenuItem onClick={clickHandler()}>{label}</MenuItem>;
}
