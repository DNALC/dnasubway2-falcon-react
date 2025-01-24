import { Description, Folder } from "@mui/icons-material";
import React, { Fragment } from "react";
export const FILE_TYPE_ICON={
    'Folder':{
        icon:<Folder/>
    },
    'File':{
        icon:<Description/>
    }
}

export function SeqIcon(props){
    const {fileType}=props;
    const iconProps=FILE_TYPE_ICON[fileType];
    return(
        <Fragment>
           {iconProps.icon}
        </Fragment>
    );
}