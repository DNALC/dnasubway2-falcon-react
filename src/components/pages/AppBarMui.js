import Logo from "components/common/Logo";
import React, { useEffect, useMemo, useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
//import Avatar from '@mui/material/Avatar';
import Button from "@mui/material/Button";
//import Tooltip from '@mui/material/Tooltip';
import MenuItem from "@mui/material/MenuItem";
//import AdbIcon from '@mui/icons-material/Adb';
//import { Divider, List, ListItem, ListItemButton, ListItemText } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import { darkBlue, offWhite } from "./BlueLine/components/Colors.js";
import { api, useGetProfileQuery } from "features/api/apiSlice.ts";
import {
  useGuestLoginMutation,
  useLogoutMutation,
} from "features/api/profileSlice.ts";
import { useAppDispatch } from "app/hooks.ts";
import { Drawer, Stack } from "@mui/material";
import { Close, KeyboardArrowDown } from "@mui/icons-material";
import { NavLink } from "react-router-dom";
import ConfirmationModal from "./BlueLine/ConfirmationModal.js";
//const pages = ['Projects', 'About', 'Resources'];
//const container=document.querySelector('main')
//const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];
/*const settingsLinks = {
    'Profile': '',
    'Account': '',
    'Dashboard': '/dashboard',
    'Logout': '/backend/logout',
};*/
function getUrl() {
  let startURL = document.createElement("a");
  startURL.href = "https://dnasubwayv2.dnalc.org/pages/starter?pid=1228";
  let url = document.createElement("a");
  url.href = startURL.origin;
  if (url.port) {
    url.port = "8000";
  }
  url.pathname = "/backend";

  return url.href;
}

/**
 * AppBarMui is a responsive application bar component for the website.
 * It displays navigation links and user actions based on authentication state.
 *
 * Features:
 * - Shows different navigation options for authenticated and guest users.
 * - Handles guest login, logout, and navigation.
 * - Responsive design with a Drawer for mobile navigation.
 * - Includes a confirmation modal for sign out.
 *
 * @component
 * @returns {JSX.Element} The rendered AppBar component.
 */
export default function AppBarMui() {
  const [data, setData] = useState(null);
  const [guestLogin, { ...guestOther }] = useGuestLoginMutation();
  const [logout, { ...logoutOther }] = useLogoutMutation();
  const [confirmOpen, setConfirmOpen] = useState(false);
  //const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const profileState = api.endpoints.getProfile.useQueryState().isError;
  const dispatch = useAppDispatch();
  const handleLogout = () => {
    logout()
      .unwrap()
      .then((payload) => dispatch(api.util.resetApiState()))
      .then(() => navigate("/"))
      .catch((err) => console.error(err));
  };
  const handleConfirmOpen = () => {
    setConfirmOpen(true);
  };
  const handleGuestLogin = () => {
    guestLogin()
      .unwrap()
      .then((payload) => dispatch(api.endpoints.getProfile.initiate()))
      .then(() => navigate("/dashboard"))
      .catch((error) => console.error(error));
  };
  const pageLinks = useMemo(
    () =>
      profileState
        ? [
            <NavButton key="help" link="/help" page="Help" />,
            <ActionButton
              key="1"
              action={handleGuestLogin}
              page="Continue as Guest"
            />,
            <NavButton key="2" link="/create-account" page="Create Account" />,
            <NavButton key="3" link="/sign-in" page="Sign In" />,
          ]
        : [
            <NavButton key="help" link="/help" page="Help" />,
            <NavButton key="feedback" link="/feedback" page="Contact Us" />,
            <NavButton key="4" link="/dashboard" page="Dashboard" />,
            <MenuButton
              key="5"
              label="Create Project"
              id="create-project"
              links={[
                { id: "blue-line", page: "Blue Line", link: "/create/blue" },
                {
                  id: "purple-line",
                  page: "Purple Line (beta)",
                  link: "/create/purple",
                },
              ]}
            />,
            <ActionButton key="6" action={handleConfirmOpen} page="Sign Out" />,
          ],
    [profileState, logout, guestLogin]
  );
  const [open, setOpen] = useState(false);
  const [anchorElNav, setAnchorElNav] = React.useState(null);

  //const [anchorElUser, setAnchorElUser] = React.useState(null);
  const handleOpenNavMenu = () => {
    setOpen(true);
  };
  /*const handleOpenUserMenu = (event) => {
        //setAnchorElUser(event.currentTarget);
      };*/

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
    // if (link) {
    //   navigate(link);
    // }
  };
  const handleClick = (link) => {
    if (link && typeof link === "string") {
      navigate(link);
    } else if (link) {
      link();
      // document.location.href = "/";
    }
    setAnchorElNav(null);
  };

  //const [mobileOpen, setMobileOpen] = React.useState(false);

  /*const handleDrawerToggle = () => {
        //setMobileOpen((prevState) => !prevState);
      };*/

  /*const drawer = (
        <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center' }}>
          <Typography variant="h6" sx={{ my: 2 }}>
            MUI
          </Typography>
          <Divider />
          <List>
            {pages.map((item) => (
              <ListItem key={item} disablePadding>
                <ListItemButton sx={{ textAlign: 'center' }}>
                  <ListItemText primary={item} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      );*/

  getUrl();

  return (
    <AppBar
      component="header"
      role="banner"
      position="sticky"
      sx={{ backgroundColor: darkBlue, boxShadow: "none" }}
    >
      <Container maxWidth="10000px" sx={{}}>
        <Toolbar disableGutters>
          <Box display={{ xs: "none", md: "flex" }}>
            <Logo />
          </Box>
          <Box
            sx={{
              mr: 2,
              display: { xs: "flex", md: "none" },
              flexGrow: 1,
              fontFamily: "poppins",
              fontWeight: 700,
              letterSpacing: ".3rem",
              color: "inherit",
              textDecoration: "none",
            }}
          >
            <Logo />
          </Box>

          <Box
            component="nav"
            aria-label="Main Navigation"
            sx={{ flexGrow: 0, display: { xs: "flex", md: "none" } }}
          >
            <IconButton
              size="large"
              aria-label="open nav drawer"
              aria-controls="nav-drawer"
              disableFocusRipple
              onClick={handleOpenNavMenu}
              color="inherit"
              sx={{
                "&.Mui-focusVisible": {
                  borderRadius: "50px",
                  outline: `2px solid white`,
                },
              }}
            >
              <MenuIcon />
            </IconButton>
          </Box>

          <Box
            sx={{
              flexGrow: 1,
              mr: 3,
              display: { xs: "none", md: "flex" },
              justifyContent: "right",
            }}
          >
            {pageLinks}
          </Box>
        </Toolbar>
        <Drawer
          id="nav-drawer"
          anchor="right"
          closeAfterTransition={false}
          onClose={() => setOpen(false)}
          open={open}
          sx={{
            width: "100dvw",
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": { boxSizing: "border-box", width: "80%" },
          }}
        >
          <Stack
            sx={{ backgroundColor: darkBlue, width: "100%", height: "100%" }}
          >
            <Stack sx={{ height: "56px", px: 2, justifyContent: "center" }}>
              <Box sx={{ justifyContent: "end", alignSelf: "end" }}>
                <IconButton
                  size="large"
                  onClick={() => setOpen(false)}
                  disableFocusRipple
                  sx={{
                    fill: offWhite,
                    color: offWhite,

                    "&.Mui-focusVisible, &:hover": {
                      borderRadius: "50px",
                      outline: `2px solid white`,
                    },
                  }}
                >
                  <Close />
                </IconButton>
              </Box>
            </Stack>
            <Stack
              gap={2}
              sx={{ justifyContent: "center", alignContent: "center", flex: 1 }}
            >
              {pageLinks}

              {/* {Object.keys(pageLinks).map((page) => (
                <Button
                  key={page}
                  onClick={() => handleClick(pageLinks[page])}
                  disableFocusRipple
                  sx={{ my: 0, mx:2, color:offWhite, display: 'block', textTransform:'none', fontFamily:'poppins', fontSize:'0.9rem',  
                     '&.Mui-focusVisible':{
                                borderRadius:'2px',
                                outline:`2px solid white`, 
                                }
                    
                              }}
                >
                  {page}
                </Button>
              ))}    */}
            </Stack>
            <Stack sx={{ flex: 1 }}></Stack>
          </Stack>
        </Drawer>
      </Container>
      <ConfirmationModal
        handleCancel={() => setConfirmOpen(false)}
        handleConfirm={() => {
          handleLogout();
          setConfirmOpen(false);
        }}
        open={confirmOpen}
        message={`Are you sure you want to sign out?`}
        onClose={() => setConfirmOpen(false)}
      ></ConfirmationModal>
    </AppBar>
  );
}
export function MenuButton(props) {
  const { label, links, id, noColor } = props;
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [open, setOpen] = React.useState(false);
  const buttonRef = React.useRef(null);
  const handleClick = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setOpen((prev) => !prev);
  };
  const handleClose = () => {
    setOpen(false);
  };
  const navigate = useNavigate();
  return (
    <div
      style={{
        alignSelf: "center",
      }}
    >
      <Button
        key={label}
        id={`${id}-menu-button`}
        ref={buttonRef}
        onClick={handleClick}
        disableFocusRipple
        disableRipple
        aria-controls={open ? `${id}-menu-button` : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        endIcon={<KeyboardArrowDown />}
        sx={{
          my: 0,
          mx: 2,
          flexWrap: "nowrap",
          color: noColor ? 'auto' : offWhite,
          textTransform: "none",
          fontFamily: "poppins",
          fontSize: "0.9rem",
          "&.Mui-focusVisible": {
            backgroundColor: `${darkBlue} !important`,
            borderRadius: "2px",
            outline: `2px solid white`,
            color: `${offWhite} !important`,
          },
          "&.active": {
            backgroundColor: offWhite,
            color: darkBlue,
          },
          "&:hover": {
            borderRadius: "2px",
            outline: `2px solid white !important`,
          },
        }}
      >
        {label}
      </Button>
      <Menu
        id={`${id}-menu`}
        aria-labelledby={`${id}-menu-button`}
        anchorEl={buttonRef.current}
        open={open}
        autoFocus={false}
        keepMounted
        disableAutoFocusItem={true}
        disableEnforceFocus={true}
        // disableAutoFocus={true}
        disableScrollLock={true}
        onClose={handleClose}
        slotProps={{
          list: {
            "aria-labelledby": `${label}-menu-button`,
          },
          paper: {
            sx: {
              mt: 1,
              minWidth: "170px",
            },
          },
        }}
      >
        {links.map((link) => (
          <MenuItem
            disabled={link.disabled ? true : false}
            key={link.page}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              handleClose();
              if (link.link) navigate(link.link);
            }}
            icon={link.icon ? link.icon : null}
          >
            {link.page}
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
}

function NavButton(props) {
  const { link, page } = props;
  return (
    <Button
      component={NavLink}
      to={link}
      key={page}
      // onClick={() => handleClick(pageLinks[page])}
      disableFocusRipple
      sx={{
        my: 0,
        mx: 2,
        color: offWhite,
        display: "block",
        textTransform: "none",
        fontFamily: "poppins",
        fontSize: "0.9rem",
        textAlign: "center",
        "&.Mui-focusVisible": {
          backgroundColor: `${darkBlue} !important`,
          borderRadius: "2px",
          outline: `2px solid white`,
          color: `${offWhite} !important`,
        },
        "&.active": {
          backgroundColor: offWhite,
          color: darkBlue,
        },
        "&:hover": {
          borderRadius: "2px",
          outline: `2px solid white`,
        },
      }}
    >
      {page}
    </Button>
  );
}
function ActionButton(props) {
  const { action, page } = props;

  return (
    <Button
      onClick={action}
      key={page}
      disableFocusRipple
      sx={{
        my: 0,
        mx: 2,
        color: offWhite,
        display: "block",
        textTransform: "none",
        fontFamily: "poppins",
        fontSize: "0.9rem",
        "&.Mui-focusVisible, &:hover": {
          backgroundColor: `${darkBlue} !important`,
          borderRadius: "2px",
          outline: `2px solid white`,
        },
      }}
    >
      {page}
    </Button>
  );
}
