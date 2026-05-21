import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  DataGridPro,
  gridClasses,
  GridActionsCellItem,
  useGridApiRef,
  GridOverlay,
} from "@mui/x-data-grid-pro";
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogContent,
  FormControl,
  FormControlLabel,
  FormLabel,
  IconButton,
  Paper,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography,
  styled,
  Tooltip,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { NanoEditToolbar } from "./NanoEditToolbar";
import {
  Close,
  CloudUpload,
  Loop,
  DoNotDisturb,
  NotStartedOutlined,
  OpenInNew,
  Settings,
} from "@mui/icons-material";
import { NanoDetailsDialog } from "./NanoDetailsDialog";
import { MedakaOptionsDialog } from "./NanoEditToolbar";
import {
  useRunFastpMutation,
  useRunPorechopMutation,
} from "features/api/blueSlice.ts";
import {
  selectNanoporeSeqs,
  selectProjectId,
  selectIsProjectOwner,
  useGetProjectQuery,
} from "features/api/apiSlice.ts";
import { useAppDispatch } from "app/hooks.ts";
import { DrawerHeader } from "components/pages/user-dashboard/GridUserProjects/ProjectDrawer";
import { showSnackbar } from "features/api/snackbarActions";

const StyledGrid = styled(DataGridPro)(({ theme }) => ({
  [`& .${gridClasses.row}.even`]: {
    backgroundColor: "rgba(0,0,0,0.04)",
    "&:hover": {
      backgroundColor: "rgba(0,0,0,0.04)",
    },
  },
  [`& .${gridClasses.row}`]: {
    "&:hover": {
      backgroundColor: "rgba(0,0,0,0.00)",
    },
  },
}));
function getRows(seqs) {
  const rows = seqs.map((item) => ({
    id: item.nanopore_sequence_id,
    name: item.name,
    sample: item.sample,
    fastpRun: item.fastp_run,
    fastpResult: item.fastp_result,
    medakaRun: item.medaka_run,
    medakaResult: item.medaka_result,
    porechopRun: item.porechop_run,
    porechopResult: item.porechop_result,
    fastpStatus: item.fastp_result
      ? "done"
      : item.fastp_run
      ? "running"
      : "not run",
    porechopStatus: item.porechop_result
      ? "done"
      : item.porechop_run
      ? "running"
      : "not run",
    medakaStatus: item.medaka_result
      ? "done"
      : item.medaka_run
      ? "running"
      : "not run",
  }));
  return rows;
}
const useGridRows = () => {
  const seqs = selectNanoporeSeqs();

  const [rows, setRows] = useState(getRows(seqs));
  useEffect(() => {
    setRows(getRows(seqs));
  }, [seqs]);
  return rows;
};

/**
 * NanoEditDataGrid is a React component that displays and manages a data grid for nanopore sequencing data.
 * It provides actions for running and viewing results of Fastp, Porechop, and Medaka processing steps on each sequence.
 * The grid adapts to screen size, supports polling for job status updates, and displays overlays for detailed results.
 *
 * Features:
 * - Responsive layout for different screen sizes.
 * - Action columns for running and viewing Fastp, Porechop, and Medaka jobs.
 * - Polling intervals dynamically adjust based on job status.
 * - Overlay dialogs for viewing detailed results.
 * - Custom no-rows overlay and toolbar.
 *
 * @component
 * @returns {JSX.Element} The NanoEditDataGrid component.
 */
export function NanoEditDataGrid() {
  const theme = useTheme();
  const isBelowMd = useMediaQuery(theme.breakpoints.down("md"));
  const isListView = isBelowMd;
  const apiRef = useGridApiRef();
  const dispatch = useAppDispatch();
  const [open, setOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [medakaOpen, setMedakaOpen] = useState(false);
  const [adapterMode, setAdapterMode] = useState('auto'); 
  const [adapterSequence, setAdapterSequence] = useState('');
  const [adapterFile, setAdapterFile] = useState(null);
  const [adapterError, setAdapterError] = useState('');
  const [adapterFileContent, setAdapterFileContent] = useState('');
  const adapterRegex = /^[ACTG]{15,40}$/;
  const isSubmitDisabled = 
    (adapterMode === 'sequence' && !adapterRegex.test(adapterSequence)) || 
    (adapterMode === 'fasta' && !adapterFileContent);

  const handleSequenceChange = (e) => {
    setAdapterSequence(e.target.value.toUpperCase());
  };
  const [values, setValues] = useState({
    reads_to_process: 0,            // 0 = no limit (fastp default)
    qualified_quality_phred: 15,
    average_qual: 0, // 0 = no limit (fastp default)
    length_required: 15,
    length_limit: 0,                // 0 = no limit
    report_title: "fastp report",
  });

  const handleChange = (field) => (event) => {
    const value =
      event.target.type === "number"
        ? Number(event.target.value)
        : event.target.value;

    setValues((prev) => ({
      ...prev,
      [field]: value,
    }));
  };
  const handleClose = () => setOpen(false);
  const pid = dispatch(selectProjectId);
  const isProjectOwner = selectIsProjectOwner();
  const pidRef = useRef(pid);
  const [runFastp] = useRunFastpMutation();
  const [runPorechop] = useRunPorechopMutation();

  const [pollingInterval, setPollingInterval] = useState(0);
  const { data, refetch } = useGetProjectQuery(undefined, {
    pollingInterval: pollingInterval,
    skipPollingIfUnfocused: true,
  });

  const rows = useGridRows();
  const initRowsRef = useRef(rows);

  useEffect(() => {
    pidRef.current = pid;
  }, [pid]);

  useEffect(() => {
    if (rows !== initRowsRef.current) {
      apiRef.current.updateRows(rows);
      initRowsRef.current = rows;
    }
  }, [apiRef, rows, initRowsRef]);

  useEffect(() => {
    const allLoadedFastp = rows.every(
      (row) => row.fastpStatus === "done" || row.fastpStatus === "not run"
    );
    const allLoadedPorechop = rows.every(
      (row) => row.porechopStatus === "done" || row.porechopStatus === "not run"
    );
    const allLoadedMedaka = rows.every(
      (row) => row.medakaStatus === "done" || row.medakaStatus === "not run"
    );
    if (allLoadedFastp && allLoadedPorechop && allLoadedMedaka) {
      setPollingInterval(0);
    } else if (!allLoadedFastp) {
      setPollingInterval(2000);
    } else if (!allLoadedPorechop) {
      setPollingInterval(10000);
    } else if (!allLoadedMedaka) {
      setPollingInterval(10000);
    }
  }, [data, rows]);

  const [overlayState, setOverlayState] = useState({
    overlay: null,
    viewer: null,
    params: null,
  });

  const handleCloseOverlay = (event, reason) => {
    if (reason !== "backdropClick") {
      setOverlayState({ overlay: null, viewer: null, params: null });
    }
  };

  const readFileAsText = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = (e) => reject(e);
      reader.readAsText(file);
    });
  };

  const handleProcessFile = async (file) => {
    setAdapterFile(file);

    try {
      const content = await readFileAsText(file);
      setAdapterFileContent(content);
    } catch (err) {
      setAdapterError("Failed to read the file content.");
    }
  };

  const handleAdapterFileChange = async (e) => {
    setAdapterFileContent("");
    const MAX_FILE_SIZE = 1 * 1024 * 1024;
    const file = e.target.files[0];
    setAdapterError('');

    if (file) {
      // 1. Check size before setting state
      if (file.size > MAX_FILE_SIZE) {
        setAdapterError("File is too large. Please upload a FASTA under 1MB.");
        setAdapterFile(null);
        return;
      }
      await handleProcessFile(file);
    }
  };

  const handleFastpAdvanced = async () => {
    const nanopore_sequence_id = selectedRow.id;
    const reads_to_process = values.reads_to_process;
    const qualified_quality_phred = values.qualified_quality_phred;
    const average_qual = values.average_qual;
    const length_required = values.length_required;
    const length_limit = values.length_limit;
    const report_title = values.report_title;
    const pid = pidRef.current;
    let adapter = "";
    if (adapterMode === "sequence") {
      adapter = adapterSequence;
    }
    if (adapterMode === "fasta") {
      adapter = adapterFileContent;
    }

    const params = {
      pid, nanopore_sequence_id, average_qual, adapter,
      reads_to_process, qualified_quality_phred,
      length_required, length_limit, report_title,
    };

    try {
      await runFastp(params).unwrap();

      refetch();
      setOpen(false);

      setPollingInterval(2000);
    } catch (err) {
      dispatch(
        showSnackbar(err?.data?.error || "An error has occurred. Please try again.", "error")
      );
    }
  };
  const columns = useMemo(() => {
    const handleFastp = (row) => async () => {
      const projectId = pidRef.current;

      try {
        await runFastp({
          pid: projectId,
          nanopore_sequence_id: row.id,
        }).unwrap();

        refetch();

        setPollingInterval(2000);
      } catch (err) {
        console.error(err);
      }
    };
    const handlePorechop = (id) => async () => {
      const projectId = pidRef.current;
      try {
        await runPorechop({ pid: projectId, nanopore_sequence_id: id });
        refetch();
        setPollingInterval(10000);
      } catch (err) {
        console.error(err);
      }
    };
    const handleMedakaSuccess = () => {
      refetch();
      setPollingInterval(10000);
    };
    const handleOpen = (row) => async () => {
      setSelectedRow(row);
      setValues((prev) => ({
        ...prev,
        report_title: row.name,
      }));
      setOpen(true);
    };
    return [
      {
        field: "name",
        headerName: "Sequence",
        display: "flex",
        flex: 1,
      },
      // {
      //     field:'fastpRun',
      //     headerName:'FP',
      //     type:'boolean',
      //      width:40
      // },
      // {
      //     field:'porechopRun',
      //     headerName:'PC',
      //     type:'boolean',
      //     width:40
      // },
      // {
      //     field:'medakaRun',
      //     headerName:'MK',
      //     type:'boolean',
      //     width:40
      // },
      {
        field: "fastpStatus",
        headerName: "FP",
        type: "actions",
        width: 65,
        getActions: (params) => {
          if (params.row.fastpStatus === "not run" && isProjectOwner) {
            return [
              <GridActionsCellItem
                label="Run Fastp"
                color="info"
                loading={params.row.fastpStatus === "running"}
                icon={
                  <Tooltip
                    title="Run Fastp"
                    slotProps={{
                      popper: {
                        modifiers: [
                          {
                            name: "offset",
                            options: {
                              offset: [0, -14],
                            },
                          },
                        ],
                      },
                    }}
                  >
                    <NotStartedOutlined />
                  </Tooltip>
                }
                onClick={handleFastp(params.row)}
              />,
              <GridActionsCellItem
                label="Run Fastp with Advanced Options"
                color="info"
                loading={params.row.fastpStatus === "running"}
                icon={
                  <Tooltip
                    title="Run Fastp with Advanced Options"
                    slotProps={{
                      popper: {
                        modifiers: [
                          {
                            name: "offset",
                            options: {
                              offset: [0, -14],
                            },
                          },
                        ],
                      },
                    }}
                  >
                    <Settings />
                  </Tooltip>
                }
                onClick={handleOpen(params.row)}
              />,
            ];
          } else if (params.row.fastpStatus === "not run") {
            return [
              <GridActionsCellItem
                color="primary"
                label="Disabled"
                icon={
                  <Tooltip title="Disabled">
                    <DoNotDisturb />
                  </Tooltip>
                }
              />,
            ];
          } else if (params.row.fastpStatus === "running") {
            return [
              <GridActionsCellItem
                color="primary"
                label="Running"
                icon={
                  <Tooltip title="Running">
                    <Loop />
                  </Tooltip>
                }
              />,
            ];
          } else {
            return [
              <GridActionsCellItem
                label="View"
                color="success"
                icon={
                  <Tooltip title="View Fastp">
                    <OpenInNew />
                  </Tooltip>
                }
                onClick={() => {
                  setOverlayState({
                    overlay: "details",
                    viewer: "fastp",
                    params: params,
                  });
                  // console.log(params.row.fastpResult)
                }}
              />,
            ];
          }
        },
      },
      {
        field: "porechopStatus",
        headerName: "PC",
        type: "actions",
        width: 40,
        getActions: (params) => {
          if (params.row.porechopStatus === "not run" && isProjectOwner) {
            return [
              <GridActionsCellItem
                label="Run Porechop"
                color="info"
                icon={
                  <Tooltip title="Run Porechop">
                    <NotStartedOutlined />
                  </Tooltip>
                }
                onClick={handlePorechop(params.id)}
                disabled={!params.row.fastpResult}
              />,
            ];
          } else if (params.row.porechopStatus === "not run") {
            return [
              <GridActionsCellItem
                color="primary"
                label="disabled"
                icon={
                  <Tooltip title="Disabled">
                    <DoNotDisturb />
                  </Tooltip>
                }
              />,
            ];
          } else if (params.row.porechopStatus === "running") {
            return [
              <GridActionsCellItem
                color="primary"
                label="Running"
                icon={
                  <Tooltip title="Running">
                    <Loop />
                  </Tooltip>
                }
              />,
            ];
          } else {
            return [
              <GridActionsCellItem
                label="View Porechop"
                color="success"
                icon={
                  <Tooltip title="View Porechop">
                    <OpenInNew />
                  </Tooltip>
                }
                onClick={() => {
                  setOverlayState({
                    overlay: "details",
                    viewer: "porechop",
                    params: params,
                  });
                }}
              />,
            ];
          }
        },
      },
      {
        field: "medakaStatus",
        headerName: "MK",
        type: "actions",
        width: 40,
        getActions: (params) => {
          if (params.row.medakaStatus === "not run" && isProjectOwner) {
            return [
              <GridActionsCellItem
                label="Run Medaka"
                color="info"
                icon={
                  <Tooltip title="Run Medaka">
                    <NotStartedOutlined />
                  </Tooltip>
                }
                onClick={() => {setSelectedId(params.id); setMedakaOpen(true);}}
                disabled={!params.row.porechopResult}
              />,
            ];
          } else if (params.row.medakaStatus === "not run") {
            return [
              <GridActionsCellItem
                color="primary"
                label="Disabled"
                icon={
                  <Tooltip title="Disabled">
                    <DoNotDisturb />
                  </Tooltip>
                }
              />,
            ];
          } else if (params.row.medakaStatus === "running") {
            return [
              <GridActionsCellItem
                color="primary"
                label="Running"
                icon={
                  <Tooltip title="Running">
                    <Loop />
                  </Tooltip>
                }
              />,
            ];
          } else {
            return [
              <Tooltip title="View Medaka">
                <GridActionsCellItem
                  label="View Medaka"
                  color="success"
                  icon={<OpenInNew />}
                  onClick={() => {
                    setOverlayState({
                      overlay: "details",
                      viewer: "medaka",
                      params: params,
                    });
                  }}
                />
              </Tooltip>,
            ];
          }
        },
      },
    ];
  },
  [pidRef, runFastp, runPorechop, setMedakaOpen, setSelectedId, refetch, setPollingInterval, isProjectOwner, setSelectedRow, setValues, setOpen]);

  function CustomOverlay() {
    return (
      <GridOverlay autoFocus>
        <Box>No Samples to Edit</Box>
      </GridOverlay>
    );
  }
  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        backgroundColor: "white",
        borderRadius: 2,
        paddingY: 2,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          maxHeight: "473px",
          minHeight:
            (rows?.length % 6 !== 0) & (rows?.length !== 0) ? "473px" : "0",
        }}
      >
        <StyledGrid
          apiRef={apiRef}
          rows={initRowsRef.current}
          columns={columns}
          showToolbar
          //  unstable_listView
          //  unstable_listColumn={listColDef}
          disableColumnMenu
          disableColumnSorting
          disableRowSelectionOnClick
          // isRowSelectable={(params)=>!params.row.medakaResult}
          //   rowHeight={44}
          //   checkboxSelection
          //   onRowSelectionModelChange={(newRowSelectionModel)=>{
          //     setRowSelectionModel(newRowSelectionModel)
          //   }}
          //   rowSelectionModel={rowSelectionModel}
          initialState={{
            pagination: {
              paginationModel: { pageSize: 6, page: 0 },
            },
          }}
          pagination
          pageSizeOptions={[6]}
          slots={{
            toolbar: NanoEditToolbar,
            noRowsOverlay: CustomOverlay,
          }}
          slotProps={{
            toolbar: {},
          }}
          getRowClassName={(params) =>
            params.indexRelativeToCurrentPage % 2 === 0 ? "even" : "odd"
          }
          sx={{
            fontFamily: "poppins",
            border: 0,
            borderRadius: 0,
            [`& .${gridClasses.cell}`]: {
              display: "flex",
              alignItems: "center",
            },
            [`&.${gridClasses["root--densityCompact"]} .${gridClasses.cell}`]: {
              py: 1,
            },
            [`&.${gridClasses["root--densityStandard"]} .${gridClasses.cell}`]:
              {
                py: 1.5,
              },
            [`&.${gridClasses["root--densityComfortable"]} .${gridClasses.cell}`]:
              {
                py: 2,
              },
          }}
        />
        <NanoDetailsDialog
          open={overlayState.overlay === "details"}
          params={overlayState.params}
          selectedId={overlayState.params?.id}
          viewer={overlayState.viewer}
          listView={isListView}
          onClose={handleCloseOverlay}
        ></NanoDetailsDialog>
      </div>
      <Dialog
        open={open}
        closeAfterTransition={false}
        onClose={handleClose}
        maxWidth="sm"
        fullWidth
        aria-labelledby="dialog-title"
        slotProps={{
          paper: {
            sx: {
              fontFamily: "poppins",
              minHeight: "300px",
              overflow: "hidden",
            },
          },
        }}
      >
        <DrawerHeader>
          <Stack
            direction={"row"}
            sx={{ justifyContent: "space-between", width: "100%" }}
          >
            <Typography variant="h6" id="dialog-title">
              Fastp Advanced Options
            </Typography>
            <IconButton aria-label="close" onClick={handleClose}>
              <Close />
            </IconButton>
          </Stack>
        </DrawerHeader>
        <DialogContent>
          <Box
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              height: "850px",
            }}
          >
            <Stack spacing={3}>
              <TextField
                label="Reads to Process"
                type="number"
                value={values.reads_to_process}
                onChange={handleChange("reads_to_process")}
                helperText="How many reads/pairs to be processed. Default 0 means process all reads."
                slotProps={{ htmlInput: { min: 0, max: 100 }, inputLabel: { shrink: true } }}
                fullWidth
              />

              <TextField
                label="Qualified Quality Phred"
                type="number"
                value={values.qualified_quality_phred}
                onChange={handleChange("qualified_quality_phred")}
                helperText="The quality value that a base is qualified. Default 15 means phred quality >=Q15"
                slotProps={{ htmlInput: { min: 0, max: 40 }, inputLabel: { shrink: true } }}
                fullWidth
              />

              <TextField
                label="Minimum Average Quality (Phred)"
                type="number"
                value={values.average_qual}
                onChange={handleChange("average_qual")}
                helperText="Reads with average quality scores across their bases lower than this are discarded."
                slotProps={{ htmlInput: { min: 0, max: 40 }, inputLabel: { shrink: true } }}
                fullWidth
              />

              <TextField
                label="Minimum Read Length Required"
                type="number"
                value={values.length_required}
                onChange={handleChange("length_required")}
                helperText="Reads shorter than this are discarded, default is 15."
                slotProps={{ htmlInput: { min: 1, max: 500 }, inputLabel: { shrink: true } }}
                fullWidth
              />

              <TextField
                label="Maximum Read Length Limit"
                type="number"
                value={values.length_limit}
                onChange={handleChange("length_limit")}
                helperText="Reads longer than this are discarded, default 0 means no limitation."
                slotProps={{ htmlInput: { min: 0, max: 5000 }, inputLabel: { shrink: true } }}
                fullWidth
              />

              <FormControl component="fieldset" sx={{ mb: 3 }}>
                <FormLabel component="legend">Adapter Trimming</FormLabel>
                <RadioGroup row value={adapterMode} onChange={(e) => setAdapterMode(e.target.value)}>
                  <FormControlLabel value="auto" control={<Radio />} label="Auto" />
                  <FormControlLabel value="sequence" control={<Radio />} label="Manual" />
                  <FormControlLabel value="fasta" control={<Radio />} label="FASTA" />
                    
                </RadioGroup>
              </FormControl>
              {adapterMode === 'sequence' && (
                <TextField
                  fullWidth
                  label="Adapter Sequence"
                  value={adapterSequence}
                  onChange={handleSequenceChange}
                  error={adapterSequence.length > 0 && !adapterRegex.test(adapterSequence)}
                  helperText="Enter 15-40 A/C/T/G characters"
                  inputProps={{ maxLength: 40 }}
                />
              )}
              {adapterMode === 'fasta' && (
                <Button
                  variant="outlined"
                  component="label"
                  fullWidth
                  startIcon={<CloudUpload />}
                  sx={{ py: 2, borderStyle: 'dashed' }}
                >
                  {adapterFile ? adapterFile.name : "Upload .FASTA File"}
                  <input type="file" hidden accept=".fasta,.fa" onChange={handleAdapterFileChange} />
                </Button>
              )}
              {adapterError && <Alert severity="error" sx={{ mb: 2 }}>{adapterError}</Alert>}

              <TextField
                label="Report Title"
                value={values.report_title}
                onChange={handleChange("report_title")}
                helperText="Title shown in report, defaults to sequence name."
                fullWidth
              />
              <Box><Button disabled={isSubmitDisabled} onClick={handleFastpAdvanced}>Run Fastp</Button></Box>
            </Stack>
          </Box>
        </DialogContent>
      </Dialog>
      <MedakaOptionsDialog open={medakaOpen} handleClose={() => setMedakaOpen(false)} pidRef={pidRef} nanoporeId={selectedId} />
    </Box>
  );
}
