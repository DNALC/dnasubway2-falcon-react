import React, { useEffect, useState } from "react";
//import Box from "@mui/material/Box";
import PropTypes from "prop-types";

import {
  DataGridPro,
  GridToolbarColumnsButton,
  GridToolbarContainer,
  GridToolbarFilterButton,
  GridToolbarQuickFilter,
  gridClasses,
  useGridApiRef,
  useGridApiContext,
  gridRowSelectionIdsSelector,
  createRowSelectionManager,
} from "@mui/x-data-grid-pro";
//import { Stack, Typography } from "@mui/material";
import { Box, Typography, Tabs, Tab, Stack } from "@mui/material";
import {
  api,
  useGetSequenceRepoQuery,
  useGetPublicDatafilesQuery,
  useGetUserNanoporeSeqsQuery,
} from "features/api/apiSlice.ts";

const columns = [
  {
    field: "id",
    headerName: "Sequence Collection",
    display: "flex",
    flex: 1,
    renderCell: (params) => <CustomCell {...params}></CustomCell>,
  },
  { field: "date", headerName: "Date" },
  { field: "title", headerName: "Title" },
];
/*

const rows=[
    {id:'1', date:'2024-08-02', title:'DS-LCMT_F_R_C07'},
    {id:'2', date:'2024-08-01', title:'SRH-001-M13F_A09'},
    {id:'3', date:'2024-07-31', title:'1-M13F_A07'}

]*/
function a11yProps(index) {
  return {
    id: `sequences-tab-${index}`,
    "aria-controls": `sequences-tabpanel-${index}`,
  };
}
function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`sequences-tabpanel-${index}`}
      aria-labelledby={`sequences-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 1 }}>{children}</Box>}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};
function CustomCell(props) {
  return (
    <Stack>
      <Typography variant="body1">{props.row.title}</Typography>
      <Typography variant="caption">{props.row.date}</Typography>
    </Stack>
  );
}
function CustomToolBar() {
  return (
    <GridToolbarContainer>
      <GridToolbarFilterButton />
      <GridToolbarColumnsButton />
      <GridToolbarQuickFilter />
    </GridToolbarContainer>
  );
}
/**
 * Data grid that displays the sequences saved by the user.
 */
function DataGridWrapper({
  rows,
  columns,
  loading,
  rowSelectionModel,
  onRowSelectionModelChange,
  initialState = {},
}) {
  const apiRef = useGridApiRef();
  const [selectionModel, setSelectionModel] = useState({
    type: "include",
    ids: new Set(),
  });
  const rowSelectionManager = createRowSelectionManager({
    type: "include",
    ids: new Set(rowSelectionModel),
  });
  const handleRowSelectionModelChange = (newModel) => {
    const newSelectionModel = {
      type: "include",
      ids: new Set(newModel.ids),
    };
    setSelectionModel(newSelectionModel);
    const selectedIdsArray = Array.from(newSelectionModel.ids);
    onRowSelectionModelChange(selectedIdsArray);
  };
  return (
    <Box sx={{ width: "100%" }}>
      <DataGridPro
        rows={rows}
        apiRef={apiRef}
        columns={columns}
        loading={loading}
        checkboxSelection
        disableColumnResize
        disableColumnFilter
        disableColumnMenu
        disableColumnSelector
        disableDensitySelector
        initialState={initialState}
        rowSelectionModel={selectionModel}
        onRowSelectionModelChange={handleRowSelectionModelChange}
        hideFooter
        showToolbar
        slots={{ toolbar: CustomToolBar }}
        slotProps={{ toolbar: { showQuickFilter: true } }}
        sx={{
          fontFamily: "poppins",
          border: 0,
          borderRadius: 0,
          [`& .${gridClasses.row}`]: { minHeight: "36px" },
          [`& .${gridClasses.cell}:focus, & .${gridClasses.cell}:focus-within`]:
            {
              outline: "none",
            },
          [`& .${gridClasses.columnHeader}:focus, & .${gridClasses.columnHeader}:focus-within`]:
            {
              outline: "none",
            },
        }}
      />
    </Box>
  );
}

/**
 * SavedSequences component displays and manages user's saved sequence files and nanopore sequencing results.
 * It provides tabbed navigation between "Saved Sequences" and "Basecall Results" (if user has elevated access and type is "nanopore"),
 * and allows selection of sequence files or nanopore output groups.
 *
 * @component
 * @param {Object} props - Component props
 * @param {string|number} props.uid - User ID for fetching sequence files.
 * @param {string} props.type - Type of sequences to display (e.g., "nanopore").
 * @param {Array<string|number>} props.selectedNanoporeIds - Selected nanopore sequence IDs.
 * @param {Function} props.setSelectedNanoporeIds - Setter for selected nanopore sequence IDs.
 * @param {Array<string|number>} props.selectedNanoRowIds - Selected row IDs in the nanopore results table.
 * @param {Function} props.setSelectedNanoRowIds - Setter for selected nanopore row IDs.
 * @param {Array<string|number>} props.selectedIds - Selected sequence file IDs.
 * @param {Function} props.setSelectedIds - Setter for selected sequence file IDs.
 * @returns {JSX.Element} The rendered SavedSequences component.
 */
export default function SavedSequences({
  uid,
  other_user,
  type,
  selectedNanoporeIds,
  setSelectedNanoporeIds,
  selectedNanoRowIds,
  setSelectedNanoRowIds,
  selectedIds,
  setSelectedIds,
}) {
  const [tabValue, setTabValue] = useState(0);
  const { data: publicFiles = [], isLoading: isLoadingPublic } =
    useGetPublicDatafilesQuery({ user_id: uid }, { skip: !other_user });

  const { data: allFiles = [], isLoading: isLoadingPrivate } =
    useGetSequenceRepoQuery({ user_id: uid }, { skip: other_user });

  const sequenceFiles = other_user ? publicFiles : allFiles;
  const isLoading = other_user ? isLoadingPublic : isLoadingPrivate;

  const {
    data: nanoporeSequences = {},
    isLoading: isNanoporeSequencesLoading,
  } = useGetUserNanoporeSeqsQuery();

  const rows = sequenceFiles.map((item) => ({
    id: item.datafile_id,
    title: item.name,
    date: new Date(item.created).toLocaleString("en-us", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }),
  }));

  const columns = [
    {
      field: "id",
      headerName: "Sequence Collection",
      flex: 1,
      renderCell: (params) => <CustomCell {...params} />,
    },
    { field: "date", headerName: "Date" },
    { field: "title", headerName: "Title" },
  ];

  /*const nanoporeRows = Object.keys(nanoporeSequences).map((key, idx) => ({
    id: idx + 1,
    category: key,
    count: nanoporeSequences[key]?.length || 0,
  }));

  const nanoporeColumns = [
    { field: "category", headerName: "Output Group", flex: 1 },
    { field: "count", headerName: "Files", width: 100 },
  ];*/
  const nanoporeFlattenedRows = Object.keys(nanoporeSequences).flatMap((category, catIdx) =>
    nanoporeSequences[category].map((item, idx) => ({
      id: item.id,
      category,
      title: item.name,
      rowNumber: `${catIdx + 1}-${idx + 1}`, // optional unique label
    }))
  );

  const nanoporeColumns = [
    /*{
      field: "category",
      headerName: "Folder",
      flex: 1,
      renderCell: (params) => (
        <strong style={{ fontWeight: 600 }}>{params.value}</strong>
      ),
    },*/
    { field: "title", headerName: "Sequence Collection", flex: 2 },
  ];

  const handleNanoporeSelectionChange = (selectedRowIds) => {
    setSelectedNanoporeIds(selectedRowIds); // selected IDs are sequence IDs directly
    setSelectedNanoRowIds(selectedRowIds);
  };

  /*const handleNanoporeSelectionChange = (selectedRowIds) => {
    const idToCategoryMap = Object.keys(nanoporeSequences).reduce(
      (acc, category, idx) => {
        acc[idx + 1] = category;
        return acc;
      },
      {}
    );

    const selectedCategories = selectedRowIds
      .map((rowId) => idToCategoryMap[rowId])
      .filter(Boolean);

    const ids = selectedCategories.flatMap(
      (categoryKey) =>
        nanoporeSequences[categoryKey]?.map((item) => item.id) || []
    );

    setSelectedNanoporeIds(ids);
    setSelectedNanoRowIds(selectedRowIds);
  };*/
  const access =
    api?.endpoints?.getProfile?.useQueryState()?.data?.elevated_access || false;
  const selectedSet = new Set(selectedIds);
  const selectedNanoSet = new Set(selectedNanoRowIds);
  return (
    <Box sx={{ width: "100%", minWidth: "300px" }}>
      {access && type === "nanopore" && (
        <Tabs
          value={tabValue}
          onChange={(_, newValue) => setTabValue(newValue)}
        >
          <Tab label="Sanger Sequences" {...a11yProps(0)} />
          <Tab label="Nanopore Sequences" {...a11yProps(1)} />
        </Tabs>
      )}
      <CustomTabPanel value={tabValue} index={0}>
        <DataGridWrapper
          rows={rows}
          columns={columns}
          loading={isLoading}
          rowSelectionModel={selectedIds}
          onRowSelectionModelChange={setSelectedIds}
          initialState={{
            columns: {
              columnVisibilityModel: { title: false, date: false },
            },
            filter: {
              filterModel: {
                items: [],
                quickFilterExcludeHiddenColumns: false,
              },
            },
          }}
        />
      </CustomTabPanel>
      <CustomTabPanel value={tabValue} index={1}>
        <DataGridWrapper
          rows={nanoporeFlattenedRows}
          columns={nanoporeColumns}
          loading={isNanoporeSequencesLoading}
          rowSelectionModel={selectedNanoRowIds}
          onRowSelectionModelChange={handleNanoporeSelectionChange}
          initialState={{
            columns: {
              columnVisibilityModel: { title: true },
            },
          }}
        />
      </CustomTabPanel>
    </Box>
  );
}
