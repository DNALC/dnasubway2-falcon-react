//import { Drawer } from "@mui/material";
import { Box, Divider, Paper, Stack, SwipeableDrawer, useMediaQuery } from "@mui/material";
import React from "react";

function SwipeIndicator(){
    return(
        <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
          pt: 2,
        }}
      >
        <Box
          sx={{
            width: 32,
            height: 4,
            backgroundColor: 'grey.200',
            borderRadius: 4,
          }}
        />
      </Box>
    );
}

export function DrawerHeader(props){
    const {children, ...other}=props;
    return(
        <Paper
        sx={{
        position: 'sticky',
        top: 0,
        zIndex: 2,
        fontFamily:'poppins',
        boxShadow: 'none', 
        }}
        elevation={16}
        square
        >
              <Stack
        direction="row"
        px={2}
        pt={2}
        pb={1}
        gap={3}
        sx={{
          alignItems: 'center',
        }}
        {...other}
      >
        {children}
      </Stack>
      <Divider></Divider>

        </Paper>
    )
}


export function ProjectDrawer(props){
    const { children, anchor, width = 320, ...other } = props;
  const isBottomDrawer = anchor === 'bottom';
  const isTouch = useMediaQuery('(hover: none)');
return(
    
    <SwipeableDrawer
    {...other}
    anchor={anchor}
   
    PaperProps={{
      sx: {
        fontFamily:'poppins',
        boxSizing: 'border-box',
        ...(isBottomDrawer
          ? { pb: 1, maxHeight: 'calc(100% - 100px)' }
          : { width }),
      },
    }}
    disableSwipeToOpen
    onOpen={() => {}} 
    >
        {isTouch && isBottomDrawer && <SwipeIndicator />}
        {children}
    </SwipeableDrawer>
)
}
