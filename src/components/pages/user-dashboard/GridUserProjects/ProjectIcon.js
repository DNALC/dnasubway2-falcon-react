import React, { Fragment } from "react";
import { blue, green, orange, offWhite, purple } from "../../BlueLine/components/Colors";
import { Avatar, Badge } from "@mui/material";
export const PROJECT_TYPE_ICON ={
    'Blue':{
        label:'blue line',
        letter:'B',
        color:blue,
        description:'Determine Sequence Relationships'
    },
    'Purple':{
        label:'purple line',
        letter:'P',
        color:purple,
        description:'Metabarcoding Analysis'

    },
    'Orange':{
        label:'orange line',
        letter:"O",
        color:orange,
        description:'Small Genome Assembly'
    },
    'Green':{
        label:'green line',
        letter:"G",
        color:green,
        description:'Next Generation Sequencing'
    }
}

export function ProjectIcon(props){
    const {type, seqType}=props;

    const iconProps= PROJECT_TYPE_ICON[type];
    return(
        <Fragment>
        <Badge
        aria-label="nanopore"
        overlap='rectangular'
        badgeContent='N'
        invisible={seqType!=='nanopore'}
        color='primary'
        sx={{
            fill:offWhite,
            color:offWhite
        }}
        >
        <Avatar
         aria-label={iconProps.label} 
         sx={{
         bgcolor:iconProps.color, 
         fontFamily:'poppins', 
         fontWeight:'600', 
         width:'25px', 
         height:'25px',
         fontSize:'1rem'}}>
            {iconProps.letter}
            </Avatar>
        </Badge>
        </Fragment>
    )
}
