import React, { Fragment, useState } from "react";
import { useTheme } from "@mui/material/styles";
import ContentCard from "../ContentCard";
import { Box, Button, Chip, Stack, styled, Typography, useMediaQuery } from "@mui/material";
import { InfoBody, InfoHeader } from "components/pages/InfoDrawer";
import { CloudUpload } from "@mui/icons-material";
import { useDropzone } from "react-dropzone";
import { showSnackbar } from "features/api/snackbarActions";
import { selectProjectId, selectIsProjectOwner, useGetProjectQuery, selectSequencingType } from "features/api/apiSlice.ts";
import { useUploadMetabarcodingMutation } from "features/api/purpleSlice.ts";
import { useAppDispatch } from "app/hooks.ts";
import CyverseUploadDialog from "./CyverseUploadDialog";
import NanoImport from "../../BlueLine/nanopore/nano-select/NanoImport";

export default function SelectCard() {
  const isProjectOwner = selectIsProjectOwner();
  const seqType = selectSequencingType();
  if (seqType === "nanopore") {
      return isProjectOwner && <NanoImport />;
  }
  return isProjectOwner && <ContentCard title="Select Sequences" content={<Content />} infoDrawer={{ title: "Metabarcoding Upload", body: <InfoDrawer /> }} />;
}
function Content() {
  const [directory, setDirectory] = React.useState([]);
  return (
    <Stack gap={2}>
      <Dropzone directory={directory} setDirectory={setDirectory} />
    </Stack>
  );
}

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

function Dropzone(props) {
  //const { handleFileChange, directory, setDirectory } = props;
  const { directory, setDirectory } = props;
  const [loading, setLoading] = useState(false);
  const dispatch = useAppDispatch();
  const pid = selectProjectId();
  const [uploadMetabarcoding] = useUploadMetabarcodingMutation();
  const [openCyverse, setOpenCyverse] = useState(false);
  const dialogTheme = useTheme();
  const fullScreen = useMediaQuery(dialogTheme.breakpoints.down("md"));
  const { data } = useGetProjectQuery();
  const hasActiveDemux = !!data?.demux?.status &&  !["STOPPED", "CANCELLED", "FAILED"].includes(data.demux.status);
  const handleOpenCyverse = () => {
    setOpenCyverse(true);
  };
  const handleCloseCyverse = () => {
    setOpenCyverse(false);
  };
  const { getRootProps, getInputProps } = useDropzone({
    maxFiles: 196,
    accept: {
      'application/gzip': ['.fastq.gz'],
    },
    onDrop: (acceptedFiles) => {
      setDirectory([...directory, ...acceptedFiles]);
    },
  });
  const removeFile = (file) => {
    const newFiles = [...directory];
    newFiles.splice(newFiles.indexOf(file), 1);
    setDirectory(newFiles);
  };
  const files = directory.map((file) => (
    <Box key={file.path}>
      <Chip
        variant="outlined"
        size="medium"
        label={file?.name}
        onDelete={() => removeFile(file)}
      ></Chip>
    </Box>
    // <li key={file.path}>
    //   {file.name}
    //   {/* - {file.size} bytes */}
    // </li>
  ));

  const handleUpload = async () => {
    setLoading(true);
    if (
      directory.length < 1 ||
      directory.some((file) => !file.name.endsWith(".fastq.gz"))
    ) {
      dispatch(showSnackbar("You must upload fastq.gz files.", "error"));
      setLoading(false);
      return;
    }

    const errors = [];
    const successes = [];

    await Promise.all(
      directory.map(async (file) => {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("pid", pid);

        const resp = await uploadMetabarcoding(formData);

        if (resp.error || resp?.data?.error) {
          errors.push(resp.error?.data?.error  || `Failed upload: ${file.name}`);
        } else {
          successes.push(`Uploaded ${file.name}`);
        }
      })
    );

    if (errors.length === 0) {
      dispatch(showSnackbar(successes, "success"));
    } else if (successes.length === 0) {
      dispatch(showSnackbar(errors, "error"));
    } else {
      dispatch(showSnackbar(errors, "warning"));
    }
    setLoading(false);
    setDirectory([]); // clear files after upload
  };
  if (hasActiveDemux) {
    return (
      <Typography>
        A Demultiplexing job is currently running or complete, and as such uploading sequencing files is disabled.
      </Typography>
    );
  }
  // console.log(directory, getRootProps, getInputProps)
  return (
    <Stack className="" gap={2}>
      <Box>
        <Button onClick={handleOpenCyverse}>
          Add From Cyverse
        </Button>
      </Box>
      <Stack
        {...getRootProps({ className: "dropzone-area" })}
        sx={{
          alignItems: "center",
          justifyContent: "center",
          borderColor: "secondary.main",
          height: "150px",
          maxWidth: "400px",
        }}
      >
        <VisuallyHiddenInput
          {...getInputProps({ directory: "true" })}
        />
        {/* <input {...getInputProps()} /> */}
        <CloudUpload />
        <Typography variant="body1">Upload FASTQ.GZ files</Typography>
      </Stack>
      {files.length > 0 && (
        <Stack>
          {/* <Typography variant='body1'>Files</Typography> */}
          <Stack gap={1} direction="row" flexWrap={"wrap"}>
            {files}
          </Stack>
          <Box sx={{ mt: 2 }}>
            <Button
              variant="contained"
              color="primary"
              onClick={handleUpload}
              disabled={loading}
            >
              {loading ? "Uploading..." : "Upload"}
            </Button>
          </Box>
        </Stack>
      )}
      <CyverseUploadDialog
        fileNameRegex={/^[A-Za-z0-9.-]+_[^_]+_L[0-9]{3}_R[12]_001\.fastq\.gz$/}
        fileTypeLimits={["application/gzip"]}
        open={openCyverse}
        onClose={handleCloseCyverse}
        fullScreen={fullScreen}
      />
    </Stack>
  );
}

function InfoDrawer() {
  return (
    <Fragment>
      <Stack gap={2}>
        <InfoHeader>Metabarcoding Upload</InfoHeader>
        <InfoBody>
          If you have an account in <a href="https://cyverse.org/" rel="noreferrer" target="_blank">
          CyVerse</a>, you can choose to add FASTQ.GZ files stored in the CyVerse
          Data Store by clicking the "Add From Cyverse" button. If you have not
          used that functionality in the last few hours, you will be prompted for
          your <strong>Cyverse credentials</strong> (do not use you DNA Subway 2.0
          login credentials). That may take a decent amount of time depending on
          the size and quantity of files being added. You may alternatively upload
          files using your device's built-in file upload functionality. That upload
          is usually faster than adding files from CyVerse.
        </InfoBody>
        <InfoBody>
          The FASTQ.GZ files must be in Illumina file format, and must follow the&nbsp;
          <a href="https://help.basespace.illumina.com/files-used-by-basespace/fastq-files#naming"
          target="_blank" rel="noreferrer">Illumina Naming Convention</a>. If they do not you will
          see the error "Invalid filename format".
        </InfoBody>
      </Stack>
    </Fragment>
  );
}
