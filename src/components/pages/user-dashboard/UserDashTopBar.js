import { AddCircle } from "@mui/icons-material";
//import { Avatar } from "@mui/material";
import { Button, Stack, Tab, Tabs } from "@mui/material";
import React from "react";
function LeftTabs(){
    return(
        <Tabs>
            <Tab label='Overview'></Tab>
            <Tab label='Projects'></Tab>
            <Tab label='Sequences'></Tab>
        </Tabs>
    )
}
/*function RightProfile(){
    return(
        <Avatar></Avatar>
    )
}*/
export default function UserDashTopBar(){
    return(
        
        <Stack direction={'row'} pb={1} mb={1} sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <LeftTabs></LeftTabs>
            <Button variant="contained"
            startIcon={<AddCircle></AddCircle>}
            >Create</Button>
        </Stack>
    )
}
