import React, {
  Fragment,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  DataGridPro,
  GridToolbarContainer,
  GridToolbarQuickFilter,
  useGridApiContext,
  useGridApiRef,
} from "@mui/x-data-grid-pro";
import { useLazyGetAzentaFileQualityQuery } from "features/api/blueSlice.ts";
import {
  useGetAzentaDataQuery,
  useGetAzentaFilesQuery,
} from "features/api/externalSlice.ts";
import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  DialogActions,
  DialogContent,
  FormControlLabel,
  GlobalStyles,
  IconButton,
  Pagination as MuiPagination,
  Stack,
  Tabs,
  Tab,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import {
  ArrowBackIos,
  KeyboardArrowRight,
  WarningAmber,
} from "@mui/icons-material";
import { blue } from "./Colors.js";

import { useImportDNALCMutation } from "features/api/blueSlice.ts";
import { selectProjectId } from "features/api/apiSlice.ts";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-us", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
};

const columns = [
  {
    field: "number",
    headerName: "Tracking #",
    minWidth: "130",
    cellClassName: "link-format",
  },
  {
    field: "date",
    headerName: "Date",
    valueFormatter: (value) => {
      if (value == null) {
        return "";
      }
      return formatDate(value);
    },
  },
  { field: "name", headerName: "Name", minWidth: "156" },
  { field: "institution", headerName: "Institution", minWidth: "234" },
];

function CustomToolBar() {
  return (
    <GridToolbarContainer sx={{ justifyContent: "start", flexWrap: "nowrap" }}>
      <GridToolbarQuickFilter />
    </GridToolbarContainer>
  );
}
/**
 * DetailPage component displays detailed information about a selected row, including file selection and quality indicators.
 *
 * @component
 * @param {Object} props - The component props.
 * @param {Object} props.rowParams - The parameters of the selected row (e.g., number, name, institution).
 * @param {Function} props.setRowParams - Function to update the selected row parameters.
 * @param {string[]} props.selectedFiles - Array of currently selected file IDs.
 * @param {Function} props.setSelectedFiles - Function to update the selected files.
 * @param {Function} props.handleClearSelection - Function to clear the file selection.
 * @param {Object} props.files - Object mapping file IDs to file names.
 * @param {Object} props.fileQuality - Object mapping file IDs to their quality status.
 * @param {Function} props.setFileQuality - Function to update file quality information.
 * @param {boolean} props.isFilesLoading - Indicates if the files are currently loading.
 *
 * @returns {JSX.Element} The rendered DetailPage component.
 */
function DetailPage(props) {
  const {
    rowParams,
    setRowParams,
    selectedFiles,
    setSelectedFiles,
    handleClearSelection,
    files,
    fileQuality,
    setFileQuality,
    isFilesLoading,
  } = props;
  const [checked, setChecked] = React.useState();

  if (!rowParams || isFilesLoading) {
    return (
      <Box sx={{ display: "flex" }}>
        <CircularProgress sx={{ margin: "0 auto" }} />
      </Box>
    );
  }
  const fileKeys = Object.keys(files);
  const handleCheckboxChange = (event) => {
    const { checked, name } = event.target;

    setSelectedFiles((prevSelectedFiles) =>
      checked
        ? [...prevSelectedFiles, name]
        : prevSelectedFiles.filter((fileId) => fileId !== name)
    );
  };

  const handleSelectAll = () => {
    if (selectedFiles.length === fileKeys.length) {
      setSelectedFiles([]);
    } else {
      setSelectedFiles(fileKeys);
    }
  };

  const backClick = () => {
    setRowParams(null);
    handleClearSelection();
  };
  return (
    <Stack direction={"column"} sx={{ fontFamily: "poppins", height: "100%" }}>
      <Box sx={{}}>
        <Button
          variant="text"
          startIcon={<ArrowBackIos></ArrowBackIos>}
          onClick={backClick}
        >
          Back
        </Button>
      </Box>
      <Stack direction="row">
        <Typography variant="p" fontSize={".9em"}>
          Tracking #:
        </Typography>
        <Typography variant="p" fontSize={".9em"} paddingLeft={1}>
          {rowParams?.number}
        </Typography>
      </Stack>

      <Stack direction="row">
        <Typography fontSize={".9em"} variant="p">
          Name:
        </Typography>
        <Typography variant="p" fontSize={".9em"} paddingLeft={1}>
          {rowParams?.name}
        </Typography>
      </Stack>

      <Stack direction="row">
        <Typography variant="p" fontSize={".9em"}>
          Institution:
        </Typography>
        <Typography variant="p" paddingLeft={1} fontSize={".9em"}>
          {rowParams?.institution}
        </Typography>
      </Stack>
      <Stack py={1} gap={1}>
        <Box>
          {/* <Button onClick={handleSelectAll} sx={{fontFamily:'poppins', textTransform:'none', color:blue}}>
        {selectedFiles.length === fileKeys.length ? "Deselect All" : "Select All"}
      </Button> */}
        </Box>
      </Stack>
      <FormControlLabel
        label="Select All"
        control={
          <Checkbox
            checked={selectedFiles.length === fileKeys.length}
            onChange={handleSelectAll}
          ></Checkbox>
        }
      ></FormControlLabel>
      <Stack
        gap={1}
        sx={{ display: "flex", flexFlow: "row wrap", overflowY: "auto" }}
      >
        {Object.entries(files).map(([id, fileName]) => (
          <div key={id} style={{ width: "260px", paddingRight: 1 }}>
            <FormControlLabel
              sx={{
                fontFamily: "poppins",
                width: "100%",
                marginBottom: "0.5",
                alignItems: "flex-start",
                backgroundColor: selectedFiles.includes(id) ? "lightgray" : "",
              }}
              label={
                <span style={{ display: "flex", alignItems: "center" }}>
                  <Typography sx={{ lineBreak: "anywhere" }}>
                    {fileName}
                  </Typography>

                  <Box sx={{ minWidth: 32, minHeight: 24 }}>
                    {id in fileQuality && fileQuality[id] && (
                      <Tooltip title="Low quality">
                        <WarningAmber
                          style={{ color: "orange", marginLeft: "2px" }}
                        />
                      </Tooltip>
                    )}
                  </Box>
                </span>
              }
              control={
                <Checkbox
                  name={id}
                  checked={selectedFiles.includes(id)}
                  onChange={handleCheckboxChange}
                  sx={{ paddingY: 0 }}
                ></Checkbox>
              }
            />
          </div>
        ))}
      </Stack>
    </Stack>
  );
}
function ListViewCell(params) {
  const { handleClick, ...other } = params;
  const date = formatDate(params.row.date);
  const apiRef = useGridApiContext();

  return (
    <Stack
      direction="row"
      sx={{ flexWrap: "nowrap", width: "inherit", height: "100%", py: 1, cursor: "pointer" }}
    >
      <Box
        sx={{
          flex: 1,
          justifyContent: "center",
          display: "inline-block",
          maxWidth: "90%",
          height: "100%",
        }}
      >
        <Stack direction={"row"} columnGap={1}>
          <Typography
            fontFamily={"monospace"}
            noWrap
            variant="body2"
            className="link-format"
            sx={{ flexShrink: 0, fontWeight: 500 }}
          >
            {params.row.number}
          </Typography>
          {/* <Typography variant="body2">-</Typography> */}
          <Typography
            noWrap
            variant="body2"
            fontWeight={500}
            textOverflow={"ellipsis"}
            flexShrink={1}
          >
            {params.row.name}
          </Typography>
        </Stack>

        <Stack direction={"row"} columnGap={1}>
          <Typography
            noWrap
            variant="body2"
            textOverflow={"ellipsis"}
            sx={{ textTransform: "capitalize", flexShrink: 1 }}
          >
            {params.row.institution}
          </Typography>
          <Typography noWrap variant="body2" sx={{}}>
            {date}
          </Typography>
        </Stack>
      </Box>
      <Box
        sx={{
          alignSelf: "center",
        }}
      >
        <IconButton
          aria-label="View files"
          onClick={(event) => {
            event.stopPropagation();
            handleClick(params);
          }}
          sx={{ mr: -0.75 }}
        >
          <KeyboardArrowRight />
        </IconButton>
      </Box>
    </Stack>
  );
}

/**
 * DNALCGrid component displays a grid of DNALC files with selection, quality filtering, and import functionality.
 *
 * @component
 * @param {Object} props - Component props.
 * @param {Function} props.handleClose - Callback to close the dialog.
 *
 * @returns {JSX.Element} The rendered DNALCGrid component.
 *
 * @example
 * <DNALCGrid handleClose={handleCloseFunction} />
 *
 * @description
 * - Fetches and displays DNALC files in a DataGridPro.
 * - Allows users to select files, view file details, and import files into a project.
 * - Supports filtering by file quality and adding all or selected files.
 * - Integrates with Redux for dispatching notifications and mutations.
 */
export default function DNALCGrid(props) {
  const { handleClose, hideTitleRef, stackTitleRef, triggerRender } = props;
  const theme = useTheme();
  const largeScreen = useMediaQuery(theme.breakpoints.up("md"));
  const [rowParams, setRowParams] = React.useState(null);
  const [selectedFiles, setSelectedFiles] = React.useState([]);
  const [fileQuality, setFileQuality] = React.useState({});
  const [anySelected, setAnySelected] = useState(false);
  const dispatch = useAppDispatch();
  const apiRef = useGridApiRef();

  const handleRowClick = (params) => {
    setRowParams(params.row);
  };

  const listColDef = useMemo(
    () => ({
      field: "listCell",
      headerName: "DNALC Files",
      renderCell: (params) => (
        <ListViewCell {...params} handleClick={handleRowClick} />
      ),
    }),
    []
  );

  useEffect(() => {
    if (selectedFiles.length > 0) {
      setAnySelected(true);
    } else {
      setAnySelected(false);
    }
  }, [selectedFiles]);

  const { data: files, isLoading: isFilesLoading, isFetching: isFilesFetching } = useGetAzentaFilesQuery(
    rowParams?.id
  );
  const [getQuality, { fileData, error, isLoading }] =
    useLazyGetAzentaFileQualityQuery();
  useEffect(() => {
    const fetchQualityData = async () => {
      if (files && Object.keys(files).length && rowParams?.id) {
        try {
          const result = await getQuality({
            o: rowParams?.id?.toString(),
            f: Object.keys(files),
          }).unwrap();

          if (result.success && result.quality_map) {
            setFileQuality(result.quality_map);
          }
        } catch (error) {
          console.error("Error fetching quality data:", error);
        }
      }
    };
    fetchQualityData();
  }, [files, rowParams]);
  const handleClearSelection = () => {
    apiRef.current.setRowSelectionModel({
      type: "include",
      ids: new Set(),
    });
    setSelectedFiles([]);
  };
  const [importDNALC, { ...dnalcOther }] = useImportDNALCMutation();
  const pid = selectProjectId();

  const addToProject = async () => {
    try {
      let resp;
      if (anySelected) {
        resp = await importDNALC({
          o: rowParams.id.toString(),
          f: selectedFiles,
          pid: pid,
        });
        dispatch(showSnackbar("DNALC files added to project.", "success"));
      } else {
        resp = await importDNALC({
          o: rowParams.id.toString(),
          f: Object.keys(files),
          pid: pid,
        });
        dispatch(showSnackbar("DNALC files added to project.", "success"));
      }
    } catch (error) {}
  };
  const addHighQuality = async () => {
    const filteredObj = Object.fromEntries(
      Object.entries(fileQuality).filter(([key, value]) => value == false)
    );
    try {
      let resp;
      resp = await importDNALC({
        o: rowParams.id.toString(),
        f: Object.keys(filteredObj),
        pid: pid,
      });
      dispatch(showSnackbar("DNALC files added to project.", "success"));
    } catch (err) {
      console.error(err);
    }
  };

  const [filter, setFilter] = useState("");
  const handleChange = (event, newValue) => {
    setFilter(newValue);
  };
  const { data, isLoading: isDataLoading, isFetching } = useGetAzentaDataQuery(filter ? filter : undefined);

  const containerRef = React.useRef(null);
  const [paginationModel, setPaginationModel] = React.useState({
    page: 0,
    pageSize: 10
  });

  React.useEffect(() => {
    if (rowParams) {
       hideTitleRef.current = false;
       stackTitleRef.current = false;
       return;
    }
    if (!containerRef.current) return;

    const rowHeight = 52; // adjust if you use custom rowHeight
    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const availableHeight = entry.contentRect.height;

        // subtract header + footer heights
        const headerHeight = 48; // DataGrid column headers
        const footerHeight = 53; // pagination footer
        const toolbarHeight = 57; // if showToolbar=true

        const usableHeight =
          availableHeight - headerHeight - footerHeight - toolbarHeight;

        const maxRows = Math.max(1, Math.floor(usableHeight / rowHeight) + 1);
        setPaginationModel((prev) => ({
          ...prev,
          pageSize: Math.min(10, maxRows),
        }));
        const newHide = maxRows < 3;
        const newStack = maxRows <7;

        const needRender = hideTitleRef.current !== newHide || stackTitleRef.current !== newStack;
        hideTitleRef.current = newHide;
        if ((maxRows === 7 || maxRows === 8) && stackTitleRef.current) {
            return;
        }
        if ((maxRows === 3 || maxRows === 2) && hideTitleRef.current) {
            return;
        }
        stackTitleRef.current = newStack;
        if (needRender) triggerRender();
      }
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [rowParams]);

  return (
    <Fragment>
      {!rowParams && (
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs value={filter} onChange={handleChange} sx={{ px: 3 }}>
          <Tab value="" label="All" />
          <Tab value="mtDNA" label="mtDNA" />
          <Tab value="rbcL" label="rbcL" />
          <Tab value="COI" label="COI" />
        </Tabs>
      </Box>)}
      <DialogContent
        sx={{
          py: 0,
          height: "100%",
          overflowY: "hidden",
          maxHeight: "900px",
          minHeight: "70dvh",
          "& .link-format": {
            textDecoration: "underline",
            fontWeight: 500,
          },
        }}
      >
      <div style={ !rowParams ? { height: "100%", width: "100%" } : undefined } ref={containerRef}>
        <DataGridPro
	  autoHeight={false}
          showToolbar
          loading={isDataLoading || isFetching}
          //rowHeight={60}
          // getRowHeight={() => "auto"}
          //pageSizeOptions={[9]}
          /*initialState={{
            pagination: {
              paginationModel: { pageSize: 9, page: 0 },
            },
          }}*/
          paginationModel={paginationModel}
          onPaginationModelChange={setPaginationModel}
          disableVirtualization
          rows={data || []}
          columns={columns}
          apiRef={apiRef}
          pagination
          disableColumnMenu
          density="standard"
          hideFooterSelectedRowCount
          disableDensitySelector
          listViewColumn={listColDef}
          onRowClick={handleRowClick}
          listView={true}
          slots={{ toolbar: CustomToolBar }}
          slotProps={{
            loadingOverlay: {
              variant: "skeleton",
              noRowsVariant: "skeleton",
            },
            toolbar: {
              showQuickFilter: true,
            },
          }}
          sx={{
            height: largeScreen ? "70dvh" : "80dvh",
            border: "none",
            boxshadow: "none",
            fontFamily: "poppins",
            visibility: !rowParams ? "visible" : "hidden",
            position: !rowParams ? "relative" : "absolute",
            top: !rowParams ? "auto" : "-9999px",
          }}
        ></DataGridPro>
      </div>
        {rowParams && (
          <DetailPage
            rowParams={rowParams}
            setRowParams={setRowParams}
            selectedFiles={selectedFiles}
            setSelectedFiles={setSelectedFiles}
            handleClearSelection={handleClearSelection}
            files={files}
            fileQuality={fileQuality}
            setFileQuality={setFileQuality}
            isFilesLoading={isFilesLoading || isFilesFetching}
          />
        )}
      </DialogContent>
      <DialogActions sx={{ pb: 2 }}>
        <Stack gap={1} alignItems={"end"}>
          {rowParams && (
            <Stack sx={{ pr: 1 }} gap={1} direction={"row"}>
              <Button size="small" onClick={addHighQuality}>
                Add All High Quality
              </Button>
              <Button
                variant="contained"
                size="small"
                sx={{
                  background: blue,
                  fontFamily: "poppins",
                  textTransform: "none",
                }}
                onClick={addToProject}
              >
                {anySelected ? "Add to Project" : "Add All to Project"}
              </Button>
            </Stack>
          )}
	  {false && <Box>
            <Button onClick={handleClose} size="small" variant="text">
              Close
            </Button>
          </Box>}
        </Stack>
      </DialogActions>
    </Fragment>
  );
}
