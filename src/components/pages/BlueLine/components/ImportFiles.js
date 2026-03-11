import {
  Box,
  Collapse,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  GlobalStyles,
  IconButton,
  Typography,
  Modal,
  Paper,
  Portal,
  Stack,
  TextField,
  useMediaQuery,
} from "@mui/material";
import Flex from "components/common/Flex";

import React, { createContext, Fragment, useContext, useState } from "react";
import {
  Card,
  Row,
  Col,
  ButtonGroup,
  AccordionCollapse,
  Accordion,
  useAccordionButton,
  AccordionContext,
} from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight } from "@fortawesome/free-solid-svg-icons";
import Divider from "components/common/Divider";
import {
  createTheme,
  styled,
  ThemeProvider,
  useTheme,
} from "@mui/material/styles";
import Button from "@mui/material/Button";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import {
  Add,
  Bookmark,
  CloseOutlined,
  ContentPaste,
  KeyboardArrowDown,
  KeyboardArrowUp,
  ManageSearch,
  PostAdd,
  Remove,
  TravelExplore,
} from "@mui/icons-material";
import PasteFiles from "./PasteFiles";

import DNALCGrid from "./DNALCGrid";
import { blue, darkBlue, offWhite, textSecondary } from "./Colors";

import ImportFilesDialog from "./ImportFilesDialog";
import { selectProjectId } from "features/api/apiSlice.ts";
import {
  useUploadBoldDataMutation,
  useUploadGenbankDataMutation,
  useUploadSangerFilesMutation,
} from "features/api/blueSlice.ts";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";
import SampleOverlay from "../sanger/select/SelectSample";
import SelectLabel from "./SelectLabel";

const ExpandContext = createContext(null);
const boldSystems = "BOLD\u00A0Systems";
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
/**
 * ImportFiles is a React component that provides a user interface for importing DNA sequence files into a project.
 *
 * Features:
 * - Allows users to upload sequence files from their device in various formats (.fasta, .fa, .txt, .abi, .ab1).
 * - Supports importing sequences from DNALC Trace Files, Sequence Collection, GenBank, and BOLD Systems.
 * - Provides a "Paste Sequence" option for direct sequence input.
 * - Displays feedback and handles errors during file upload.
 * - Uses Material-UI and Bootstrap components for styling and layout.
 * - Integrates with Redux for dispatching notifications.
 *
 * @component
 * @returns {JSX.Element} The rendered ImportFiles component.
 */
const ImportFiles = () => {
  const pid = selectProjectId() || "";

  const [expand, setExpand] = React.useState(false);
  const expandClick = () => {
    setExpand(!expand);
  };
  const [clickDisplay, setClickDisplay] = useState("");
  const theme = createTheme({
    palette: {
      primary: {
        main: blue,
      },
    },
    typography: {
      fontFamily: "poppins",
      textTranform: "none",
      button: {
        textTransform: "none",
        fontFamily: "poppins",
      },
    },
    components: {
      MuiButton: {
        defaultProps: {
          disableFocusRipple: true,
          variant: "outlined",
        },
        styleOverrides: {
          root: {
            boxShadow: "none",
            textWrap: "nowrap",
          },
          text: {
            "&.Mui-focusVisible": {
              backgroundColor: `${blue} !important`,
              color: `${offWhite}`,
            },
          },
          contained: {
            "&:disabled": {
              color: "darkgrey",
            },
            "&.Mui-focusVisible, &:hover": {
              backgroundColor: `${darkBlue} !important`,
              color: `${offWhite}`,
            },
          },
          outlined: {
            color: blue,
            borderColor: blue,
            "&:disabled": {
              borderColor: "grey",
              color: "grey",
            },
            "&.Mui-focusVisible, &:hover": {
              backgroundColor: `${blue} !important`,
              color: `${offWhite}`,
            },
          },
          disabled: {},
        },
      },
    },
  });

  function CustomToggle({ children, eventKey, callback }) {
    const { activeEventKey } = useContext(AccordionContext);
    const decoratedOnClick = useAccordionButton(
      eventKey,
      () => callback && callback(eventKey)
    );
    const isCurrentEventKey = activeEventKey === eventKey;

    return (
      <Button
        style={{ marginTop: 10 }}
        className=" align-content-center my-1"
        role={undefined}
        variant="text"
        endIcon={expand ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
        onClick={expandClick}
      >
        {expand ? "Fewer Options" : "More Options"}
      </Button>
    );
  }

  function PasteToggle({}) {
    return (
      <Button
        startIcon={<ContentPaste />}
        onClick={() => setClickDisplay("paste")}
        sx={{
          backgroundColor: clickDisplay === "paste" ? "blue.dark" : "blue.main",
        }}
      >
        Paste Sequence
      </Button>
    );
  }
  function GenBankToggle() {
    return (
      <Button
        className="align-content-center text-base "
        startIcon={<TravelExplore />}
        onClick={() => setClickDisplay("genbank")}
        sx={{
          backgroundColor:
            clickDisplay === "genbank" ? "blue.dark" : "blue.main",
        }}
      >
        GenBank
      </Button>
    );
  }
  function BOLDToggle({}) {
    const [currentExpand, setCurrentExpand] = useState(ExpandContext);

    return (
      <Button
        sx={{
          textWrap: "nowrap",
          backgroundColor:
            clickDisplay === "boldsystems" ? "blue.dark" : "blue.main",
        }}
        className="align-content-center text-base "
        startIcon={<TravelExplore />}
        onClick={() => setClickDisplay("boldsystems")}
      >
        BOLD Systems
      </Button>
    );
  }
  function GenBankDisplay() {
    const dispatch = useAppDispatch();
    const [accessionNumber, setAccessionNumber] = useState("");
    const [uploadGenbankData, { ...genbankOther }] =
      useUploadGenbankDataMutation();
    // Handle the text field value change
    const handleInputChange = (event) => {
      setAccessionNumber(event.target.value);
    };

    // Handle the button click
    const handleSubmit = async () => {
      const resp = await uploadGenbankData({ pid: pid, accessions: accessionNumber });
      if (resp.error) {
          if (resp.error?.data?.warnings?.length > 0) {
            dispatch(
              showSnackbar(resp.error.data.warnings, "error")
            );
          } else {
            dispatch(
              showSnackbar(resp.error?.data?.error || "Failed to import from GenBank", "error")
            );
          }
      }
    };
    return (
      <Stack direction={"column"} pt={3} gap={1}>
        <Typography variant="body2" color="primary.main">
          Enter one or more GenBank accession numbers (separated by commas)
        </Typography>
        <Stack direction="row" gap={1}>
          <TextField
            size="small"
            variant="standard"
            id="genbank-textarea"
            label="Accession Number(s):"
            fullWidth
            sx={{ maxWidth: "400px" }}
            slots={{ inputLabel: SelectLabel }}
            slotProps={{ inputLabel: { shrink: true } }}
            onChange={handleInputChange}
          ></TextField>
          <Box sx={{ alignContent: "end" }}>
            <Button
              className="align-content-center"
              component="label"
              role={undefined}
              variant="contained"
              onClick={handleSubmit}
            >
              Submit
            </Button>
          </Box>
        </Stack>
      </Stack>
    );
  }
  function BoldDisplay() {
    const [processId, setProcessId] = useState("");
    const [uploadBoldData, { ...boldOther }] = useUploadBoldDataMutation();
    // Handle the text field value change
    const handleInputChange = (event) => {
      setProcessId(event.target.value);
    };

    // Handle the button click
    const handleSubmit = () => {
      uploadBoldData({ pid: pid, processids: processId });
    };

    return (
      <Stack direction={"row"} pt={3} gap={1}>
        <TextField
          size="small"
          id="bold-textarea"
          label="Enter Process ID:"
          fullWidth
          sx={{ maxWidth: "400px" }}
          value={processId}
          variant="standard"
          slots={{ inputLabel: SelectLabel }}
          slotProps={{ inputLabel: { shrink: true } }}
          onChange={handleInputChange}
        ></TextField>
        <Box sx={{ alignContent: "end" }}>
          <Button
            loading={boldOther.status === "pending"}
            className="align-content-center "
            component="label"
            role={undefined}
            onClick={handleSubmit}
          >
            Submit
          </Button>
        </Box>
      </Stack>
    );
  }

  function ExpandDisplay() {
    const { currentExpand } = useState(ExpandContext);

    if (currentExpand === "paste") {
      return <PasteFiles></PasteFiles>;
    } else if (currentExpand === "genbank") {
      return <GenBankDisplay></GenBankDisplay>;
    } else if (currentExpand === "boldsystems") {
      return <BoldDisplay />;
    }
  }
  const dispatch = useAppDispatch();

  const [uploadSangerFiles, { ...sangerOther }] =
    useUploadSangerFilesMutation();
  const [currentExpand, setCurrentExpand] = useState(null);
  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",

    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,
    p: 4,
  };

  const [show, setShow] = React.useState(false);
  const container = React.useRef(null);
  const handleClick = () => {
    setShow(!show);
  };

  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  const [open2, setOpen2] = React.useState(false);

  const handleClickOpen2 = () => {
    setOpen2(true);
  };
  const handleClose2 = (event, reason) => {
    setOpen2(false);
  };
  const [current, setCurrent] = React.useState(false);
  const [rowParams, setRowParams] = React.useState(null);
  const handleCurrent = (props) => {
    setCurrent(true);
  };

  const fileReader = new FileReader();
  const [uploadLoading, setUploadLoading] = useState(false);
  // Helper function to encode ArrayBuffer to Base64
  const arrayBufferToBase64 = (buffer) => {
    let binary = "";
    const bytes = new Uint8Array(buffer);
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  };

  const handleFileChange = async (event) => {
    setUploadLoading(true);
    const acceptedFiles = event.target.files;
    //console.log(acceptedFiles);
    const fileContents = {};
    for (const file of acceptedFiles) {
      const content = await file.arrayBuffer();
      const base64Content = await arrayBufferToBase64(content);
      fileContents[file.webkitRelativePath || file.path || file.name] = {
        content: base64Content,
      };
    }
    let resp;
    try {
      resp = await uploadSangerFiles({ files: fileContents, pid: pid });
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
              resp.error?.data?.error || "Failed to upload files",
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
            showSnackbar(`Your files have been successfully uploaded.`, "success")
          );
        }
      }
      setUploadLoading(false);
    } catch (err) {
      dispatch(showSnackbar(`${err}`, "error"));
      setUploadLoading(false);
    }
  };
  const dialogTheme = useTheme();
  const fullScreen = useMediaQuery(dialogTheme.breakpoints.down("md"));
  const hideTitleRef = React.useRef(false);
  const stackTitleRef = React.useRef(false);
  const [, forceUpdate] = React.useState(0);

  // Debounced function to update the render
  const triggerRender = React.useCallback(() => {
    forceUpdate((n) => n + 1);
  }, []);
  return (
    // <ThemeProvider theme={theme}>
    <Fragment>
      <Card
        className=" justify-content-start align-content-end text-start flex-fill"
        style={{ boxShadow: "none" }}
      >
        <Card.Header className=" pb-3">
          <GlobalStyles
            styles={{
              p: { fontFamily: "poppins", textTransform: "none" },
              button: { fontFamily: "poppins", textTransform: "none" },
            }}
          />
          <div className="h5">Import Sequences</div>
          <Typography style={{ fontSize: ".95em", color: textSecondary }}>
            Add DNA sequences to your project from several source options
          </Typography>
        </Card.Header>
        <Accordion>
          <Card.Body className="mt-0 pt-0 px-3">
            <Flex className="flex-wrap mt-0">
              <ButtonGroup className="flex-wrap" style={{ gap: 8 }}>
                <SampleOverlay></SampleOverlay>
                <Button
                  role={undefined}
                  startIcon={<ManageSearch />}
                  onClick={handleClickOpen}
                >
                  DNALC Trace Files
                </Button>
                <Button
                  loading={uploadLoading || sangerOther.status === "pending"}
                  component="label"
                  role={undefined}
                  tabIndex={-1}
                  startIcon={<CloudUploadIcon />}
                >
                  Upload From Device
                  <VisuallyHiddenInput
                    type="file"
                    accept=".fasta,.fa,.txt,.abi,.ab1"
                    onChange={handleFileChange}
                    multiple
                  />
                </Button>
                <Button
                  loading={sangerOther.status === "pending"}
                  startIcon={<Bookmark />}
                  onClick={handleClickOpen2}
                >
                  Sequence Collection
                </Button>
                {expand && (
                  <>
                    <PasteToggle></PasteToggle>
                    <GenBankToggle />
                    <BOLDToggle />
                  </>
                )}
              </ButtonGroup>
            </Flex>
            {expand && (
              <Box>
                <Collapse in={!!clickDisplay}>
                  {clickDisplay === "paste" ? (
                    <PasteFiles></PasteFiles>
                  ) : clickDisplay === "genbank" ? (
                    <GenBankDisplay></GenBankDisplay>
                  ) : clickDisplay === "boldsystems" ? (
                    <BoldDisplay></BoldDisplay>
                  ) : (
                    <></>
                  )}
                </Collapse>
              </Box>
            )}

            <CustomToggle eventKey="1"></CustomToggle>
          </Card.Body>
        </Accordion>

        <Dialog
          sx={{
            "& .MuiDialogContent-root": {
              overflowY: "auto",
            }
          }}
          closeAfterTransition={false}
          onClose={handleClose}
          maxWidth="md"
          fullWidth
          fullScreen={fullScreen}
          aria-labelledby="dialog-title"
          open={open}
          scroll="paper"
        >
	  {!hideTitleRef.current && <DialogTitle sx={{ fontFamily: "poppins", py: stackTitleRef.current ? 0 : 'auto' }}>
            <Stack direction={stackTitleRef.current ? "row" : "column"} spacing={stackTitleRef.current ? 1 : 0.5}>
              <Typography sx={{ fontWeight: stackTitleRef.current ? 600 : 500 }} variant={stackTitleRef.current ? "subtitle1" : "h6"} id="dialog-title">
                DNALC Trace Files
              </Typography>
              <Typography style={{ fontSize: ".8em" }}>
                {!rowParams && (
                  'Click on an order to view trace files'
		)}
                {rowParams && (
                  'Select sequences to add to project'
		)}
              </Typography>
            </Stack>
          </DialogTitle>}
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{
              position: "absolute",
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseOutlined></CloseOutlined>
          </IconButton>
          <DNALCGrid stackTitleRef={stackTitleRef} hideTitleRef={hideTitleRef} handleClose={handleClose} triggerRender={triggerRender} rowParams={rowParams} setRowParams={setRowParams} />
        </Dialog>
        <ImportFilesDialog
          open={open2}
          onClose={handleClose2}
          fullScreen={fullScreen}
        ></ImportFilesDialog>
      </Card>
    </Fragment>
    // </ThemeProvider>
  );
};

export default ImportFiles;
