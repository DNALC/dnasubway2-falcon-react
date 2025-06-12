import React from "react";
//import { Help, Info } from "@mui/icons-material";
import { Add, Assistant, AutoAwesome, Check, Close, CrisisAlert, ExpandCircleDown, ExpandLess, ExpandMore, HelpOutline, Info, InfoOutlined, KeyboardDoubleArrowDown, KeyboardDoubleArrowLeft, KeyboardDoubleArrowRight, KeyboardDoubleArrowUp, LiveHelp, Map, MoreVert, NavigateBefore, NavigateNext, OpenInNew, Remove, Route, SearchOff, TipsAndUpdates, TransitEnterexit, Visibility, WarningAmber, ZoomIn, ZoomOut } from "@mui/icons-material";
import { SvgIcon } from "@mui/material";
import PropTypes from 'prop-types';
import { textSecondary } from "./BlueLine/components/Colors";

const ICONS={
    help:HelpOutline,
    view:Visibility,
    alert:CrisisAlert,
    warning:WarningAmber,
    info:InfoOutlined,
    infoFilled:Info,
    tip:TipsAndUpdates,
    openNew:OpenInNew,
    auto:AutoAwesome,
    check:Check,
    close:Close,
    next:NavigateNext,
    before:NavigateBefore,
    back:NavigateBefore,
    subwayArrow:TransitEnterexit,
    add:Add,
    minus:Remove,
    less:ExpandLess,
    more:ExpandMore,
    liveHelp:LiveHelp,
    assistant:Assistant,
    map:Map,
    route:Route,
    jumpToLeft:KeyboardDoubleArrowLeft,
    jumpToRight:KeyboardDoubleArrowRight,
    jumpToBottom:KeyboardDoubleArrowDown,
    jumpToTop:KeyboardDoubleArrowUp,
    expandCircle:ExpandCircleDown,
    zoomIn:ZoomIn,
    zoomOut:ZoomOut,
    searchOff:SearchOff

}


export function Icon(props){
    const {icon, fontSize='small',fill={textSecondary}, ...other}=props
return(
    <SvgIcon component={ICONS[icon]}  fontSize={fontSize} sx={{fill:fill}}{...other}/>
)
};

Icon.propTypes = {
    icon:PropTypes.oneOf(Object.keys(ICONS))

}
