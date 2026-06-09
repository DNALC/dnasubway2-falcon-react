import {
  Drawer,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import React, { Fragment } from "react";
import { DrawerHeader } from "../user-dashboard/GridUserProjects/ProjectDrawer";
import { formatDate } from "../user-dashboard/GridUserProjects/DateFormatter";
import { PROJECT_TYPE_ICON } from "../user-dashboard/GridUserProjects/ProjectIcon";
import {
  selectProjectResult,
} from "features/api/apiSlice.ts";
import { useAppSelector } from "app/hooks.ts";

function InfoFormat(props) {
  const { label, value, ...other } = props;
  return (
    <Stack>
      <Typography variant="body2" id="title" alignContent="center">
        {label}
      </Typography>

      <Typography
        fontWeight={500}
        gutterBottom
        variant="body2"
        flexWrap={"wrap"}
        sx={{ paddingTop: "1px" }}
        {...other}
      >
        {value === "" ? "None" : value}
      </Typography>
    </Stack>
  );
}

function DrawerContentProjects() {
  const { title, description, createdDate, projectType, sequencingType, readType, annotationType } =
    useAppSelector(selectProjectResult).data.projectInfo;
  const { username } = useAppSelector(selectProjectResult).data.user;

  const projectTypes = {
    PHY: "Blue",
    NGS: "Green",
    UB: "Purple",
    SGA: "Orange",
  };
  const typeMessage = PROJECT_TYPE_ICON[projectTypes[projectType]];
  const typeValue = `${projectTypes[projectType]} Line: ${typeMessage.description}`;

  return (
    <Fragment>
      <DrawerHeader>
        <Typography variant="h6">Project Info</Typography>
      </DrawerHeader>
      <Stack gap={2} sx={{ p: 2 }}>
        <InfoFormat label="Title" value={title}></InfoFormat>
        <InfoFormat label="Description" value={description}></InfoFormat>
        <InfoFormat label="Date" value={formatDate(createdDate)}></InfoFormat>
        <InfoFormat label="Owner" value={username}></InfoFormat>
        <InfoFormat label="Project Type" value={typeValue}></InfoFormat>
	{projectType === "PHY" && <InfoFormat
          label="Sequencing Type"
          value={sequencingType}
          textTransform="capitalize"
        ></InfoFormat>}
        {projectType === "UB" && <InfoFormat
          label="Read Type"
          value={readType}
          textTransform="capitalize"
        ></InfoFormat>}
        {projectType === "SGA" && <InfoFormat
          label="Annotation Type"
          value={annotationType}
          textTransform="capitalize"
        ></InfoFormat>}
      </Stack>
    </Fragment>
  );
}
//Drawer that displays project information such as title, description, date, owner, project type, and sequencing type.
export function ProjectInfoDrawer(props) {
  const { open, setOpen } = props;

  const wideScreen = useMediaQuery((theme) => theme.breakpoints.up("sm"));
  return (
    <Drawer
      anchor={wideScreen ? "right" : "bottom"}
      open={open}
      onClose={() => setOpen(false)}
      PaperProps={{
        sx: {
          minWidth: "330px",
          maxWidth: wideScreen ? "450px" : "100%",
          minHeight: "50%",
        },
      }}
    >
      <DrawerContentProjects />
    </Drawer>
  );
}
