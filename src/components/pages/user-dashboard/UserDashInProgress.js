//import { Box } from "@mui/material";
import { Skeleton, Stack, Typography } from "@mui/material";
import React from "react";
import { blue, green, purple } from "../BlueLine/components/Colors";
import { Card } from "react-bootstrap";

export default function UserDashInProgress(){
return(
 
                <Card className='p-3' style={{width:'100%', flexDirection:'column' ,overflow:'hidden', display:'flex' ,alignContent:"stretch", boxShadow:'none'}}>
        
        <Typography variant={'h6'} fontFamily={'poppins'} fontWeight={600} mb={2}>Recents</Typography>
       
        <Stack direction={'row'} spacing={2} overflow={'scroll'} >
        <Skeleton variant='rounded' borderRadius={4} width={250} height={80} sx={{borderColor:blue}} animation='wave'></Skeleton>
        <Skeleton variant='rounded' borderRadius={4} width={250} height={80} sx={{borderColor:blue}} animation='wave'></Skeleton>
        <Skeleton variant='rounded' borderRadius={4} width={250} height={80} sx={{borderColor:green}} animation='wave'></Skeleton>
        <Skeleton variant='rounded' borderRadius={4} width={250} height={80} sx={{borderColor:purple}} animation='wave'></Skeleton>
        <Skeleton variant='rounded' borderRadius={4} width={250} height={80} sx={{borderColor:blue}} animation='wave'></Skeleton>
        <Skeleton variant='rounded' borderRadius={4} width={250} height={80} sx={{borderColor:purple}} animation='wave'></Skeleton>
        </Stack>
        </Card>
   
)
}
