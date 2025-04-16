//import { AccountCircle, Menu } from "@mui/icons-material";
import { FeaturedPlayList, FolderRounded, GridViewRounded, SettingsRounded } from "@mui/icons-material";
//import { AppBar, Avatar, Divider, Grid, IconButton, Stack } from "@mui/material";
import { CssBaseline, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar, Typography } from "@mui/material";
import { Box } from "@mui/system";
import React from "react";
//import UserProjects from "./UserProjects";

//import Grid2 from "@mui/material/Grid2";
import { motion } from "framer-motion";
//import UserDashCreate from "./UserDashCreate";
//import UserDashInProgress from "./UserDashInProgress";
const drawerWidth=240;
export default function UserDrawer(props){
//const {window}= props;
const [mobileOpen, setMobileOpen]= React.useState(false);
//const [isClosing, setIsClosing] = React.useState(false);

const handleDrawerClose = () => {
    //setIsClosing(true);
    setMobileOpen(false);
  };

  const handleDrawerTransitionEnd = () => {
    //setIsClosing(false);
  };

  /*const handleDrawerToggle = () => {
    if (!isClosing) {
      setMobileOpen(!mobileOpen);
    }
  };*/
  const icons=[<GridViewRounded/>, <FolderRounded/>,<FeaturedPlayList/>, <SettingsRounded/>]
  const drawer = (
    <div   sx={{}}>
        <Toolbar position="fixed" sx={{ zIndex:0 }}/>
      <Toolbar sx={{}}>
        <Typography variant='h4' color='white' textAlign='center' fontFamily={'poppins'} fontWeight={600} px={2} pb={3}>DNA<div></div>Subway</Typography>

      </Toolbar>
   
      <List sx={{px:2}}>
        {['Overview', 'Projects', 'Sequences', 'Settings'].map((text, index) => (
         < motion.div
         whileHover={{scale:1.1}}
         >
          <ListItem key={text} disablePadding>
            <ListItemButton>
            <ListItemIcon sx={{color:'white'}}>{icons[index]}</ListItemIcon>
              <ListItemText primary={text} primaryTypographyProps={{variant:'h6', fontFamily:'poppins', color:'white'}}/>
            </ListItemButton>
          </ListItem></motion.div>
        ))}
      </List>
    </div>

  );
  return(
    <Box sx={{ display: 'flex' }}>
    <CssBaseline />
    
    <Box
      component="nav"
      sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      aria-label="mailbox folders"
    >

      <Drawer
 
        variant="temporary"
        open={mobileOpen}
        onTransitionEnd={handleDrawerTransitionEnd}
        onClose={handleDrawerClose}
        ModalProps={{
            
          keepMounted: true, 
        }}
        sx={{
          
          display: { xs: 'block', sm: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, backgroundColor:'#0B1727' },
        }}
      >
        {drawer}
      </Drawer>
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', sm: 'block' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, backgroundColor:'#0B1727'},
        }}
        open
      >
        {drawer}
      </Drawer>
    </Box>
    
    </Box>
  );

}
