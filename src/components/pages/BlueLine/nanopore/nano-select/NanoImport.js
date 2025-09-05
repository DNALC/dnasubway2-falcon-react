import {
  Box,
  Button,
  Collapse,
  createTheme,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  IconButton,
  Menu,
  MenuItem,
  Radio,
  RadioGroup,
  Stack,
  styled,
  TextField,
  Typography,
  useRadioGroup,
} from "@mui/material";
import React, { useEffect, useState, useRef } from "react";
import PropTypes from "prop-types";
import { Card } from "react-bootstrap";
import { blue, textSecondary } from "../../components/Colors";
import { Bookmark, Close, DriveFolderUpload } from "@mui/icons-material";
import { ButtonTooltip } from "components/pages/ButtonTooltip";
import {
  api,
  selectProjectId,
  selectProjectResult,
  useBasecallOutputsQuery,
  useUploadBasecallOutputMutation,
  useDuplicateFileMutation,
} from "features/api/apiSlice.ts";
import {
  useUploadNanoDirectoryMutation,
  useUploadNanoFilesMutation,
} from "features/api/blueSlice.ts";
import { useAppDispatch, useAppSelector } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";
import SampleOverlay from "../../sanger/select/SelectSample";
import SavedSequences from "../../components/SavedSequences";
import BasecallImport from "./BasecallImport";

const StyledFormControlLabel = styled((props) => (
  <FormControlLabel {...props} />
))(({ theme }) => ({
  borderRadius: "4px",
  boxSizing: "border-box",
  margin: "0",
  minWidth: "276px",
  color: "rgb(52, 64, 80)",
  //  alignItems:'start',
  paddingRight: "9px",
  border: `1px solid lightgrey`,

  variants: [
    {
      props: { checked: true },

      style: {
        border: `1px solid ${blue}`,
        color: theme.palette.primary.main,
        ".MuiFormControlLabel-root": {},
        ".MuiFormControlLabel-label": {},
      },
    },
  ],
}));
function BasecallDataGrid(props) {
  const { basecallData, isLoading } = props;
  console.log(basecallData);
  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <Typography variant="h6">Basecalls</Typography>

      {basecallData &&
        basecallData.map((item) => <div key={item.id}>{item.name}</div>)}
    </div>
  );
}

//Dialog for selecting sequences from the sequence collection to add to project

function SequenceRepoDialog(props) {
  const { open, onClose, pid } = props;
  const uid = useAppSelector(selectProjectResult).data.user.uid;
  const { data: basecallData, isLoading } = useBasecallOutputsQuery();

  const type =
    useAppSelector(selectProjectResult).data.projectInfo.sequencingType;
  const elevatedAccess =
    api.endpoints.getProfile.useQueryState().data.elevated_access;
  const [uploadBasecall, { ...other }] = useUploadBasecallOutputMutation();
  const [duplicate, { ...duplicateother }] = useDuplicateFileMutation();
  const dispatch = useAppDispatch();
  const [basecallView, setBasecallView] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [selectedNanoRowIds, setSelectedNanoRowIds] = useState([]);
  const [selectedNanoporeIds, setSelectedNanoporeIds] = useState([]);
  const handleUpload = async () => {
    console.log(selectedIds);
    if (selectedIds.length > 0) {
      try {
        let resp;
        resp = await duplicate({ datafile_id: selectedIds, pid: pid }).unwrap();
        dispatch(
          showSnackbar(
            "Sanger sequences successfully added to project, you may use them in 'Analyze'.",
            "success"
          )
        );
      } catch (err) {
        const message = err.data.warnings[0]
          ? `${err.data.error} ${err.data.warnings[0]}`
          : err.data.error;
        dispatch(showSnackbar(message, "error"));
      }
    }
    if (selectedNanoporeIds.length > 0) {
      try {
        let resp;
        resp = await uploadBasecall({ seq_ids: selectedNanoporeIds, pid: pid });
        if (resp.error) {
          dispatch(
            showSnackbar(
              resp.error?.data?.error || "Failed to add nanopore sequences to project.",
              "error"
            )
          );
        } else {
          dispatch(
            showSnackbar(
              "Nanopore sequences successfully added to project.",
              "success"
            )
          );
        }
      } catch (err) {
        dispatch(showSnackbar(err.data.error, "error"));
      }
    }
  };
  const onCloseEvent = () => {
    setSelectedNanoporeIds([]);
    setSelectedNanoRowIds([]);
    setSelectedIds([]);
    onClose?.();
  };
  return (
    <Dialog
      open={open}
      onClose={onCloseEvent}
      closeAfterTransition={false}
      scroll="paper"
      fullWidth
      maxWidth="md"
      aria-labelledby="dialog-title"
      slotProps={{
        paper: {
          sx: {
            height: "90vh",
            maxHeight: "600px",
          },
        },
      }}
    >
      <DialogTitle id="dialog-title">
        Sequence Collection
        <IconButton
          aria-label="close"
          onClick={onCloseEvent}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
          }}
        >
          <Close></Close>
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Stack gap={2}>
          {/* {elevatedAccess && basecallData && basecallData.length > 0 && (
            <Box>
              <Button onClick={() => setBasecallView(!basecallView)}>
                View Basecall Sequences
              </Button>
            </Box>
          )} */}
          {elevatedAccess && basecallView && (
            <BasecallDataGrid
              basecallData={basecallData}
              isLoading={isLoading}
            />
          )}

          <SavedSequences
            uid={uid}
            selectedIds={selectedIds}
            setSelectedIds={setSelectedIds}
            selectedNanoRowIds={selectedNanoRowIds}
            setSelectedNanoRowIds={setSelectedNanoRowIds}
            selectedNanoporeIds={selectedNanoporeIds}
            setSelectedNanoporeIds={setSelectedNanoporeIds}
            type="nanopore"
          ></SavedSequences>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 2, py: 2 }}>
        <ButtonTooltip
          enableConditions
          conditionTest={
            selectedIds.length > 0 || selectedNanoporeIds.length > 0
          }
          onClick={handleUpload}
          tooltipProps={{
            title: "Select sequences to add to project",
          }}
          buttonProps={{ variant: "contained" }}
        >
          Add to Project
        </ButtonTooltip>
        <Button onClick={onCloseEvent} variant="text">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}
/**
 * NanoImport is a React component for importing Nanopore sequencing files into a project.
 *
 * This component allows users to upload either multiple files or entire directories (with nested folders)
 * from their device, or import files from a DNA Subway sequence collection. It supports both file and directory
 * upload modes, provides feedback on upload status, and handles duplicate file warnings.
 *
 * Features:
 * - Upload multiple files or nested directories (e.g., fastq_pass) from the user's device.
 * - Name file groups when uploading multiple files.
 * - Import files from a DNA Subway sequence collection via a dialog.
 * - Displays upload progress and error/success notifications.
 * - Disables upload button when required fields are not filled.
 *
 * @component
 * @returns {JSX.Element} The NanoImport upload interface.
 */
export default function NanoImport() {
  const [radioValue, setRadioValue] = useState("directory");
  const [folderName, setFolderName] = useState("");
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const fileInputRef = useRef(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const handleDialogOpen = () => {
    setDialogOpen(true);
  };
  const handleDialogClose = () => {
    setDialogOpen(false);
  };
  const dispatch = useAppDispatch();
  const [uploadFiles, { ...filesOther }] = useUploadNanoFilesMutation();
  const [uploadDirectory, { ...directoryOther }] =
    useUploadNanoDirectoryMutation();
  const pid = selectProjectId();
  function arrayBufferToBase64(buffer) {
    let binary = "";
    const bytes = new Uint8Array(buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary);
  }
  useEffect(() => {
    const fileInput = fileInputRef.current;

    if (!fileInput) {
      return;
    }
    const onCancel = () => {
      // Actions to perform when the file selection is cancelled
      return;
    };

    fileInput.addEventListener("cancel", onCancel);

    return () => {
      fileInput.removeEventListener("cancel", onCancel);
    };
  }, [fileInputRef.current]);
  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = async (event) => {
    const files = event.target.files;
    setLoading(true);
    if (files.length > 0) {
      const fileContents = {};
      for (const file of files) {
        const content = await file.arrayBuffer();
        const base64Content = arrayBufferToBase64(content);
        fileContents[file.webkitRelativePath || file.path || file.name] =
          base64Content;
      }

      if (radioValue === "file") {
        let resp;
        try {
          resp = await uploadFiles({
            files: fileContents,
            folder: folderName,
            pid: pid,
          }).unwrap();
          if (resp?.data?.warnings.length > 0) {
            throw new Error("This file name already exists in your project.");
          }
          setLoading(false);
          dispatch(
            showSnackbar(
              `Your files have been successfully uploaded.`,
              "success"
            )
          );
          setFolderName("");
        } catch (err) {
          setLoading(false);

          dispatch(showSnackbar(`${err}`, "error"));
        }
      } else {
        let resp;
        try {
          resp = await uploadDirectory({
            files: fileContents,
            pid: pid,
          }).unwrap();
          if (resp?.data?.warnings.length > 0) {
            throw new Error("This file name already exists in your project.");
          }
          dispatch(
            showSnackbar(
              `Your files have been successfully uploaded.`,
              "success"
            )
          );
          setLoading(false);
        } catch (err) {
          dispatch(showSnackbar(`${err}`, "error"));
          setLoading(false);
        }
      }
    }
  };

  const handleChange = (e) => {
    setRadioValue(e.target.value);
  };
  const handleTextChange = (e) => {
    setFolderName(e.target.value);
  };

  useEffect(() => {
    if (radioValue === "file" && !folderName) {
      setDisabled(true);
    } else {
      setDisabled(false);
    }
  }, [radioValue, folderName]);
  const directoryLabel = (
    <Typography variant="p" fontSize={"1.1em"} fontWeight={500}>
      Upload nested folders (fastq_pass)
      {/* if there's a better phrase feel free to change it */}
    </Typography>
  );
  const filesLabel = (
    <Typography variant="p" fontSize={"1.1em"} fontWeight={500}>
      Upload multiple files (fastq)
    </Typography>
  );

  function RadioButtons() {
    return (
      <Stack gap={1}>
        <Typography fontSize={".9em"} fontWeight={500} color="textPrimary">
          Upload from Device:
        </Typography>
        <RadioGroup
          name="upload-options"
          value={radioValue}
          onChange={handleChange}
          style={{ display: "flex", flexDirection: "row" }}
        >
          <Stack direction={"row"} gap={2} flexWrap={"wrap"}>
            <StyledFormControlLabel
              checked={radioValue === "directory"}
              value="directory"
              label={directoryLabel}
              control={<Radio size="small" />}
            ></StyledFormControlLabel>

            <StyledFormControlLabel
              value="file"
              checked={radioValue === "file"}
              label={filesLabel}
              control={<Radio size="small" />}
            ></StyledFormControlLabel>
          </Stack>
        </RadioGroup>
      </Stack>
    );
  }
  // console.log(directoryOther, filesOther)

  return (
    <Card
      className=" justify-content-start align-content-end text-start flex-fill"
      style={{ boxShadow: "none" }}
    >
      <Card.Header className="pb-3">
        <div className="h5">Import Nanopore Files</div>
        <Typography style={{ fontSize: ".95em" }} sx={{ color: textSecondary }}>
          Add nanopore files to your project
        </Typography>
      </Card.Header>
      <Card.Body style={{ paddingTop: 0 }}>
        <Typography fontSize={".9em"} fontWeight={500} color="textPrimary">
          Import from DNA Subway:
        </Typography>
        <Stack direction={"row"} flexWrap={"wrap"} gap={2} pt={1} pb={2}>
          <SampleOverlay />
          <Button
            startIcon={<Bookmark />}
            onClick={handleDialogOpen}
            variant="contained"
          >
            Sequence Collection
          </Button>
          <BasecallImport />
          {/* <Button startIcon={<Bookmark />} variant="outlined" disabled={true}>
            Upload from Device
          </Button> */}
        </Stack>
        {/* <Menu>
                  <MenuItem>Upload nested folders (fastq_pass)</MenuItem>
                  <MenuItem>Upload Multiple Files</MenuItem>
                </Menu> */}
        <Stack direction={{ xs: "column", sm: "row" }} gap={2}>
          <Stack direction="column" width={"fit-content"}>
            <RadioButtons></RadioButtons>
            <Collapse
              in={radioValue === "file"}
              timeout={600}
              mountOnEnter
              unmountOnExit
            >
              <Stack direction="column" pt={2}>
                <Typography
                  variant="p"
                  fontSize={".85em"}
                  fontFamily={"poppins"}
                  color="textPrimary"
                  paddingBottom={1}
                  fontWeight={500}
                >
                  Create a name for this file group
                </Typography>

                <TextField
                  name="folder-name"
                  autoFocus={true}
                  size="small"
                  sx={{ height: "40px" }}
                  value={folderName}
                  onChange={handleTextChange}
                ></TextField>
              </Stack>
            </Collapse>
          </Stack>
          <Box alignContent={"end"} alignSelf={"end"}>
            <FormControl>
              <ButtonTooltip
                loading={directoryOther.status === "pending" || loading}
                onClick={handleButtonClick}
                enableConditions
                conditionTest={!disabled}
                tooltipProps={{ title: "Name the file group" }}
                buttonProps={{
                  variant: "contained",
                  startIcon: <DriveFolderUpload />,
                  sx: { height: "40px" },
                  loadingIndicator: "Uploading...",
                }}
              >
                Upload
              </ButtonTooltip>
              {/* <Button onClick={handleButtonClick} disabled={disabled} startIcon={<DriveFolderUpload/>} variant='contained' style={{height:'40px', boxShadow:'none'}}>Upload</Button> */}
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: "none" }}
                onChange={handleFileChange}
                multiple={radioValue === "file"}
                webkitdirectory={radioValue === "directory" ? "" : undefined}
              />
            </FormControl>
          </Box>
        </Stack>
        <SequenceRepoDialog
          open={dialogOpen}
          onClose={handleDialogClose}
          pid={pid}
        />
        <Stack direction={"row"}>
          <Box></Box>
        </Stack>
      </Card.Body>
    </Card>
  );
}
