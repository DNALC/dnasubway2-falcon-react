import Flex from "components/common/Flex";
import React, { useCallback } from "react";
import { Row } from "react-bootstrap";
import { useDropzone } from "react-dropzone";
import {
  useUploadNanoFilesMutation,
  useUploadNanoDirectoryMutation,
} from "features/api/blueSlice.ts";
import cloudUpload from "assets/img/icons/cloud-upload.svg";
import { TextField, Box, FormHelperText, Button, Stack } from "@mui/material";
import {
  CloudUpload,
  DriveFolderUpload,
  UploadFile,
} from "@mui/icons-material";
import SelectLabel from "./SelectLabel.js";

/**
 * Dropzone component for uploading files or directories, encoding file contents as Base64.
 *
 * @component
 * @param {Object} props - Component props.
 * @param {boolean} [props.directory=false] - If true, enables directory upload mode; otherwise, allows multiple file uploads.
 * @param {Object} props.projectData - Project data object, expected to contain a `project` with an `id`.
 *
 * @example
 * <MyDropzone directory={true} projectData={projectData} />
 *
 * @returns {JSX.Element} The rendered Dropzone component.
 */
function MyDropzone({ directory = false, projectData }) {
  const [uploadFiles, { ...uploadFilesOther }] = useUploadNanoFilesMutation();
  const [uploadDirectory, { ...uploadDirectoryOther }] =
    useUploadNanoFilesMutation();
  function arrayBufferToBase64(buffer) {
    let binary = "";
    const bytes = new Uint8Array(buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary);
  }
  const onDrop = useCallback(async (acceptedFiles) => {
    const fileContents = {};
    // Read each file's content and prepare JSON data
    for (const file of acceptedFiles) {
      const content = await file.arrayBuffer(); // .text() for text files; .arrayBuffer() for binary
      const base64Content = arrayBufferToBase64(content);
      //const uint8Array = new Uint8Array(arrayBuffer);

      // Convert to a Base64 string
      //const base64String = btoa(String.fromCharCode(...uint8Array));
      fileContents[file.webkitRelativePath || file.path] = base64Content;
    }
    if (directory) {
      uploadDirectory({ files: fileContents, pid: projectData?.project?.id });
    } else {
      const folderName = document.getElementById("folder-name")?.value;
      if (!folderName) {
        alert(
          "You must provide a name with which to save the concatenation of these files."
        );
        return;
      }
      uploadFiles({
        files: fileContents,
        folder: folderName,
        pid: projectData?.project?.id,
      });
      console.log(folderName);
      console.log(fileContents);
    }
  }, []);
  const dropzoneOptions = directory
    ? { onDrop, useFsAccessApi: false }
    : { onDrop };
  const { acceptedFiles, getRootProps, getInputProps } =
    useDropzone(dropzoneOptions);

  const files = acceptedFiles.map((file) => (
    <li key={file.path}>
      {file.path} - {file.size} bytes
    </li>
  ));

  return (
    <>
      {!directory ? (
        <SelectLabel>Enter sample name (required)</SelectLabel>
      ) : (
        ""
      )}
      <Stack gap={2} direction={{ xs: "column", sm: "row" }}>
        {!directory ? (
          <TextField
            className="text-center"
            size="small"
            id="folder-name"
            variant="outlined"
            sx={{ width: "100%" }}
          />
        ) : (
          ""
        )}

        <Button
          {...getRootProps({
            className: "",
            variant: "contained",
            sx: { textWrap: "nowrap", width: "100%" },
          })}
          startIcon={directory ? <DriveFolderUpload /> : <UploadFile />}
        >
          <input
            {...getInputProps(directory ? { webkitdirectory: "true" } : {})}
          />
          {directory
            ? "Upload an entire directory of directories"
            : "Upload multiple individual files"}
        </Button>
      </Stack>
    </>
  );
}

export default MyDropzone;
