import React, { Fragment, useState } from "react";
import { DrawerHeader, ProjectDrawer } from "../GridUserProjects/ProjectDrawer";
import {
  Box,
  Button,
  Collapse,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
//import { Add } from "@mui/icons-material";
import { Icon } from "components/pages/Icons";
import { api, useToggleDataFileShareMutation } from "features/api/apiSlice.ts";
import { useNavigate } from "react-router-dom";
import { showSnackbar } from "features/api/snackbarActions";
import { useAppDispatch } from "app/hooks.ts";

function DrawerContent(props) {
  //const {params, ...other}=props;
  const { params } = props;
  const [expanded, setExpanded] = useState(false);
  const [icon, setIcon] = useState("more");
  const access =
    api?.endpoints?.getProfile?.useQueryState()?.data?.elevated_access || false;
  const [isPublic, setIsPublic] = useState(params.row.is_public);
  const [toggleDataFileShare] = useToggleDataFileShareMutation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const handleChangeDataFileShareStatus = async () => {
    const resp = await toggleDataFileShare({ datafile_id: params.row.id });
    if (resp.error) {
      dispatch(
        showSnackbar(
          resp.error?.data?.error || "Could not change data file visibility"
        )
      );
    }
    if (resp.data) {
      console.log("Set public");
      console.log(resp.data.is_public);
      setIsPublic(resp.data.is_public);
    }
  };
  const handleClose = (event) => {
    props.onClose(event);
  };
  const handleExpand = () => {
    setExpanded((prev) => !prev);
    if (expanded) {
      setIcon("more");
    } else {
      setIcon("less");
    }
  };
  //const array=Object.entries(params.row)
  //console.log(params.row.metadata)
  return (
    <Fragment>
      <DrawerHeader>
        <Typography variant="h6">Sequence Details</Typography>
        <Button
          variant="text"
          onClick={handleClose}
          sx={{
            flexShrink: 0,
            ml: "auto",
            mr: -1,
          }}
        >
          Close
        </Button>
      </DrawerHeader>

      <Stack gap={2} p={2}>
        {/* {params && array.map((item)=>(
                    <Stack>
                        <Typography fontWeight={500} textTransform={'capitalize'}>{item[0]}</Typography>
                        <Typography flexWrap={'wrap'} sx={{wordBreak:'break-all'}}>{item[1]}</Typography>
                    </Stack>
                ))} */}
        {access && params.row.can_export && (
          <Stack spacing={1} alignItems="flex-start">
            <Typography fontWeight={500} textTransform={"capitalize"}>
              Export
            </Typography>
            <Button
              size="small"
              variant="contained"
              sx={{ width: "auto", minWidth: "auto", paddingX: 1.5 }}
              onClick={() => navigate(`/genbank/${params.row.id}`)}
            >
              Export to GenBank
            </Button>
          </Stack>
        )}
        {access && params.row.specimen_id && (
          <Stack spacing={1} alignItems="flex-start">
            <Typography fontWeight={500} textTransform={"capitalize"}>
              Export
            </Typography>
            <Typography flexWrap={"wrap"} sx={{ wordBreak: "break-all" }}>
              {params.row.specimen_id}
            </Typography>
          </Stack>
        )}
        <Stack gap={1} alignItems="flex-start">
          <Typography fontWeight={500} textTransform={"capitalize"}>
            Share Status
          </Typography>
          <Typography flexWrap={"wrap"}>
            {isPublic ? "Public" : "Private"}
          </Typography>
          <Button
            size="small"
            variant="contained"
            sx={{ width: "auto", minWidth: "auto", paddingX: 1.5 }}
            onClick={handleChangeDataFileShareStatus}
          >
            Change to {isPublic ? "Private" : "Public"}
          </Button>
        </Stack>
        <Stack>
          <Typography fontWeight={500} textTransform={"capitalize"}>
            Name
          </Typography>
          <Typography flexWrap={"wrap"} sx={{ wordBreak: "break-all" }}>
            {params.row.name}
          </Typography>
        </Stack>
        <Stack>
          <Typography fontWeight={500} textTransform={"capitalize"}>
            Description
          </Typography>
          <Typography flexWrap={"wrap"} sx={{ wordBreak: "break-all" }}>
            {params.row.description}
          </Typography>
        </Stack>
        <Stack>
          <Typography fontWeight={500} textTransform={"capitalize"}>
            Date
          </Typography>
          <Typography flexWrap={"wrap"} sx={{ wordBreak: "break-all" }}>
            {params.row.date}
          </Typography>
        </Stack>
        <Stack>
          <Typography fontWeight={500} textTransform={"capitalize"}>
            Owner
          </Typography>
          <Typography flexWrap={"wrap"} sx={{ wordBreak: "break-all" }}>
            {params.row.owner}
          </Typography>
        </Stack>
      </Stack>
      <Divider></Divider>
      <Stack gap={2} p={2}>
        <Box>
          <Button endIcon={<Icon icon={icon} />} onClick={handleExpand}>
            View Metadata Details
          </Button>
        </Box>
        <Collapse in={expanded}>
          <Stack direction={"row"} flexWrap={"wrap"} gap={2}>
            {params &&
              Object.entries(params.row.metadata).map((item, index) => {
                return (
                  <Stack
                    key={index}
                    direction={"column"}
                    width={"200px"}
                    flex={"auto"}
                    flexGrow={1}
                  >
                    <Typography fontWeight={500} textTransform={"capitalize"}>
                      {item[0].replace(/_/g, " ")}
                    </Typography>
                    <Typography
                      flexWrap={"wrap"}
                      sx={{ wordBreak: "break-all" }}
                    >
                      {item[1] || "none"}
                    </Typography>
                  </Stack>
                );
              })}
          </Stack>
        </Collapse>
      </Stack>
    </Fragment>
  );
}
export default function SequenceDetailsDrawer(props) {
  const { listView, ...other } = props;

  return (
    <ProjectDrawer
      anchor={listView ? "bottom" : "right"}
      width={"50%"}
      onClose={props.onClose}
      {...other}
    >
      {props.params && <DrawerContent {...other} />}
    </ProjectDrawer>
  );
}
