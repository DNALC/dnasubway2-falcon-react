import { Box } from "@mui/material";
import React from "react";

export default function  UserDashAside(){
    return(
        <Box>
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
        </Box>
    )

}