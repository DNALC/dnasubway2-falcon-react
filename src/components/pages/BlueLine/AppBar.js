import Logo from "components/common/Logo";
import React, { useEffect, useMemo, useState } from "react";
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
//import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
//import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
//import AdbIcon from '@mui/icons-material/Adb';
//import { Divider, List, ListItem, ListItemButton, ListItemText } from "@mui/material";
import { useNavigate } from 'react-router-dom';
import { getData, postData } from "../FetchData";
import { darkBlue, offWhite } from "./components/Colors.js";
//const pages = ['Projects', 'About', 'Resources'];
//const container=document.querySelector('main')
//const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];
/*const settingsLinks = {
    'Profile': '',
    'Account': '',
    'Dashboard': '/dashboard',
    'Logout': '/backend/logout',
};*/
export default function AppBarMui(){
  const [data, setData] = useState(null);
  //const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
        const result = await getData("profile");
        setData(result);
        //setLoading(false);
    })();
  }, []);
  const pageLinks = useMemo(() => (
    data && "error" in data && data.error === "User not authenticated"
      ? {
        
        'Continue as Guest': () => postData('guest'),
        'Sign In': '/sign-in',
        'Create Account': '/create-account'
      }
      : {
        
        'Dashboard': '/dashboard',
        'Create Project': '/create/blue',
        'Sign Out': () => getData('logout'),
      }
    ), [data]);
    const navigate = useNavigate();
    const [anchorElNav, setAnchorElNav] = React.useState(null);
    //const [anchorElUser, setAnchorElUser] = React.useState(null);
    const handleOpenNavMenu = (event) => {
        setAnchorElNav(event.currentTarget);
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
    const handleClick=(link)=>{
        if (link && typeof(link) === "string") {
          navigate(link);
        } else if (link) {
          link();
          document.location.href = "/";
	}
        setAnchorElNav(null);
    }
      /*const handleCloseUserMenu = (link) => {
        //setAnchorElUser(null);
        if (link?.startsWith("/backend/")) {
          postData(link.replace("/backend/", ""));
          document.location.reload();
        }
	else if (link) {
          navigate(link);
        }
      };*/
     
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
     
    return(
        <AppBar component='nav' position="sticky" sx={{backgroundColor:darkBlue, boxShadow:'none'}}>
        <Container maxWidth="xl" sx={{}}>
          <Toolbar disableGutters>
        <Box display={{xs:'none', md:'flex'}}>
            <Logo/>
        </Box>
        <Box 
             sx={{
                mr: 2,
                display: { xs: 'flex', md: 'none' },
                flexGrow: 1,
                fontFamily: 'poppins',
                fontWeight: 700,
                letterSpacing: '.3rem',
                color: 'inherit',
                textDecoration: 'none',
              }}>
                <Logo/>
            </Box>
  
            <Box sx={{flexGrow:0, display: { xs: 'flex', md: 'none' } }}>
              <IconButton
                size="large"
                aria-label="account of current user"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={handleOpenNavMenu}
                color="inherit"
              >
                <MenuIcon />
              </IconButton>
              <Menu
              // container={container}
              disableRestoreFocus
                id="menu-appbar"
                anchorEl={anchorElNav}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'left',
                }}
                keepMounted
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'left',
                }}
                open={Boolean(anchorElNav)}
                onClose={handleCloseNavMenu}
                sx={{ display: { xs: 'block', md: 'none' },width:'100dvw'}}
              >
                {Object.keys(pageLinks).map((page) => (
                  <MenuItem key={page} onClick={() => handleClick(pageLinks[page])}>
                    <Typography sx={{ textAlign: 'center' }}>{page}</Typography>
                  </MenuItem>
                ))}
              </Menu>
            </Box>
            
           
            <Box sx={{ flexGrow: 1, mr:3,  display: { xs: 'none', md: 'flex' }, justifyContent:'right' }}>
              {Object.keys(pageLinks).map((page) => (
                <Button
                  key={page}
                  onClick={() => handleClick(pageLinks[page])}
                  sx={{ my: 0, mx:2, color:offWhite, display: 'block', textTransform:'none', fontFamily:'poppins', fontSize:'0.9rem' }}
                >
                  {page}
                </Button>
              ))}   
              {/* {!data?.username && 
                <Button
                key='Sign In'
                onClick={() => navigate('/sign-in')}
                sx={{ my: 2, mx:2, color: 'white', display: 'block', textTransform:'none', fontFamily:'poppins', fontSize:'1rem' }}
              >
                Sign In
              </Button>
             }
            
            {data?.username &&
            <Box sx={{  }}>
          <Button
                key='Profile'
                onClick={handleOpenUserMenu}
                sx={{ my: 2, mx:2, color: 'white', display: 'block', textTransform:'none', fontFamily:'poppins', fontSize:'1rem' }}
              >
               Profile
              </Button>
              
              <Menu
               container={container}
                sx={{ mt: '45px', width :'100dvw' }}
                id="menu-appbar"
                anchorEl={anchorElUser}
                anchorOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                keepMounted
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                open={Boolean(anchorElUser)}
                onClose={handleCloseUserMenu}
              >
                {Object.keys(settingsLinks).map((setting) => (
                  <MenuItem key={setting} onClick={() => handleCloseUserMenu(settingsLinks[setting])}>
                    <Typography sx={{ textAlign: 'center' }}>{setting}</Typography>
                  </MenuItem>
                ))}
              </Menu>
            </Box>} */}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
  
)
}
