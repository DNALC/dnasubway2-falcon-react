/**
 * Main component for the Basecalling page, allowing users to submit new basecalling jobs
 * and view existing jobs. Integrates with Dorado, the Oxford Nanopore basecaller.
 *
 * @component
 * @returns {JSX.Element}
 */

/**
 * Displays a file as a Chip with an optional delete button.
 *
 * @param {Object} props
 * @param {string} props.title - Title for the file display.
 * @param {FileList|Array<File>} props.file - File(s) to display.
 * @param {Function} props.handleDelete - Callback to delete the file.
 * @returns {JSX.Element|null}
 */

/**
 * Styled FormControlLabel for radio buttons with custom styles.
 *
 * @param {Object} props
 * @returns {JSX.Element}
 */

/**
 * Accordion component for basecalling job submission.
 *
 * @returns {JSX.Element}
 */

/**
 * Dropzone component for uploading .pod5 files.
 *
 * @param {Object} props
 * @param {Function} props.handleFileChange - Callback when files are selected.
 * @param {Array<File>} props.baseFile - List of currently selected files.
 * @param {Function} props.setBaseFile - Setter for updating selected files.
 * @returns {JSX.Element}
 */

/**
 * Form content for submitting a basecalling job, including file upload,
 * model selection, kit selection, and output name.
 *
 * @param {Object} props
 * @returns {JSX.Element}
 */

/**
 * Dialog container for the basecalling job submission form.
 *
 * @param {Object} props
 * @param {Function} props.onClose - Callback to close the dialog.
 * @param {boolean} props.open - Whether the dialog is open.
 * @param {boolean} [props.fullScreen] - Whether the dialog is fullscreen.
 * @returns {JSX.Element}
 */

/**
 * Loading indicator component for job submission.
 *
 * @returns {JSX.Element}
 */
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogContent,
  FormControl,
  FormControlLabel,
  FormLabel,
  IconButton,
  Radio,
  RadioGroup,
  Stack,
  styled,
  TextField,
  Typography,
  useMediaQuery,
} from "@mui/material";
import React, { Children, Fragment, useState } from "react";
import { DrawerHeader } from "../user-dashboard/GridUserProjects/ProjectDrawer";
import SelectLabel from "../BlueLine/components/SelectLabel";
import Select from "react-select";
import {
  blue,
  darkBlue,
  medGrey,
  offWhite,
} from "../BlueLine/components/Colors";
import {
  Add,
  Close,
  CloudUpload,
  ExpandMore,
  KeyboardArrowRight,
  Upload,
  UploadFile,
} from "@mui/icons-material";
import FalconDropzone from "components/common/FalconDropzone";
import BaseCallGrid from "./BaseCallGrid";
import { useDropzone } from "react-dropzone";
import { Link } from "react-router-dom";
import { showSnackbar } from "features/api/snackbarActions";
import {
  useUploadPod5Mutation,
  useBasecallMutation,
} from "features/api/apiSlice.ts";
import { useAppDispatch } from "app/hooks.ts";

const kitOptions = [
  "EXP-NBD103",
  "EXP-NBD104",
  "EXP-NBD114",
  "EXP-NBD114-24",
  "EXP-NBD196",
  "EXP-PBC001",
  "EXP-PBC096",
  "SQK-16S024",
  "SQK-16S114-24",
  "SQK-LWB001",
  "SQK-MLK111-96-XL",
  "SQK-MLK114-96-XL",
  "SQK-NBD111-24",
  "SQK-NBD111-96",
  "SQK-NBD114-24",
  "SQK-NBD114-96",
  "SQK-PBK004",
  "SQK-PCB109",
  "SQK-PCB110",
  "SQK-PCB111-24",
  "SQK-PCB114-24",
  "SQK-RAB201",
  "SQK-RAB204",
  "SQK-RBK001",
  "SQK-RBK004",
  "SQK-RBK110-96",
  "SQK-RBK111-24",
  "SQK-RBK111-96",
  "SQK-RBK114-24",
  "SQK-RBK114-96",
  "SQK-RLB001",
  "SQK-RPB004",
  "SQK-RPB114-24",
  "TWIST-16-UDI",
  "TWIST-96A-UDI",
  "VSK-PTC001",
  "VSK-VMK001",
  "VSK-VMK004",
  "VSK-VPS001",
];
const options = kitOptions.map((item) => ({ value: item, label: item }));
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

function FileDisplay(props) {
  const { title, file, handleDelete, ...other } = props;

  return (
    file && (
      <Box>
        <Chip
          variant="outlined"
          size="medium"
          label={file[0]?.name}
          onDelete={file[0]?.name === "Automatic" ? undefined : handleDelete}
        ></Chip>
      </Box>
    )
  );
}

const StyledFormControlLabel = styled((props) => (
  <FormControlLabel {...props} />
))(({ theme }) => ({
  borderRadius: "4px",
  paddingRight: "16px",
  marginLeft: 0,
  // border:`solid 2px ${blue}`,

  color: darkBlue,
  ".Mui-checked": {
    color: blue,
  },
  ":focus-within": {
    // backgroundColor:blue,
    // color:offWhite,
    outline: `solid 2px ${darkBlue}`,
  },
  variants: [
    {
      props: { checked: true },

      style: {
        color: blue,
      },
    },
  ],
}));
export default function BaseCallingMain() {
  const [open, setOpen] = useState(false);
  const isBelowMd = useMediaQuery((theme) => theme.breakpoints.down("md"));
  return (
    <Fragment>
      <Box>
        <Stack gap={2}>
          <Stack
            direction={"row"}
            gap={2}
            flexWrap={"wrap"}
            justifyContent={"space-between"}
            alignItems={"center"}
            sx={{ px: 1 }}
          >
            <Stack gap={1}>
              <Typography variant="h6" fontWeight={500}>
                Basecall Jobs
              </Typography>
              <Typography variant="subtitle1">
                Run Dorado, the Oxford Nanopore basecaller. <span></span>
                <Link
                  style={{ textDecoration: "underline" }}
                  to="https://dorado-docs.readthedocs.io/en/latest/basecaller/basecall_overview/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Learn more about Dorado.
                </Link>
              </Typography>
            </Stack>
            <Box>
              <Button
                onClick={() => setOpen(true)}
                variant="contained"
                startIcon={
                  <img
                    src="https://dorado-docs.readthedocs.io/en/latest/extra/assets/nanopore.logo.png"
                    alt="Oxford Nanopore logo"
                    height={24}
                  ></img>
                }
              >
                New Basecall
              </Button>
            </Box>
          </Stack>
          {/* <AccordionBase></AccordionBase> */}

          <BaseCallGrid></BaseCallGrid>
        </Stack>
      </Box>
      <DialogContainer
        open={open}
        onClose={() => setOpen(false)}
        fullScreen={isBelowMd}
      ></DialogContainer>
    </Fragment>
  );
}
function AccordionBase() {
  const [expanded, setExpanded] = useState(false);
  const [loading, setLoading] = useState(false);
  setTimeout(() => {
    if (loading) {
      setLoading(false);
    }
  }, 5000);
  return (
    <Box>
      <Accordion
        elevation={0}
        sx={{
          border: `solid 1px ${darkBlue}`,
          borderRadius: 2,
        }}
      >
        <AccordionSummary
          expandIcon={<ExpandMore />}
          aria-controls="basecalling-content"
          id="basecalling-header"
        >
          Basecalling
        </AccordionSummary>
        <AccordionDetails>
          {loading ? (
            <Loading></Loading>
          ) : (
            <BasecallingContent
              loading={loading}
              setLoading={setLoading}
            ></BasecallingContent>
          )}
        </AccordionDetails>
      </Accordion>
    </Box>
  );
}
function Dropzone(props) {
  const { handleFileChange, baseFile, setBaseFile } = props;
  const { getRootProps, getInputProps } = useDropzone({
    maxFiles: 100,

    onDrop: (acceptedFiles) => {
      setBaseFile([...baseFile, ...acceptedFiles]);
    },
  });
  const removeFile = (file) => {
    const newFiles = [...baseFile];
    newFiles.splice(newFiles.indexOf(file), 1);
    setBaseFile(newFiles);
  };
  const files = baseFile.map((file) => (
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
  // console.log(baseFile, getRootProps, getInputProps)
  return (
    <Stack className="" gap={2} py={2}>
      <Stack
        {...getRootProps({ className: "dropzone-area" })}
        sx={{ alignItems: "center", borderColor: darkBlue }}
      >
        <VisuallyHiddenInput
          type="file"
          multiple
          {...getInputProps()}
        ></VisuallyHiddenInput>
        {/* <input {...getInputProps()} /> */}
        <CloudUpload />
        <Typography variant="body1">Upload .pod5 files</Typography>
      </Stack>
      {files.length > 0 && (
        <Stack>
          {/* <Typography variant='body1'>Files</Typography> */}
          <Stack gap={1} direction="row" flexWrap={"wrap"}>
            {files}
          </Stack>
        </Stack>
      )}
    </Stack>
  );
}

function BasecallingContent(props) {
  const [loading, setLoading] = useState(false);
  const [speed, setSpeed] = useState("fast");
  const [kit, setKit] = useState("");
  const [outputName, setOutputName] = useState("");
  const [refSeq, setRefSeq] = useState(null);
  const [baseFile, setBaseFile] = useState([]);
  const dispatch = useAppDispatch();
  const [basecall, { ...basecallOther }] = useBasecallMutation();
  const [uploadPod5, { ...uploadPod5Other }] = useUploadPod5Mutation();
  const reader = new FileReader();
  const handleOutputNameChange = (e) => {
    setOutputName(e.target.value);
  };
  const handleSpeedChange = (e) => {
    setSpeed(e.target.value);
  };
  const handleKitChange = (kitSelect) => {
    setKit(kitSelect);
  };
  const handleRefChange = async (e) => {
    const file = e.target.files;
    setRefSeq(file);
  };
  const handleFileChange = async (e) => {
    const file = e.target.files;
    setBaseFile(file);
  };
  const handleDelete = () => {
    setRefSeq(null);
  };
  const handleBaseFile = (e) => {
    const file = e.target.files;

    setBaseFile(file);
  };
  const handleBaseFileDelete = () => {
    setBaseFile(undefined);
  };
  const handleUpload = async () => {
    if (
      baseFile.length < 1 ||
      baseFile.some((file) => !file.name.endsWith(".pod5"))
    ) {
      dispatch(showSnackbar("You must upload pod5 files.", "error"));
      setLoading(false);
      return;
    }
    if (!["fast", "hac", "sup"].includes(speed)) {
      dispatch(
        showSnackbar("You must choose one of the suggested models.", "error")
      );
      setLoading(false);
      return;
    }
    if (!kit || !kit.value) {
      dispatch(showSnackbar("You must choose a sequencing kit.", "error"));
      setLoading(false);
      return;
    }
    if (!outputName) {
      dispatch(showSnackbar("You must provide an output name.", "error"));
      setLoading(false);
      return;
    }
    const uploadedIds = [];
    await Promise.all(
      baseFile.map(async (file) => {
        const formData = new FormData();
        formData.append("file", file);
        const resp = await uploadPod5(formData).unwrap();
        uploadedIds.push(resp.id);
      })
    );
    const resp = await basecall({
      podfile_ids: uploadedIds,
      output_name: outputName,
      model: speed,
      kit: kit.value,
    });
    if (resp.error) {
      dispatch(
        showSnackbar(
          resp.error?.data?.error ||
            "Request timed out, the job may still submit but it may take a few more minutes.",
          "error"
        )
      );
    }
    if (resp.data) {
      dispatch(showSnackbar("Basecalling job submitted", "success"));
    }
    setLoading(false);
  };

  return (
    <Stack maxWidth={500} gap={2} sx={{ marginX: "auto" }}>
      <Stack gap={2}>
        <Dropzone
          handleFileChange={handleFileChange}
          baseFile={baseFile}
          setBaseFile={setBaseFile}
        ></Dropzone>
        {/* <Box>
         <Button
      component="label"
      role={undefined}
      tabIndex={-1}
      startIcon={<Upload/>}
      variant='outlined'
    
    >
        Upload File
            <VisuallyHiddenInput
            type="file"
            directory="" 
            webkitdirectory=""
            onChange={handleFileChange}
            multiple
            ></VisuallyHiddenInput>
        </Button>
        </Box> */}
        {/* <FileDisplay file={baseFile} handleDelete={handleBaseFileDelete} title={'Basecall file:'}/> */}
        <TextField
          onChange={handleOutputNameChange}
          type="text"
          id="output"
          name="output"
          label="Output Name"
        ></TextField>

        <FormControl sx={{ ml: 1 }}>
          <FormLabel id="speed-label">Model Type</FormLabel>
          <RadioGroup
            aria-labelledby="speed-label"
            name="speed-level"
            value={speed}
            onChange={handleSpeedChange}
          >
            <StyledFormControlLabel
              sx={{ mb: 0 }}
              control={<Radio />}
              value="fast"
              label="Fast"
            ></StyledFormControlLabel>
            <StyledFormControlLabel
              sx={{ mb: 0 }}
              control={<Radio />}
              value="hac"
              label="High-Accuracy"
            ></StyledFormControlLabel>
            <StyledFormControlLabel
              sx={{ mb: 0 }}
              control={<Radio />}
              value="sup"
              label="Super Accurate"
            ></StyledFormControlLabel>
          </RadioGroup>
        </FormControl>

        <Stack>
          <SelectLabel>Select Sequencing Kit Type</SelectLabel>
          <Select
            menuPortalTarget={document.body}
            styles={{
              menuPortal: (base) => ({
                ...base,
                zIndex: 9999,
              }),
              container: (base) => ({
                ...base,
                fontFamily: "poppins",
                width: "100%",
              }),
              control: (base) => ({
                ...base,
                minHeight: "44px",
              }),
              placeholder: (base) => ({
                ...base,
              }),
              valueContainer: (base) => ({
                ...base,
                width: "100%",
                overflow: "hidden",
                height: "100%",
              }),
              multiValue: (base) => ({
                ...base,
              }),
              groupHeading: (base) => ({
                ...base,
                color: darkBlue,
                background: medGrey,
                fontSize: "14px",
                marginTop: 0,
                paddingTop: "6px",
                paddingBottom: "6px",
              }),
            }}
            theme={(theme) => ({
              ...theme,
              colors: {
                ...theme.colors,
                primary: darkBlue,
              },
            })}
            value={kit}
            onChange={handleKitChange}
            options={options}
            name="kitSelect"
          ></Select>
        </Stack>
        {false && (
          <Box>
            <Button
              component="label"
              role={undefined}
              tabIndex={-1}
              variant="text"
              color={darkBlue}
              sx={{ textDecoration: "underline" }}
            >
              Include Custom Barcode
              <VisuallyHiddenInput
                type="file"
                accept=".fasta"
                onChange={handleRefChange}
                value={refSeq ? refSeq[0]?.filename : ""}
              ></VisuallyHiddenInput>
            </Button>
          </Box>
        )}
        <FileDisplay
          file={refSeq}
          handleDelete={handleDelete}
          title={"Reference Sequence (.fasta):"}
        />
        {/* <Box sx={{alignSelf:'flex-end'}}>     */}
        {loading ? (
          <Loading></Loading>
        ) : (
          <Button
            variant="contained"
            color="primary"
            onClick={() => {
              setLoading(true);
              handleUpload();
            }}
            endIcon={<KeyboardArrowRight />}
          >
            Run Basecaller
          </Button>
        )}
        {/* </Box>   */}
      </Stack>
    </Stack>
  );
}

function DialogContainer(props) {
  const { onClose, ...other } = props;
  return (
    <Dialog
      {...props}
      maxWidth={"md"}
      closeAfterTransition={true}
      sx={{
        minWidth: "30dvw",
      }}
      aria-labelledby="dialog-title"
    >
      <Stack sx={{ minWidth: "40dvw" }}>
        <DrawerHeader>
          <Stack
            direction={"row"}
            sx={{ justifyContent: "space-between", width: "100%" }}
          >
            <Typography variant="h6" id="dialog-title">
              Basecalling
            </Typography>
            <IconButton aria-label="close" onClick={onClose}>
              <Close />
            </IconButton>
          </Stack>
        </DrawerHeader>
        <DialogContent>
          <BasecallingContent></BasecallingContent>
        </DialogContent>
      </Stack>
    </Dialog>
  );
}

function Loading() {
  return (
    <Stack>
      <CircularProgress disableShrink></CircularProgress>
      <Typography>Submitting Basecalling Files and Job...</Typography>
    </Stack>
  );
}
