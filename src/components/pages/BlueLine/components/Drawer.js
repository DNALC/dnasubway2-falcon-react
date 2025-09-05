import * as React from "react";
import PropTypes from "prop-types";
import { Global } from "@emotion/react";
import { styled } from '@mui/material/styles';
import CssBaseline from "@mui/material/CssBaseline";
import { grey } from "@mui/material/colors";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import SequenceList from "../SequenceList";
import ProjectHeader from "./ProjectHeader";
import { ButtonBase } from "@mui/material";

const drawerBleeding = 56;

const Root = styled("div")(({ theme }) => ({
  height: "100%",
  backgroundColor:
    theme.palette.mode === "light"
      ? grey[100]
      : theme.palette.background.default,
}));

const Puller = styled("div")(({ theme }) => ({
  width: 30,
  height: 6,
  backgroundColor: theme.palette.mode === "light" ? grey[300] : grey[900],
  borderRadius: 3,
  position: "absolute",
  top: 8,
  left: "calc(50% - 15px)",
}));

/**
 * Drawer component displays project details in a swipeable bottom drawer.
 *
 * @component
 * @param {Object} props
 * @param {Object} props.projectData - The data object containing project information.
 * @param {Object} [props.projectData.project] - The project object.
 * @param {string} [props.projectData.project.title] - The title of the project.
 * @param {string} [props.projectData.project.sequencing_type] - The sequencing type of the project.
 * @param {string} [props.projectData.project.description] - The description of the project.
 * @param {string} [props.projectData.project.created_date] - The creation date of the project.
 * @returns {JSX.Element} The rendered Drawer component.
 */
export default function Drawer({ projectData }) {
  const title = projectData?.project?.title || "Project Title";
  const type = projectData?.project?.sequencing_type || "Type";
  const description = projectData?.project?.description ?? "Description";
  const date_created = new Date(projectData?.project?.created_date);
  const created_date = Number.isNaN(date_created.getTime())
    ? "MM/DD/YYYY"
    : `${String(date_created.getMonth() + 1).padStart(2, "0")}/${String(
        date_created.getDate()
      ).padStart(2, "0")}/${date_created.getFullYear()}`;

  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  return (
    <Root
      sx={{
        backgroundColor: "transparent",
        justifySelf: "center",
        display: "flex",
        textAlign: "center",
      }}
    >
      <CssBaseline />
      <Global
        styles={{
          ".MuiDrawer-root > .MuiPaper-root": {
            height: `calc(50% - ${drawerBleeding}px)`,
            overflow: "visible",
          },
        }}
      />

      <ButtonBase onClick={toggleDrawer(true)}>
        {" "}
        <Typography variant="h4" fontFamily={"poppins"} fontWeight={500}>
          {title}
        </Typography>{" "}
      </ButtonBase>

      <SwipeableDrawer
        anchor="bottom"
        open={open}
        onClose={toggleDrawer(false)}
        onOpen={toggleDrawer(true)}
        swipeAreaWidth={drawerBleeding}
        disableSwipeToOpen={false}
        ModalProps={{
          keepMounted: true,
        }}
      >
        <Box
          sx={{
            px: 2,
            pb: 2,
            height: "100%",
            overflow: "auto",
          }}
        >
          <Box sx={{}}>
            <Typography> Project Type: {type} </Typography>
            <Typography> Project Description: {description || "-"}</Typography>
            <Typography>Date Created: {created_date}</Typography>
          </Box>
          <SequenceList></SequenceList>
        </Box>
      </SwipeableDrawer>
    </Root>
  );
}
