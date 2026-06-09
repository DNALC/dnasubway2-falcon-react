//import { ArrowForward, ArrowForwardIos } from "@mui/icons-material";
import { KeyboardArrowRight } from "@mui/icons-material";
//import { styled } from "@mui/material";
import { Box, Button, Stack, Typography, useMediaQuery } from "@mui/material";
import { medGrey, darkBlue } from "components/pages/BlueLine/components/Colors";
//import { Component, forwardRef } from "react";
import React, { useContext } from "react";
import { Link as RouterLink } from "react-router-dom";
import { TabsContext } from "../UserDashTabsContext";
//import UserDashCreateProj from "../UserDashCreateProj";
import UserDashCreateIconButton from "../UserDashCreateProj";
import OverviewStats from "./OverviewStats";
import { ProjectIcon } from "../GridUserProjects/ProjectIcon";
import {
  api,
  useGetProfileQuery,
  //useGetSequenceRepoQuery,
} from "features/api/apiSlice.ts";

/*const SubHeader =styled((props)=><Typography variant="subtitle2" color='textSecondary' {...props}/>)(({theme})=>({
    textTransform:'uppercase',
    fontWeight:'500',
   
}))*/

function RecentCard(props) {
  //const {children, href, ...other}=props;
  const { children, href } = props;

  return (
    <Button
      component={RouterLink}
      variant="text"
      disableRipple
      to={href}
      sx={{
        backgroundColor: medGrey,
        flex: "auto",
        width: "250px",
        height: "54px",
        justifyContent: "start",
        px: 2,
        "&.Mui-focusVisible": {
          outline: `2px ${darkBlue} solid`,
        },
        "&:hover": {
          fontWeight: 600,
          textDecoration: "underline",
        },
      }}
    >
      {children}
    </Button>
  );
}
function EmptyCard(props) {
  const { type, ...other } = props;
  return (
    <Button
      {...other}
      disabled
      sx={{
        outline: "2px lightgrey solid",
        outlineOffset: "-1px",
        width: "250px",
        flex: "auto",
        justifyContent: "start",
        px: 2,
      }}
    >
      Create more {type}!
    </Button>
  );
}
function createRepeatedArray(times, type) {
  return Array(times)
    .fill()
    .map((item, index) => <EmptyCard key={index} type={type} />);
}
function RecentMain(props) {
  //const {type, ...other}=props
  const { type } = props;
  //const user = useGetProfileQuery() || [];
  useGetProfileQuery();
  const sequences = api.endpoints.getSequenceRepo.useQueryState().data;
  const projects = api.endpoints.getUserProjects.useQueryState().data?.projects;
  /*const publicProjects =
    api.endpoints.getPublicProjects.useQueryState().data?.projects;*/
  api.endpoints.getPublicProjects.useQueryState();
  // console.log(projects)
  const smallDown = useMediaQuery((theme) => theme.breakpoints.down("lg"));
  const largeUp = useMediaQuery((theme) => theme.breakpoints.up("xl"));
  const filledArray = createRepeatedArray(5, type);
  const minLength = smallDown ? 3 : largeUp ? 5 : 4;
  const recentProjects = projects?.slice(0, 5).map((item) => {
    const href = `../pages/starter${item.id ? "?pid=" + item.id : ""}`;
    const labels = {
      PHY: "Blue",
      NGS: "Green",
      UB: "Purple",
      SGA: "Orange",
    };

    return (
      <RecentCard key={item.id} href={href}>
        <Stack direction={"row"} gap={2}>
          <ProjectIcon
            type={labels[item.project_type]}
            seqType={item.sequencing_type}
          ></ProjectIcon>
          <Typography
            variant="body1"
            sx={{
              width: "100%",
              display: "block",
              overflow: "hidden",
              textOverflow: "ellipsis",
              color: "primary.main",
              textDecorationColor: "primary.main",
            }}
          >
            {item.title}
          </Typography>
        </Stack>
      </RecentCard>
    );
  });
  const recentSeqs = sequences?.slice(0, 5)?.map((item) => {
    return (
      <RecentCard key={item.datafile_id}>
        <Typography
          variant="body1"
          sx={{
            width: "100%",
            display: "block",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {item.name}
        </Typography>
      </RecentCard>
    );
  });
  const cardElements = type === "projects" ? recentProjects : recentSeqs;
  const combined = cardElements?.concat(filledArray)?.slice(0, minLength);

  return (
    <Stack
      direction={"row"}
      spacing={1}
      useFlexGap
      sx={{ flexWrap: "wrap", width: "100%" }}
    >
      {combined?.map((item) => item)}
    </Stack>
  );
}

const projectOptions = [
  {
    label: "Blue Line",
    link: "/create/blue",
  },
  {
    label: "Purple Line",
    link: "/create/purple",
  },
];
const sequenceOptions = [
  {
    label: "Sequence",
    link: "",
  },
  {
    label: "Folder",
    link: "",
  },
  {
    label: "Metadata",
    link: "",
  },
];

export default function OverviewMain(props) {
  const { setValue } = useContext(TabsContext);

  return (
    <Stack>
      {/* <SubHeader>Recent</SubHeader> */}
      <Stack gap={2}>
        <Stack gap={1}>
          <Stack
            direction={"row"}
            gap={1}
            sx={{
              justifyContent: {
                xs: "space-between",
                sm: "space-between",
                md: "start",
              },
              alignItems: "center",
            }}
          >
            <Typography
              variant={"subtitle1"}
              fontWeight={600}
              sx={{ paddingLeft: 1 }}
            >
              Recent Projects
            </Typography>
            <UserDashCreateIconButton
              menuOptions={projectOptions}
              title="project"
            />
          </Stack>
          <RecentMain type="projects"></RecentMain>

          <Box>
            <Button
              size="small"
              variant="text"
              onClick={() => setValue(1)}
              endIcon={<KeyboardArrowRight />}
            >
              See all projects
            </Button>
          </Box>
        </Stack>
        <Stack gap={1}>
          <Stack
            direction={"row"}
            gap={1}
            sx={{
              justifyContent: {
                xs: "space-between",
                sm: "space-between",
                md: "start",
              },
              alignItems: "center",
            }}
          >
            <Typography
              variant={"subtitle1"}
              fontWeight={600}
              sx={{ paddingLeft: 1 }}
            >
              Recent Sequences
            </Typography>
            <UserDashCreateIconButton
              menuOptions={sequenceOptions}
              title="sequence"
            />
          </Stack>
          <RecentMain type="sequences" />
          <Box>
            <Button
              size="small"
              variant="text"
              onClick={() => setValue(2)}
              endIcon={<KeyboardArrowRight />}
            >
              See all sequences
            </Button>
          </Box>
        </Stack>
        <Stack>
          <OverviewStats></OverviewStats>
        </Stack>
      </Stack>
    </Stack>
  );
}
