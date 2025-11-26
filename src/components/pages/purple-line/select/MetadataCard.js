import React, { useState } from "react";
import ContentCard from "../ContentCard";
import MetadataEdit from "./MetadataEdit.tsx";
import { Box, Button, Chip, FormControl, IconButton, InputLabel, MenuItem, Select, Stack, Typography, useMediaQuery, Dialog, DialogTitle, DialogContent, DialogActions, TextField } from "@mui/material";
import { CloudUpload, Download } from "@mui/icons-material";
import {
  styled,
  useTheme,
} from "@mui/material/styles";
import { useAppDispatch, useAppSelector } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";
import {
  useUploadMetadataMutation,
  useRenameMetadataMutation,
  useCreateMetadataMutation,
  useDeleteMetadataMutation,
  useValidateMetadataMutation,
} from "features/api/purpleSlice.ts";
import { selectProjectId, selectMetadata, selectIsProjectOwner, useGetProjectQuery, dynamicURL } from "features/api/apiSlice.ts";
import CyverseUploadDialog from "./CyverseUploadDialog";

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

const buttons = [
  {
    name: "Create New",
    onClick: () => {
      alert("Start From Scratch");
    },
  },
];

export default function MetadataCard() {
  const isProjectOwner = selectIsProjectOwner();
  return <ContentCard title={isProjectOwner ? "Add Metadata" : "View Metadata"} content={<Content />} />;
}

const MetadataSelector = ({ metadataFiles }: { metadataFiles?: Record<number, string> }) => {
  const isProjectOwner = selectIsProjectOwner();
  const { data: projectData } = useGetProjectQuery();
  const [chosenMetadata, setChosenMetadata] = React.useState("");
  const [renameDialog, setRenameDialog] = useState({
    open: false,
    newName: "",
    error: "",
  });
  const pid = selectProjectId() || "";
  const [renameMetadata] = useRenameMetadataMutation();
  const [validateMetadata] = useValidateMetadataMutation();
  const [deleteMetadata] = useDeleteMetadataMutation();
  const dispatch = useAppDispatch();
  const metadataHasActiveDada2Job = projectData?.dada2?.jobs?.some(
    (job) =>
      job.metadata_file_id === chosenMetadata &&
      !["STOPPED", "CANCELLED", "FAILED"].includes(job.status)
  ) ?? false;

  const handleChange = (event) => {
    setChosenMetadata(event.target.value);
  };

  if (!metadataFiles || Object.keys(metadataFiles).length === 0) {
    return;
  }

  const handleOpenRenameDialog = (currentName) => {
    setRenameDialog({
      open: true,
      newName: currentName || "",
      error: "",
    });
  };

  const handleRenameSubmit = async () => {
    if (!renameDialog.newName.trim()) {
      setRenameDialog((prev) => ({
        ...prev,
        error: "Name cannot be empty.",
      }));
      return;
    }

    try {
      const resp = await renameMetadata({ pid: pid, metadata_file_id: chosenMetadata, new_name: renameDialog.newName }).unwrap();
      dispatch(
        showSnackbar(
          resp.success || "Metadata renamed successfully.",
          "success"
        )
      );
      setRenameDialog({ open: false, newName: "", error: "" });
    } catch (err) {
      const errorMessage = err?.data?.error || "An error occurred while renaming.";
      setRenameDialog((prev) => ({ ...prev, error: errorMessage }));
      dispatch(showSnackbar(errorMessage, "error"));
    }
  };

  const handleValidateMetadata = async () => {
    try {
      const resp = await validateMetadata({ pid: pid, metadata_file_id: chosenMetadata }).unwrap();
      dispatch(
        showSnackbar(
          resp.success || "Metadata validated successfully.",
          "success"
        )
      );
    } catch (err) {
      const data = err?.data || {};
      const errors = [];

      if (data.error) errors.push(data.error);
      if (Array.isArray(data.missing_files)) errors.push(...data.missing_files);
      if (Array.isArray(data.extraneous_files)) errors.push(...data.extraneous_files);
      const errorMessage = err?.data?.error || "An error occurred while validating.";
      dispatch(showSnackbar(errors.length ? errors : ["An error occurred while validating."], "error"));
    }
  };

  const handleDeleteMetadata = async () => {
    try {
      const resp = await deleteMetadata({ pid: pid, metadata_file_id: chosenMetadata }).unwrap();
      dispatch(
        showSnackbar(
          resp.success || "Metadata deleted successfully.",
          "success"
        )
      );
      setChosenMetadata("");
    } catch (err) {
      const errorMessage = err?.data?.error || "An error occurred while deleting.";
      dispatch(showSnackbar(errorMessage, "error"));
    }
  };

  const handleDownload = async (id) => {
    if (!id) return;

    try {
      const response = await fetch(`${dynamicURL()}/metadata_files/${id}.tsv`, {
        method: "GET",
        headers: {
          "Content-Type": "text/tab-separated-values",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch metadata");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;

      const filename = id in metadataFiles && metadataFiles[id].length > 0 ? metadataFiles[id][0] : "metadata.tsv";
      link.setAttribute("download", filename.endsWith(".tsv") ? filename : `${filename}.tsv`);

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Download failed", err);
    }
  };

  return (
    <>
      <Box sx={{ margin: 2 }}>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={2}
          alignItems={{ xs: 'stretch', md: 'center' }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <FormControl sx={{ minWidth: { xs: '92%', sm: 300 } }}>
              <InputLabel id="metadata-select-label">Select Metadata</InputLabel>
              <Select
                labelId="metadata-select-label"
                value={chosenMetadata}
                label="Select Metadata"
                onChange={handleChange}
              >
                {Object.entries(metadataFiles).map(([id, info]) => (
                  <MenuItem key={id} value={Number(id)}>
                    {info[0]}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
	    {chosenMetadata && (
              <IconButton
                color="primary"
                sx={{ mt: "4px" }}
                onClick={() => handleDownload(chosenMetadata)}
              >
                <Download />
              </IconButton>
            )}
          </Box>
          {chosenMetadata && isProjectOwner && (
            <Stack
              direction="row"
              spacing={1}
              flexWrap="wrap"
              justifyContent={{ xs: 'center', sm: 'flex-start' }}
            >
	     {!metadataFiles[chosenMetadata][1] && <Button
                variant="contained"
                color="success"
                size="small"
                onClick={handleValidateMetadata}
              >
                Validate
              </Button>}
	     {metadataFiles[chosenMetadata][1] && <Chip label="Validated" color="success" size="small"/>}
              <Button
                variant="outlined"
                color="primary"
                size="small"
                onClick={() => handleOpenRenameDialog(metadataFiles[chosenMetadata][0])}
              >
                Rename
              </Button>
              {!metadataHasActiveDada2Job && (
              <Button
                variant="outlined"
                color="error"
                size="small"
                onClick={handleDeleteMetadata}
              >
                Delete
              </Button>
              )}
            </Stack>
          )}
        </Stack>
      </Box>
      <Dialog
        open={renameDialog.open}
        onClose={() => setRenameDialog({ ...renameDialog, open: false })}
      >
        <DialogTitle>Rename Metadata File</DialogTitle>
        <DialogContent sx={{ paddingTop: "10px !important" }}>
          <TextField
            fullWidth
            label="New File Name"
            value={renameDialog.newName}
            onChange={(e) =>
              setRenameDialog({
                ...renameDialog,
                newName: e.target.value,
                error: "",
              })
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleRenameSubmit();
              }
            }}
            error={!!renameDialog.error}
            helperText={renameDialog.error}
          />
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setRenameDialog({ ...renameDialog, open: false })}
          >
            Cancel
          </Button>
          <Button variant="contained" onClick={handleRenameSubmit}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
      {chosenMetadata && <MetadataEdit metadataId={chosenMetadata} metadataHasActiveDada2Job={metadataHasActiveDada2Job} />}
    </>
  );
};

function Content() {
  const pid = selectProjectId() || "";
  const isProjectOwner = selectIsProjectOwner();
  const metadataFiles = useAppSelector(selectMetadata) || {};
  const dialogTheme = useTheme();
  const fullScreen = useMediaQuery(dialogTheme.breakpoints.down("md"));
  const [uploadLoading, setUploadLoading] = React.useState(false);
  const [openCyverse, setOpenCyverse] = React.useState(false);
  const handleOpenCyverse = () => {
    setOpenCyverse(true);
  };
  const handleCloseCyverse = () => {
    setOpenCyverse(false);
  };
  const [uploadMetadata] = useUploadMetadataMutation();
  const [createMetadata] = useCreateMetadataMutation();
  const dispatch = useAppDispatch();
  const handleCreateNew = async () => {
    try {
      const resp = await createMetadata({ pid: pid }).unwrap();
      dispatch(
        showSnackbar(
          resp.success || "Metadata created from scratch successfully.",
          "success"
        )
      );
    } catch (err) {
      const errorMessage = err?.data?.error || "An error occurred while creating new metadata.";
      dispatch(showSnackbar(errorMessage, "error"));
    }
    
  };
  const handleFileChange = async (event) => {
    setUploadLoading(true);
    const file = event.target.files[0];
    const reader = new FileReader();
    reader.readAsText(file);
    reader.addEventListener("load", async (event) => {
      const fileContent = event.target.result;
      let resp;
      try {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("pid", pid);
        resp = await uploadMetadata(formData);
        if (resp.error) {
          if (resp.error?.data?.warnings?.length > 0) {
            dispatch(
              showSnackbar(
                resp.error.data.warnings,
                "error"
              )
            );
          } else {
            dispatch(
              showSnackbar(
                resp.error?.data?.error || "Failed to upload metadata file",
                "error"
              )
            );
          }
        } else {
          if (resp.data?.warnings?.length > 0) {
            dispatch(
              showSnackbar(resp.data.warnings, "warning")
            );
          } else {
            dispatch(
              showSnackbar("Your metadata file has been successfully uploaded.", "success")
            );
          }
        }
        setUploadLoading(false);
      } catch (err) {
        //dispatch(showSnackbar(`${err}`, "error"));
        setUploadLoading(false);
      }
    });
  };
  return (
    <Stack gap={2} direction={"column"}>
      {isProjectOwner && <Stack gap={2} direction={{ xs: "column", sm: "row" }}>
      <Box>
        <Button
          loading={uploadLoading}
          component="label"
          role={undefined}
          tabIndex={-1}
          startIcon={<CloudUpload />}
        >
          Upload From Device
          <VisuallyHiddenInput
            type="file"
            accept=".tsv,.txt"
            onChange={handleFileChange}
          />
        </Button>
      </Box>
      <Box>
        <Button onClick={handleOpenCyverse}>
          Add From Cyverse
        </Button>
      </Box>
      <Box>
        <Button onClick={handleCreateNew}>
          Create New
        </Button>
      </Box>
      <CyverseUploadDialog
        fileNameRegex={/\.tsv|\.txt$/}
        fileTypeLimits={["text/tab-separated-values"]}
        open={openCyverse}
        onClose={handleCloseCyverse}
        fullScreen={fullScreen}
      />
      </Stack>}
      <MetadataSelector metadataFiles={metadataFiles} />
    </Stack>
  );
}
