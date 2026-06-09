import React, { Fragment, useState } from "react";
//import { useEffect } from "react";
import { DrawerHeader, ProjectDrawer } from "./ProjectDrawer";
//import { IconButton, InputBase, TextField, styled } from "@mui/material";
import { Box, Button, Input, Stack, Typography } from "@mui/material";

//import { Delete, Public, PublicOff } from "@mui/icons-material";
import { Check, Edit } from "@mui/icons-material";
//import { ProjectIcon } from "./ProjectIcon";
import { PROJECT_TYPE_ICON } from "./ProjectIcon";
//import SelectLabel from "../../BlueLine/components/SelectLabel";
import { formatDate } from "./DateFormatter";
//import { useGridApiContext } from "@mui/x-data-grid-pro";
import {
  useEditProjectMutation,
  useToggleProjectShareMutation,
} from "features/api/apiSlice.ts";
//import { blue } from "../../BlueLine/components/Colors";
/*const CustomInput=styled(TextField)`
& .MuiInputBase-root-MuiInput-root.Mui-disabled {
WebkitTextFillColor:'black'
opacity:'1'
}
`;*/
function DrawerContent(props) {
  const {
    params,
    onDescriptionChange,
    onTitleChange,
    onStatusChange,
    onClose,
    viewPublic,
  } = props;
  const [description, setDescription] = useState(params.row.description || "");
  const [title, setTitle] = useState(params.row.title || "");
  const [status, setStatus] = useState(params.row.public || "");
  // const avatarProps = stringAvatar(params.row.createdBy);
  const [editState, setEditState] = useState(false);
  const [titleEdit, setTitleEdit] = useState(false);
  const [editProject] = useEditProjectMutation();
  const [toggleProjectShare] = useToggleProjectShareMutation();

  const handleDescSave = (event) => {
    onDescriptionChange(params.row.id, description);
    setEditState(!editState);
    editProject({ pid: params.row.id, description: description });
  };
  const handleClose = (event) => {
    onClose(event);
  };
  const handleTitleSave = (event) => {
    onTitleChange(params.row.id, title);
    setTitleEdit(!titleEdit);
    editProject({ pid: params.row.id, title: title });
  };
  const handleStatus = (event) => {
    status === "Public" ? setStatus("Private") : setStatus("Public");
    onStatusChange(params.row.id, status);
    toggleProjectShare({ pid: params.row.id });
  };

  const typeDescription = PROJECT_TYPE_ICON[params.row.type];

  return (
    <Fragment>
      <DrawerHeader>
        <Typography variant="h6">Project Details</Typography>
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
      <Stack p={2} gap={1}>
        <Stack gap={3}>
          <Stack>
            <Stack direction={"row"} justifyContent={"space-between"}>
              <Typography variant="body2" id="title" alignContent="center">
                Title
              </Typography>
              {!viewPublic && (
                <Button
                  startIcon={titleEdit ? <Check /> : <Edit />}
                  onClick={handleTitleSave}
                  size="small"
                >
                  {titleEdit ? "Save" : "Edit"}
                </Button>
              )}
            </Stack>
            {titleEdit ? (
              <Input
                sx={{ fontSize: "0.875rem", fontWeight: 500 }}
                size="small"
                autoFocus
                aria-labelledby="title"
                variant="standard"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
              ></Input>
            ) : (
              <Typography
                fontWeight={500}
                gutterBottom
                variant="body2"
                flexWrap={"wrap"}
                sx={{ paddingTop: "1px" }}
              >
                {title}
              </Typography>
            )}
          </Stack>
          <Stack>
            <Stack direction={"row"} justifyContent={"space-between"}>
              <Typography alignContent="center" variant="body2">
                Description
              </Typography>
              {!viewPublic && (
                <Button
                  startIcon={editState ? <Check /> : <Edit />}
                  onClick={handleDescSave}
                  size="small"
                >
                  {editState ? "Save" : "Edit"}
                </Button>
              )}
            </Stack>
            {editState ? (
              <Input
                sx={{ fontSize: "0.875rem", fontWeight: 500 }}
                size="small"
                autoFocus
                aria-labelledby="description"
                multiline
                maxRows={4}
                variant="standard"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
              ></Input>
            ) : (
              <Typography
                gutterBottom
                fontWeight={500}
                variant="body2"
                flexWrap={"wrap"}
                sx={{ paddingTop: "1px" }}
              >
                {description}
              </Typography>
            )}
          </Stack>
          <Stack>
            <Typography variant="body2" pb={1}>
              Project Type
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {params.row.type} Line: {typeDescription.description}
            </Typography>
	    {params.row.type === "Blue" && <Typography
              fontWeight={500}
              textTransform={"capitalize"}
              variant="body2"
            >
              {params.row.seqType} Sequencing
            </Typography>}
	    {params.row.type === "Orange" && <Typography
              fontWeight={500}
              textTransform={"capitalize"}
              variant="body2"
            >
              {params.row.annotationType}
            </Typography>}
	    {params.row.type === "Purple" && <Typography
              fontWeight={500}
              textTransform={"capitalize"}
              variant="body2"
            >
              {params.row.readType}-End Reads
            </Typography>}
          </Stack>
          <Stack direction={"row"} rowGap={3} columnGap={6}>
            <Stack>
              <Typography variant="body2" pb={1}>
                Date Created
              </Typography>
              <Typography variant="body2" fontWeight={500}>
                {formatDate(params.row.date)}
              </Typography>
            </Stack>
            <Stack>
              <Typography variant="body2" pb={1}>
                Owner
              </Typography>
              <Typography variant="body2" fontWeight={500}>
                {params.row.username}
              </Typography>
            </Stack>
          </Stack>
          <Stack>
            <Typography variant="body2" pb={1}>
              Share Status
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {status}
            </Typography>
            <Box sx={{ pt: 1 }}>
              {!viewPublic && (
                <Button
                  size="small"
                  // startIcon={status==='Public'?<PublicOff/>:<Public/>}
                  onClick={handleStatus}
                >
                  Change to {status === "Public" ? "Private" : "Public"}
                </Button>
              )}
            </Box>
          </Stack>
        </Stack>
      </Stack>
    </Fragment>
  );
}

export function DetailsDrawer(props) {
  const {
    apiRef,
    params,
    listView,
    onDescriptionChange,
    onTitleChange,
    onStatusChange,
    onClose,
    viewPublic,
    ...other
  } = props;

  return (
    <ProjectDrawer
      anchor={listView ? "bottom" : "right"}
      width={"50%"}
      onClose={onClose}
      {...other}
    >
      {params && (
        <DrawerContent
          params={params}
          onDescriptionChange={onDescriptionChange}
          onStatusChange={onStatusChange}
          onTitleChange={onTitleChange}
          onClose={onClose}
          viewPublic={viewPublic}
        />
      )}
    </ProjectDrawer>
  );
}
