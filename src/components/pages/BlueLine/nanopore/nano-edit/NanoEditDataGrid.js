import {
  DataGridPro,
  gridClasses,
  GridActionsCellItem,
  gridRowSelectionIdsSelector,
  useGridApiRef,
  useGridSelector,
  GridOverlay,
} from "@mui/x-data-grid-pro";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { NanoEditListCell } from "./NanoEditListCell";
import {
  Box,
  Button,
  IconButton,
  styled,
  Tooltip,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { NanoEditToolbar } from "./NanoEditToolbar";
import {
  Loop,
  DoNotDisturb,
  NotStarted,
  NotStartedOutlined,
  OpenInNew,
  PlayCircleOutline,
  TaskAlt,
} from "@mui/icons-material";
import { blue, darkBlue } from "../../components/Colors";
import { NanoDetailsDialog } from "./NanoDetailsDialog";
import {
  useGetFastpDataQuery,
  useRunFastpMutation,
  useRunMedakaMutation,
  useRunPorechopMutation,
} from "features/api/blueSlice.ts";
import {
  api,
  selectNano,
  selectNanoporeSeqs,
  selectProjectId,
  selectIsProjectOwner,
  sequences,
  useGetProjectQuery,
} from "features/api/apiSlice.ts";
import { useAppDispatch, useAppSelector } from "app/hooks.ts";
import { listenerMiddleware } from "app/listenerMiddleware.ts";
import { store } from "app/store.ts";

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
  const [loading, setLoading] = useState(false);
  const pid = dispatch(selectProjectId);
  const isProjectOwner = selectIsProjectOwner();
  const pidRef = useRef(pid);
  const seqs = useAppSelector(selectNano) || [];
  const seqsRef = useRef(seqs);
  const [viewer, setViewer] = useState("");
  const [runFastp, { ...fastpOther }] = useRunFastpMutation();
  const [runPorechop, { ...porechopOther }] = useRunPorechopMutation();
  const [runMedaka, { ...medakaOther }] = useRunMedakaMutation();

  const [pollingInterval, setPollingInterval] = useState(0);
  const apitest = api.endpoints.getProject.useQueryState()?.data?.id;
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
    const allLoaded = rows.every(
      (row) =>
        (row.fastpStatus === "done" || row.fastpStatus === "not run") &&
        (row.porechopStatus === "done" || row.porechopStatus === "not run") &&
        (row.medakaStatus === "done" || row.medakaStatus === "not run")
    );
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

  const handleFastp = (row) => async () => {
    const projectId = pidRef.current;

    let resp;

    try {
      resp = await runFastp({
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
      let resp;
      resp = await runPorechop({ pid: projectId, nanopore_sequence_id: id });
      refetch();
      setPollingInterval(10000);
    } catch (err) {
      console.error(err);
    }
  };
  const handleMedaka = (id) => async () => {
    const projectId = pidRef.current;

    try {
      let resp;
      resp = await runMedaka({ pid: projectId, nanopore_sequence_id: id });
      refetch();

      setPollingInterval(10000);
    } catch (err) {
      console.error(err);
    }
  };
  const columns = useMemo(
    () => [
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
        width: 40,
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
                onClick={handleMedaka(params.id)}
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
    ],
    [apiRef]
  );

  const listColDef = useMemo(() => ({
    field: "listCell",
    renderCell: (params) => <NanoEditListCell {...params} />,
  }));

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
            (rows?.length % 6 != 0) & (rows?.length != 0) ? "473px" : "0",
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
    </Box>
  );
}
