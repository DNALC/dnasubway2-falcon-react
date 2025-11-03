import {
  ArrowBack,
  ArrowForward,
  AutoAwesome,
  Check,
  CheckCircleOutline,
  Checklist,
  CircleOutlined,
  Close,
  Delete,
  ExpandMore,
  HighlightOff,
  Info,
  MoreVert,
} from "@mui/icons-material";
import {
  Box,
  Button,
  ButtonBase,
  Checkbox,
  Chip,
  ClickAwayListener,
  darken,
  debounce,
  Dialog,
  DialogActions,
  DialogContent,
  IconButton,
  lighten,
  ListItem,
  Menu,
  MenuItem,
  Stack,
  styled,
  TextField,
  ToggleButton,
  toggleButtonClasses,
  ToggleButtonGroup,
  toggleButtonGroupClasses,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import {
  DataGridPro,
  GRID_DETAIL_PANEL_TOGGLE_COL_DEF,
  gridDetailPanelExpandedRowIdsSelector,
  gridDetailPanelExpandedRowsContentCacheSelector,
  gridRowCountSelector,
  gridRowsLookupSelector,
  GridToolbar,
  GridToolbarContainer,
  GridToolbarQuickFilter,
  gridRowSelectionCountSelector,
  gridRowSelectionIdsSelector,
  useGridApiContext,
  useGridApiRef,
  useGridSelector,
} from "@mui/x-data-grid-pro";
import { Icon } from "components/pages/Icons";
import {
  selectProjectId,
  selectIsProjectOwner,
  sequences,
} from "features/api/apiSlice.ts";
import { showSnackbar } from "features/api/snackbarActions";
import React, {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { darkBlue, offWhite } from "./Colors";
import { red } from "@mui/material/colors";
import {
  useAutoPairSequencesMutation,
  usePairSequenceMutation,
  useUndoPairMutation,
} from "features/api/blueSlice.ts";
import { useAppDispatch } from "app/hooks.ts";
import { CustomGridMenu } from "../CustomGridMenu";
import { DrawerHeader } from "components/pages/user-dashboard/GridUserProjects/ProjectDrawer";

// possible icons:
// ImportExport, Compress, Expand, SwapHoriz, SyncAlt

const getReverseComplement = (seq) => {
  // Define the complement map for each nucleotide
  const complementMap = { A: "T", T: "A", C: "G", G: "C" };
  // Get the reverse complement by reversing the string and mapping each character to its complement
  return seq
    ?.split("")
    ?.reverse()
    ?.map((nucleotide) => complementMap[nucleotide] || nucleotide)
    .join("");
};
const getBackgroundColor = (color, theme, coefficient) => ({
  backgroundColor: darken(color, coefficient),
  ...theme.applyStyles("light", {
    backgroundColor: lighten(color, coefficient),
  }),
});

const StyledGrid = styled(DataGridPro)(({ theme }) => ({
  " --DataGrid-rowBorderColor": "#00000040",

  border: "none",
  "& .MuiDataGrid-row": {
    // borderBottom:`1px solid black`,
  },
  "& .MuiTablePagination-displayedRows": {
    margin: 0,
  },
  "& .MuiDataGrid-row .MuiDataGrid-cellCheckbox .Mui-disabled ": {
    // display:'none',
  },
  "& .super-app-theme--consensus": {
    "& .MuiTypography--root": {
      fontWeight: 600,
    },
    "& .MuiDataGrid-cell": {
      "& :not(:focusVisible)": {
        borderColor: darkBlue,
      },
      fontWeight: 500,
    },
    borderColor: darkBlue,
    ...getBackgroundColor(theme.palette.info.main, theme, 0.8),
    "&:hover, &:focus-within, &.Mui-focusVisible": {
      ...getBackgroundColor(theme.palette.info.main, theme, 0.7),
    },
    "&.Mui-selected": {
      ...getBackgroundColor(theme.palette.info.main, theme, 0.5),
      "&:hover": {
        ...getBackgroundColor(theme.palette.info.main, theme, 0.4),
      },
    },
  },
}));

function getRows(seqs) {
  const rows = seqs
    ?.filter(
      (item) =>
        item.consensus_id === null &&
        (item.read_type === "F" ||
          item.read_type === "R" ||
          item.read_type === "C")
    )
    ?.map((item) => ({
      id: item.file_id,
      name: item.display_name,
      pairedId: item.paired_id,
      consensusId: item.consensus_id,
      forwardAlign: item.forward_align,
      consensusName: item.consensus_name,
      forwardName: item.forward_display_name,
      forwardId: item.forward_file_id,
      reverseAlign: item.reverse_align,
      reverseName: item.reverse_display_name,
      reverseId: item.reverse_file_id,
      readType: item.read_type,
      isLowQuality: item.low_quality,
      sequenceRead: item.sequence,
      isReference: item.is_reference,
      source: item.source,
      sourceOrigin: item.source_origin,
      isPublic: item.is_public,
      inRepo: item.in_sequence_repository,
    }));
  return rows;
}
//read type= C returns consensus rows
//consId not null returns already paired
const useGridRows = () => {
  const seqs = sequences() || [];

  const [rows, setRows] = useState(getRows(seqs));
  useEffect(() => {
    setRows(getRows(seqs));
  }, [seqs]);
  return rows;
};
function CustomCheckbox(props) {
  const apiRef = useGridApiContext();
  const selectedRows = useGridSelector(apiRef, gridRowSelectionIdsSelector);
  const selectedCount = useGridSelector(apiRef, gridRowSelectionCountSelector);

  const id = apiRef.current;
  // console.log(props, selectedRows);
  return props.disabled ? (
    <IconButton>
      <HighlightOff />
    </IconButton>
  ) : (
    <Checkbox {...props}></Checkbox>
  );
}
const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
  gap: "10px",
  height: "30px",

  color: `${darkBlue}`,

  [`& .${toggleButtonClasses.root}`]: {
    width: "30px",
    color: `${darkBlue}`,
    fontWeight: "bold",
    " &:hover": {
      backgroundColor: `${darkBlue}`,
      color: offWhite,
    },
  },
  [`& .${toggleButtonGroupClasses.selected}`]: {
    backgroundColor: `${(theme.vars || theme).palette.primary.main} !important`,
    color: `${offWhite} !important`,
    "&.reverse": {
      backgroundColor: "#AD1010 !important",
      " &:hover, &:focus-visible": {
        backgroundColor: `${darkBlue}`,
        color: offWhite,
      },
    },
  },
  [`& .${toggleButtonGroupClasses.firstButton}, & .${toggleButtonGroupClasses.middleButton}`]:
    {
      borderRadius: 50,

      borderTopRightRadius: 50,
      borderBottomRightRadius: 50,
      border: `1px solid ${darkBlue}`,
    },
  [`& .${toggleButtonGroupClasses.lastButton}, & .${toggleButtonGroupClasses.middleButton}`]:
    {
      borderRadius: 50,
      borderBottomLeftRadius: 50,
      border: `1px solid ${darkBlue}`,
    },
  [`& .${toggleButtonGroupClasses.lastButton}.${toggleButtonClasses.disabled}, & .${toggleButtonGroupClasses.middleButton}.${toggleButtonClasses.disabled}`]:
    {
      borderLeft: `1px solid ${darkBlue}`,
    },
}));
const predefinedFilters = [
  {
    label: "All",
    filterModel: { items: [] },
  },
  {
    label: "Hide Pairs",
    filterModel: { items: [] },
  },
];
/**
 * PairDataGrid is a React component that displays a data grid for managing sequence pairs.
 *
 * Features:
 * - Displays a list of sequence files and consensus pairs.
 * - Allows users to select and pair two sequences (forward and reverse).
 * - Handles pairing and undoing of pairs via API mutations.
 * - Shows a confirmation dialog when two sequences are selected for pairing.
 * - Integrates with custom grid cells, toolbar, and checkboxes.
 * - Supports responsive design and pagination.
 * - Provides a viewer dialog for inspecting pairs.
 *
 * State Management:
 * - Manages selection, pairing state, dialog visibility, and viewer parameters.
 *
 * Dependencies:
 * - Relies on hooks for theme, project ID, media queries, and grid API.
 * - Uses custom hooks for fetching rows and performing mutations.
 *
 * @component
 * @returns {JSX.Element} The rendered PairDataGrid component.
 */
export function PairDataGrid() {
  const theme = useTheme();
  const pid = selectProjectId();
  const isBelowMd = useMediaQuery(theme.breakpoints.down("md"));
  const apiRef = useGridApiRef();
  const rows = useGridRows();
  const initRowsRef = useRef(rows);
  const [selected, setSelected] = useState({
    seq1: undefined,
    seq2: undefined,
  });
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(false);
  const [openViewer, setOpenViewer] = useState(false);
  const [toggleState, setToggleState] = useState(
    Object.fromEntries(rows.map((row) => [row.id, null]))
  );
  const [viewerParams, setViewerParams] = useState(null);
  const [pairLabel, setPairLabel] = useState("");
  // console.log(toggleState)
  const [pairSequence, { ...pairOther }] = usePairSequenceMutation();
  const [undoPair, { ...undoPairOther }] = useUndoPairMutation();
  const dispatch = useAppDispatch();

  const filtered = rows?.filter((item) => item.source === "consensus");
  useEffect(() => {
    if (rows !== initRowsRef.current) {
      apiRef.current.updateRows(rows);
    }
  }, [apiRef, rows]);

  const files = Object.entries(toggleState).filter(
    (value, index) => value[1] !== null
  );
  const object = files?.map((item) => ({
    id: item[0],
    state: item[1],
    name: rows?.find((row) => row?.id.toString() === item[0])?.name,
  }));

  const handleClose = () => {
    setToggleState(Object.fromEntries(rows.map((row) => [row.id, null])));
    setOpen(false);
    setPairLabel("");
  };

  useEffect(() => {
    const count = Object.values(toggleState).filter(
      (value, index) => value !== null
    ).length;
    count === 2 && setOpen(true);
  }, [toggleState]);

  const handlePair = async () => {
    const files = Object.entries(toggleState).filter(
      (value, index) => value[1] !== null
    );

    try {
      let resp;
      resp = await pairSequence({
        pid: pid,
        file1_id: files[0][0],
        file2_id: files[1][0],
        file1_read_type: files[0][1],
        file2_read_type: files[1][1],
        pairLabel: pairLabel || "",
      }).unwrap();

      apiRef &&
        apiRef.current.updateRows([{ id: files[0][0], _action: "delete" }]);
      apiRef.current.updateRows([{ id: files[1][0], _action: "delete" }]);
    } catch (err) {
      dispatch(showSnackbar(err?.data?.message || "Could not pair sequences", "error"));
    } finally {
      handleClose();
    }
  };
  const handleUndoPair = async (id) => {
    let resp;
    try {
      resp = await undoPair({ pid: pid, consensus_id: id }).unwrap();
      //  {apiRef &&
      //   apiRef.current.updateRows([{ id: id, _action: 'delete' }]);
      //  }
    } catch (err) {
      console.error(err);
    }
  };

  const columns = useMemo(() => [
    {
      field: "id",
      headerName: "Pairs & Sequences",
      flex: 1,
      renderCell: (params) => (
        <CustomCell
          count={count}
          setCount={setCount}
          open={open}
          setOpen={setOpen}
          setViewerParams={setViewerParams}
          toggleState={toggleState}
          setToggleState={setToggleState}
          handleUndoPair={handleUndoPair}
          {...params}
        />
      ),
    },
    {
      field: "name",
      headerName: "",
    },
    {
      field: "forwardName",
      headerName: "",
      sortable: true,
      sortComparator: (a, b) => (a == null ? 1 : b == null ? -1 : a.localeCompare(b)),
    },
    {
      field: "readType",
      headerName: "",
    },
  ]);
  return (
    <Fragment>
      <Box height={"570px"}>
        <StyledGrid
          apiRef={apiRef}
          columns={columns}
          rows={rows}
          getRowClassName={(params) => `super-app-theme--${params.row.source}`}
          disableColumnResize
          pagination
          showToolbar
          disableColumnSorting
          disableColumnFilter
          pageSizeOptions={[8]}
          rowSelection={false}
          slots={{
            baseCheckbox: CustomCheckbox,
            toolbar: CustomToolbar,
          }}
          slotProps={{
            pagination: {
              showFirstButton: true,
              showLastButton: true,
            },
            baseCheckbox: {
              selected: selected,
              cell: (params) => apiRef.current.getCellParams(),
            },
            toolbar: {
              showQuickFilter: true,
            },
          }}
          initialState={{
            sorting: {
              sortModel: [{ field: "forwardName", sort: "asc" }],
            },
            columns: {
              columnVisibilityModel: {
                forwardName: false,
                readType: false,
                name: false,
              },
            },
            pagination: {
              paginationModel: { pageSize: 8, page: 0 },
            },
            filter: {
              filterModel: {
                items: [],
                quickFilterExcludeHiddenColumns: false,
              },
            },
          }}
        ></StyledGrid>
      </Box>
      <Dialog closeAfterTransition={true} open={open} onClose={handleClose}>
        <DialogContent>
          <Stack gap={1}>
            <Typography variant="h6">Pair?</Typography>

            {object
              .sort((a, b) => {
                if (a.state < b.state) {
                  return -1;
                }
                if (a.state > b.state) {
                  return 1;
                }
                return 0;
              })
              .map((item) => (
                <Stack key={item.id} direction="row" gap={1}>
                  <Typography
                    sx={{ textTransform: "capitalize", fontWeight: 500 }}
                  >
                    {item.state === "F" ? "Forward" : "Reverse"}:
                  </Typography>
                  <Typography variant="body1">{item.name}</Typography>
                </Stack>
              ))}
              <TextField
                label="Pair Label (optional)"
                variant="outlined"
                size="small"
                fullWidth
                value={pairLabel}
                onChange={(e) => setPairLabel(e.target.value)}
              />
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handlePair}>Confirm</Button>
        </DialogActions>
      </Dialog>
      <PairViewerDialog
        params={viewerParams}
        open={Boolean(viewerParams)}
        onClose={() => setViewerParams(null)}
      ></PairViewerDialog>
    </Fragment>
  );
}
// function CustomToggle(props) {
//   const { id } = props;
//   const apiRef = useGridApiContext();
//     const contentCache = useGridSelector(
//     apiRef,
//     gridDetailPanelExpandedRowsContentCacheSelector,
//   );
//    const expandedRowIds = useGridSelector(
//     apiRef,
//     gridDetailPanelExpandedRowIdsSelector,
//   );
//     const isExpanded = expandedRowIds.includes(id);
//     const hasDetail = React.isValidElement(contentCache[id]);
//     return (
//     <IconButton
//       size="small"
//       tabIndex={-1}
//       disabled={!hasDetail}
//       aria-label={isExpanded ? 'Close' : 'Open'}
//       sx={{display:!hasDetail?'none':''}}
//     >
//       <ExpandMore
//         sx={(theme) => ({
//           transform: `rotateZ(${isExpanded ? 180 : 0}deg)`,
//           transition: theme.transitions.create('transform', {
//             duration: theme.transitions.duration.shortest,
//           }),
//         })}
//         fontSize="inherit"
//       />
//     </IconButton>
//   );
// }
function PairedChip(props) {
  const { name, id } = props;
  return (
    <ListItem key={id}>
      <Chip
        variant="outlined"
        size="small"
        label={name}
        sx={{
          borderRadius: 50,
          backgroundColor: offWhite,
          color: darkBlue,
          border: `1px solid ${darkBlue}`,
        }}
      ></Chip>
    </ListItem>
  );
}

function CellButtons(props) {
  const {
    params,
    direction,
    setDirection,
    handleClick,
    id,
    currentClickState,
    ...other
  } = props;

  const handleDirection = () => {
    if (direction === "") setDirection();
  };
  // console.log(handleClick)
  const forward = (
    <IconButton
      key="forward"
      onClick={() => handleClick(id)}
      sx={{ display: currentClickState == 1 ? "" : "none" }}
    >
      <ArrowForward />
    </IconButton>
  );
  const reverse = (
    <IconButton
      key="reverse"
      onClick={() => handleClick(id)}
      sx={{ display: currentClickState == 2 ? "" : "none" }}
    >
      <ArrowBack></ArrowBack>
    </IconButton>
  );
  const none = (
    <IconButton
      key="none"
      onClick={() => handleClick(id)}
      sx={{ display: currentClickState == 0 ? "" : "none" }}
    >
      <CircleOutlined />
    </IconButton>
  );

  const buttonArray = [none, forward, reverse];
  const DeleteButton = (
    <IconButton>
      <HighlightOff />
    </IconButton>
  );
  return (
    <Box>
      {direction === "C" ? <Box>{DeleteButton}</Box> : <Box>{buttonArray}</Box>}
    </Box>
  );
}

function AlternateButtons(props) {
  const {
    direction,
    open,
    setOpen,
    params,
    id,
    toggleState,
    setToggleState,
    handleUndoPair,
    ...other
  } = props;
  const [toggle, setToggle] = useState("");
  const apiRef = useGridApiContext();
  const isProjectOwner = selectIsProjectOwner();

  const handleOpen = () => {
    setOpen(true);
  };
  const handleChange = (event, newToggle) => {
    setToggleState((prevToggleState) => ({
      ...prevToggleState,
      [id]: newToggle,
    }));
    setToggle(newToggle);

    newToggle !== null
      ? apiRef.current.selectRow(id, true, false)
      : apiRef.current.selectRow(id, false, false);
  };
  const handleClick = (direction) => {
    setToggle();
  };

  const DeleteButton = (
    <Button
      variant="outlined"
      size="small"
      onClick={() => handleUndoPair(id)}
      sx={{
        borderRadius: 50,
        backgroundColor: offWhite,
        color: darkBlue,
        border: `1px solid ${darkBlue}`,
      }}
    >
      Unpair
    </Button>
  );

  return (
    <Stack direction="row" gap={1}>
      {direction === "C" ? (
        <Box></Box>
      ) : isProjectOwner ? (
        <Box>
          <StyledToggleButtonGroup
            value={toggleState[id]}
            exclusive
            onChange={handleChange}
            aria-label="sequence alignment"
          >
            <ToggleButton aria-label="Forward" className="forward" value={"F"}>
              F
            </ToggleButton>
            <ToggleButton aria-label="Reverse" className="reverse" value={"R"}>
              R
            </ToggleButton>
          </StyledToggleButtonGroup>
        </Box>
      ) : (
        ""
      )}
    </Stack>
  );
}
function ActionMenu(props) {
  const { id } = props;
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <Box>
      <IconButton
        aria-label="pair actions"
        id="pair-actions-button"
        aria-controls={open ? "pair-actions-menu" : undefined}
        aria-expanded={open ? "true" : undefined}
        aria-haspopup="true"
        onClick={handleClick}
      >
        <MoreVert />
      </IconButton>

      <Menu
        id="pair-actions-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
        <MenuItem>Undo Pair</MenuItem>
      </Menu>
    </Box>
  );
}
function PairViewerDialog(props) {
  const { params, open, onClose, ...other } = props;
  // console.log(params?.row)
  const newArray = params?.row?.sequenceRead
    ? Array.from(params?.row?.sequenceRead)
    : [];
  // console.log(newArray)

  return (
    <Dialog
      closeAfterTransition={false}
      open={open}
      onClose={onClose}
      aria-labelledby="dialog-title"
    >
      <DrawerHeader>
        <Stack
          direction={"row"}
          sx={{ justifyContent: "space-between", width: "100%" }}
        >
          <Typography variant="h6" id="dialog-title" sx={{ lineHeight: 2 }}>
            View Pair
          </Typography>
          <IconButton aria-label="close" onClick={onClose}>
            <Close />
          </IconButton>
        </Stack>
      </DrawerHeader>
      <DialogContent>
        <Stack>
          <Typography>Pair: {params?.row.name}</Typography>
          <Typography>Forward: {params?.row.forwardName}</Typography>
          <Typography>Reverse: {params?.row.reverseName}</Typography>
          <Box display="flex" flexWrap={"wrap"} overflow={"auto"}>
            {newArray?.map((element, id) => (
              <Typography
                px={0.25}
                fontFamily={'"Courier", monospace'}
                key={id}
                color={
                  element === "A"
                    ? "green"
                    : element === "T"
                    ? "red"
                    : element === "C"
                    ? "blue"
                    : element === "G"
                    ? "black"
                    : "dimgrey"
                }
              >
                {element}
              </Typography>
            ))}
          </Box>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}

function CustomCell(props) {
  const {
    id,
    field,
    rowNode,
    setOpen,
    open,
    toggleState,
    setToggleState,
    handleUndoPair,
    setViewerParams,
    ...other
  } = props;
  const pid = selectProjectId() || "";
  const isProjectOwner = selectIsProjectOwner();
  const apiRef = useGridApiContext();
  const params = apiRef.current.getCellParams(id, field);
  const [direction, setDirection] = useState(params.row.readType);
  const ids = apiRef.current.getAllRowIds();
  const isPair = direction === "C";
  const clickState = ids.reduce((array, id, index) => {
    array[id] = 0;
    return array;
  }, {});
  const [openTooltip, setOpenTooltip] = useState(false);
  const [undoLoading, setUndoLoading] = useState(false);

  const handleTooltipClose = () => {
    setOpenTooltip(false);
  };

  const handleTooltipOpen = () => {
    setOpenTooltip(true);
  };
  useEffect(() => {
    if (openTooltip) {
      setTimeout(() => {
        setOpenTooltip(false);
      }, 5000);
    }
  }, [openTooltip]);

  const [currentClickState, setCurrentClickState] = useState(clickState);

  const handleClick = (id) => {
    console.log(currentClickState[id]);
    if (currentClickState[id] === 2) {
      setCurrentClickState({ ...currentClickState, [id]: 0 });
    } else {
      setCurrentClickState((prevCurrentClickState) => ({
        ...prevCurrentClickState,
        [id]: prevCurrentClickState[id] + 1,
      }));
    }
  };

  return (
    <Stack direction={"row"} sx={{ height: "100%" }} gap={1}>
      <AlternateButtons
        id={id}
        params={params}
        handleUndoPair={handleUndoPair}
        direction={direction}
        toggleState={toggleState}
        setToggleState={setToggleState}
      ></AlternateButtons>
      {/* <CellButtons id={id} handleClick={handleClick} setCurrentClickState={setCurrentClickState} currentClickState={currentClickState[id]} params={params} direction={direction} setDirection={setDirection}></CellButtons> */}
      {isPair ? (
        <Stack
          sx={{ flex: 1, alignContent: "center", alignItems: "baseline" }}
          gap={1}
          direction={"row"}
        >
          <Box>
            <CheckCircleOutline />
          </Box>
          <ClickAwayListener onClickAway={handleTooltipClose}>
            <Tooltip
              onClose={handleTooltipClose}
              open={openTooltip}
              placement="bottom-start"
              disableHoverListener
              disableTouchListener
              title={
                <Fragment>
                  <Typography>Forward: {params.row.forwardName}</Typography>
                  <Typography>Reverse: {params.row.reverseName}</Typography>
                </Fragment>
              }
              slotProps={{
                popper: {
                  modifiers: [
                    {
                      name: "offset",
                      options: {
                        offset: [-4, -12],
                      },
                    },
                  ],
                },
              }}
            >
              <ButtonBase
                disableRipple
                onClick={handleTooltipOpen}
                sx={{
                  height: "fit-content",
                  borderRadius: 1,
                  padding: 0.5,
                  ":focus-visible": { outline: `1px solid ${darkBlue}` },
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    alignContent: "center",
                    fontWeight: isPair ? 500 : 400,
                    textDecorationLine: "underline",
                    textDecorationStyle: "dashed",
                  }}
                >
                  {params.row.name}
                </Typography>
              </ButtonBase>
            </Tooltip>
          </ClickAwayListener>
        </Stack>
      ) : (
        <Typography
          variant="body1"
          sx={{ alignContent: "center", fontWeight: isPair ? 500 : 400 }}
        >
          {params.row.name}
        </Typography>
      )}
      {params.row.isLowQuality && (
        <Box>
          <Icon aria-label="low quality" icon="warning" fill={"orange"}></Icon>
        </Box>
      )}
      {direction === "C" && (
        <CustomGridMenu
          items={[
            ...(isProjectOwner && params.row.source !== "saved"
              ? [
                  {
                    label: "Undo Pair",
                    onClick: () => handleUndoPair(id),
                    icon: <Delete fontSize="small" />,
                  },
                ]
              : []),
            {
              label: "View Pair",
              onClick: () => setViewerParams(params),
              icon: <Info fontSize="small" />,
            },
          ]}
        ></CustomGridMenu>
      )}
    </Stack>
  );
}

function CustomToolbar() {
  const isProjectOwner = selectIsProjectOwner();
  const apiRef = useGridApiContext();
  // const data = useGridSelector(
  //   apiRef,
  //   (state) => state.rows.dataRowIdToModelLookup
  // );
  const data = gridRowsLookupSelector(apiRef);
  const pid = selectProjectId() || "";

  const [autoPairSequences, { ...autoPairOther }] =
    useAutoPairSequencesMutation();
  const [count, setCount] = useState(0);
  const [enableAuto, setEnableAuto] = useState(true);
  const [loading, setLoading] = useState(false);
  const handleAutoPair = async () => {
    setLoading(true);
    try {
      let resp;
      resp = await autoPairSequences({ pid: pid }).unwrap();
      const rowCount = gridRowCountSelector(apiRef);
      // console.log(rowCount, resp?.paired_count, rowCount-resp?.paired_count);
      setCount(rowCount - resp?.paired_count);
    } catch (err) {
      console.error(err);
    }
  };
  const allPaired = Object.values(data)
    .map((row) => row.readType)
    .every((readType) => readType === "C");
  // console.log(allPaired)
  const rowCount = gridRowCountSelector(apiRef);
  // console.log(rowCount);
  useEffect(() => {
    if (allPaired) {
      setEnableAuto(false);
    } else {
      setEnableAuto(true);
    }
  }, [allPaired]);
  useEffect(() => {
    if (loading) {
      const timer = setTimeout(() => {
        setLoading(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [loading]);
  return (
    <GridToolbarContainer>
      <Stack
        direction={"row"}
        flexWrap={"wrap-reverse"}
        gap={1}
        justifyContent={"space-between"}
        sx={{ width: "100%" }}
      >
        <GridToolbarQuickFilter
          sx={{ flexGrow: 1, maxWidth: "450px" }}
        ></GridToolbarQuickFilter>
        <Box sx={{ flexGrow: 1, textAlign: "end", alignContent: "end" }}>
          {(isProjectOwner || allPaired) && (
            <Button
              loading={autoPairOther.isLoading}
              loadingIndicator=""
              variant="contained"
              sx={{ textWrap: "nowrap", boxShadow: "none" }}
              onClick={handleAutoPair}
              disabled={allPaired || rowCount <= 0}
              startIcon={allPaired ? <Check /> : <AutoAwesome />}
            >
              {autoPairOther.isLoading
                ? "Loading..."
                : allPaired
                ? "All Paired"
                : "Auto Pair"}
            </Button>
          )}
        </Box>
      </Stack>
    </GridToolbarContainer>
  );
}
