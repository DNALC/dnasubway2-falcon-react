import React, { useEffect, useState, useRef } from "react";
import {
  Box,
  Button,
  Collapse,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  IconButton,
  Radio,
  RadioGroup,
  Stack,
  styled,
  TextField,
  Typography,
} from "@mui/material";
import { Card } from "react-bootstrap";
import { blue, textSecondary } from "../../components/Colors";
import { Bookmark, Close, DriveFolderUpload } from "@mui/icons-material";
import { ButtonTooltip } from "components/pages/ButtonTooltip";
import {
  selectProjectId,
  selectProjectResult,
  useGetProjectQuery,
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

//Dialog for selecting sequences from the sequence collection to add to project

function SequenceRepoDialog(props) {
  const { open, onClose, pid } = props;
  const uid = useAppSelector(selectProjectResult).data.user.uid;

  const [uploadBasecall] = useUploadBasecallOutputMutation();
  const [duplicate] = useDuplicateFileMutation();
  const dispatch = useAppDispatch();
  const [selectedIds, setSelectedIds] = useState([]);
  const [selectedNanoRowIds, setSelectedNanoRowIds] = useState([]);
  const [selectedNanoporeIds, setSelectedNanoporeIds] = useState([]);
  const handleUpload = async () => {
    console.log(selectedIds);
    if (selectedIds.length > 0) {
      try {
        await duplicate({ datafile_id: selectedIds, pid: pid }).unwrap();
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
  const [uploadFiles] = useUploadNanoFilesMutation();
  const [uploadDirectory, { ...directoryOther }] =
    useUploadNanoDirectoryMutation();
  const pid = selectProjectId();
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
  }, []);
  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = async (event) => {
    const files = event.target.files;
    setLoading(true);
    if (files.length > 0) {
      const formData = new FormData();
      formData.append("pid", pid);
      if (radioValue === "file") {
        formData.append("folder", folderName);
      }
      const paths = [];
      for (const file of files) {
        const path = file.webkitRelativePath || file.name;
        paths.push(path);
        formData.append("file_data", file);
      }
      formData.append("paths", JSON.stringify(paths));

      if (radioValue === "file") {
        try {
          await uploadFiles(formData);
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
          let errorMessage = err?.data?.error || "Bad data";

          if (err?.originalStatus === 413) {
            errorMessage = "The upload is too large for the server to process. Please try smaller files.";
          }
          dispatch(showSnackbar(errorMessage, "error"));
        }
      } else {
        try {
          await uploadDirectory(formData).unwrap();
          dispatch(
            showSnackbar(
              `Your files have been successfully uploaded.`,
              "success"
            )
          );
          setLoading(false);
        } catch (err) {
          let errorMessage = err?.data?.error || "Bad data";

          if (err?.originalStatus === 413) {
            errorMessage = "The upload is too large for the server to process. Please try smaller files.";
          }
          dispatch(showSnackbar(errorMessage, "error"));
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

  const { data } = useGetProjectQuery(undefined);
  const pronameImportData = data?.pronameImport;
  const hasFinishedPronameImport = pronameImportData?.jobs?.some((job) => job?.status === "FINISHED");
  const pronameImportRunning = pronameImportData && Object.keys(pronameImportData).length > 0 && pronameImportData?.running;

  const pronameImportUsed = hasFinishedPronameImport || pronameImportRunning;

  if (pronameImportUsed) {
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
          <Typography color="textPrimary">
            You can not modify Nanopore files once Proname Import is done or while it is running.
          </Typography>
        </Card.Body>
      </Card>
    );
  }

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
                accept=".fq,.fastq,.gz"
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
