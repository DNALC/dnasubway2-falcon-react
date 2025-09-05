import {
  Badge,
  Box,
  Button,
  ButtonBase,
  ClickAwayListener,
  DialogActions,
  DialogContent,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  Popper,
  Stack,
  styled,
  Typography,
} from "@mui/material";
import { blue } from "@mui/material/colors";
import {
  DataGridPro,
  GRID_CHECKBOX_SELECTION_FIELD,
  GridCheckIcon,
  gridClasses,
  GridToolbarContainer,
  useGridApiRef,
  GridToolbarColumnsButton,
  useGridApiContext,
  useGridSelector,
  gridColumnDefinitionsSelector,
  gridSortModelSelector,
  GridArrowUpwardIcon,
  GridArrowDownwardIcon,
  gridColumnVisibilityModelSelector,
  GridColumnIcon,
} from "@mui/x-data-grid-pro";
import { useAppDispatch } from "app/hooks.ts";
import { ButtonTooltip } from "components/pages/ButtonTooltip";
import {
  selectProjectId,
  selectIsProjectOwner,
  sequences,
} from "features/api/apiSlice.ts";
import { useUploadBlastMutation } from "features/api/blueSlice.ts";
import { showSnackbar } from "features/api/snackbarActions";

import React, { Fragment, useEffect, useMemo, useState } from "react";
import BlastInfo from "./BlastInfo";
import { InfoDrawer } from "components/pages/InfoDrawer";
import { CheckBox, CheckBoxOutlineBlank, SwapVert } from "@mui/icons-material";
import { ToolbarButton } from "components/pages/user-dashboard/GridUserProjects/ToolbarButton";
import { type } from "os";

const StyledGrid = styled(DataGridPro)(({ theme }) => ({
  "& .MuiTablePagination-displayedRows": {
    margin: 0,
  },
  [`& .${gridClasses.row}.even:not(.Mui-selected)`]: {
    backgroundColor: "rgba(0,0,0,0.04)",
    "&:hover": {
      backgroundColor: "rgba(0,0,0,0.10)",
    },
  },
  [`& .${gridClasses.row}.even`]: {
    "&.Mui-selected": {
      backgroundColor: "rgba(0, 57, 166, 0.12)",
      "&:hover": {
        backgroundColor: "rgba(0, 57, 166, 0.16)",
      },
    },
  },
  [`& .${gridClasses.row}:not(.Mui-selected)`]: {
    "&:hover": {
      backgroundColor: "rgba(0,0,0,0.06)",
    },
  },
  [`&.${gridClasses.cellCheckbox} span.Mui-disabled`]: {
    visibility: "hidden",
  },
}));

/**
 * Lists individual sequence BLAST search results in a dialog overlay data grid.
 *
 * BlastOverlayGrid is a React component that displays BLAST results in a data grid with selectable rows.
 * Users can select BLAST hits and add them to a project. Rows corresponding to hits already in the project are not selectable.
 *
 * @component
 * @param {Object} props - Component props.
 * @param {Function} props.handleOpen - Callback to open the details dialog for a BLAST result.
 * @param {Array<Object>} props.blastResults - Array of BLAST result objects to display in the grid.
 *
 * @returns {JSX.Element} The rendered BlastOverlayGrid component.
 */
export default function BlastOverlayGrid(props) {
  const { handleOpen, blastResults, ...other } = props;
  const seqs = sequences() || [];
  const pid = selectProjectId();
  const isProjectOwner = selectIsProjectOwner();

  const apiRef = useGridApiRef();
  const dispatch = useAppDispatch();
  const [uploadBlast, { ...blastOther }] = useUploadBlastMutation();
  const inProject = seqs
    ?.filter((seq) => seq.source === "hit")
    .map((seq) => seq.display_name);
  const [rowSelectionModel, setRowSelectionModel] = useState({
    type: "include",
    ids: new Set(),
  });
  const isSelectable = (params) => {
    // console.log(params.row.accession)
    const matches = inProject.map((name) => {
      return name.includes(params.row.accession);
    });
    if (matches.includes(true)) {
      return false;
    }
    return true;
  };
  const allDisabled = document.querySelectorAll(
    ".MuiDataGrid-checkboxInput.Mui-disabled svg"
  );
  // console.log(allDisabled, 'console')
  // console.log(CheckBox)
  // useEffect(()=>{
  //     if (allDisabled){

  //         allDisabled.forEach((item)=>{
  //     item.replaceWith(GridCheckIcon)
  // })
  //     }
  // },
  // [allDisabled]
  // )

  const handleAdd = async () => {
    console.log(rowSelectionModel);
    let resp;
    try {
      const selectedIds =
        rowSelectionModel.type === "include"
          ? Array.from(rowSelectionModel.ids)
          : []; // Handle exclude type if needed
      resp = await uploadBlast({
        pid: pid,
        blast_result_ids: selectedIds,
      }).unwrap();
      dispatch(showSnackbar(resp.message, "success"));
    } catch (err) {
      dispatch(showSnackbar(`Failed:${err}`, "error"));
    }
  };

  const columns = [
    {
      field: "bitscore",
      headerName: "Bit Score",
      minWidth: 130,
      type: "number",
    },
    {
      field: "evalue",
      headerName: "E",
      width: 70,
      type: "number",
    },
    {
      field: "details",
      headerName: "Details",
      flex: 1,
      minWidth: 300,
      renderCell: (params) => (
        <DetailsCell {...params} handleOpen={handleOpen} />
      ),
    },
    {
      field: "accession",
      headerName: "Accession #",
      minWidth: 150,
    },
    {
      field: "length",
      headerName: "Aln. Length",
      minWidth: 130,
      type: "number",
    },
    {
      field: "mismatches",
      headerName: "Mismatches",
      minWidth: 130,
      type: "number",
    },
  ];

  return (
    <Fragment>
      <DialogContent
        sx={{
          paddingX: 2,
          paddingY: 1,
          display: "flex",
          flex: "1 1 auto",
          minHeight: "70dvh",
        }}
      >
        <Stack sx={{ display: "flex", width: "100%", flex: "1 1 auto" }}>
          <StyledGrid
            rows={blastResults || []}
            columns={columns}
            checkboxSelection={isProjectOwner}
            disableColumnMenu
            showToolbar
            //disableColumnSorting
            onRowSelectionModelChange={(newRowSelectionModel) => {
              setRowSelectionModel(newRowSelectionModel);
            }}
            disableColumnResize
            rowSelectionModel={rowSelectionModel}
            isRowSelectable={(params) => isSelectable(params)}
            apiRef={apiRef}
            pagination
            getRowClassName={(params) =>
              params.indexRelativeToCurrentPage % 2 === 0 ? "even" : "odd"
            }
            pageSizeOptions={[10]}
            initialState={{
              pinnedColumns: {
                left: [GRID_CHECKBOX_SELECTION_FIELD],
              },
              pagination: {
                paginationModel: { pageSize: 10, page: 0 },
              },
            }}
            sx={{
              border: "none",
            }}
            slotProps={{
              pagination: {
                showFirstButton: true,
                showLastButton: true,
              },
            }}
            slots={{
              toolbar: CustomToolbar,
            }}
          ></StyledGrid>
        </Stack>
      </DialogContent>
      {isProjectOwner && (
        <DialogActions
          sx={{
            px: 2,
            pb: 2,
          }}
        >
          <ButtonTooltip
            enableConditions={true}
            conditionTest={
              rowSelectionModel.ids.size && rowSelectionModel.ids.size > 0
                ? true
                : false
            }
            onClick={() => handleAdd()}
            buttonProps={{
              loadingIndicator: "Adding...",
            }}
            tooltipProps={{
              title: "Select BLAST results to add",
            }}
          >
            Add to Project
          </ButtonTooltip>
        </DialogActions>
      )}
    </Fragment>
  );
}
function CustomToolbar() {
  return (
    <GridToolbarContainer sx={{ justifyContent: "space-between" }}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ width: "100%", mt: 1, mb: 2 }}
      >
        <Stack direction={"row"} gap={2}>
          <SortButton />
          <ColumnsButton />
        </Stack>
        <InfoDrawer title="BLAST">
          <BlastInfo />
        </InfoDrawer>
      </Stack>
    </GridToolbarContainer>
  );
}
function ListCell(params) {
  console.log(params);
  return (
    <Stack>
      <Typography variant="body1">{params.row.bitscore}</Typography>
      <Typography variant="body1">{params.row.evalue}</Typography>
      <Typography variant="body1">{params.row.details}</Typography>
    </Stack>
  );
}
// function DetailPanelContent(){
//     return(

//     )
// }
function DetailsCell(params) {
  const { handleOpen, ...other } = params;
  return (
    <ButtonBase
      focusVisibleClassName="process-focused"
      onClick={() => handleOpen(params.value)} // Pass the blast description
      sx={{
        textAlign: "start",
        color: blue,
        fontWeight: "bold",
        textDecoration: "underline",
        width: "100%",

        "&.Mui-focusVisible": {
          outline: `2px solid ${blue}`,
        },
      }}
    >
      <Typography
        sx={{ width: "100%", overflow: "hidden", textOverflow: "ellipsis" }}
      >
        {params.value}
      </Typography>
    </ButtonBase>
  );
}

function SortButton() {
  const [open, setOpen] = React.useState(false);
  const apiRef = useGridApiContext();
  const fields = useGridSelector(apiRef, gridColumnDefinitionsSelector);
  const sortModel = useGridSelector(apiRef, gridSortModelSelector);
  const sortableFields = fields.filter((field) => field.sortable);
  const sortCount = sortModel.length;
  const [newPanelOpen, setNewPanelOpen] = React.useState(false);
  const newPanelTriggerRef = React.useRef(null);
  const handleSortChange = (field, sort) => {
    apiRef.current.sortColumn(field, sort, true);
  };
  const handleClose = () => {
    setNewPanelOpen(false);
  };
  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      handleClose();
    }
  };
  return (
    <Fragment>
      <Button
        variant="outlined"
        ref={newPanelTriggerRef}
        onClick={() => setNewPanelOpen(true)}
      >
        <Stack direction={"row"} alignItems={"center"} gap={1}>
          <Badge badgeContent={sortCount} color="primary" variant="dot">
            <SwapVert fontSize="small" />
          </Badge>
          Sort
        </Stack>
      </Button>

      <Popper
        open={newPanelOpen}
        anchorEl={newPanelTriggerRef.current}
        placement="bottom-end"
        id="sort-panel"
        onKeyDown={handleKeyDown}
        sx={{ zIndex: 1300 }}
      >
        <ClickAwayListener onClickAway={handleClose}>
          <Paper
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              width: 300,
              p: 2,
              zIndex: 1200,
            }}
            elevation={8}
          >
            <List>
              {sortableFields.map((field) => {
                const fieldIndexInSortModel = sortModel.findIndex(
                  (sort) => sort.field === field.field
                );
                const fieldInSortModel = sortModel[fieldIndexInSortModel];
                let nextSort = "asc";

                if (fieldInSortModel) {
                  nextSort = fieldInSortModel.sort === "asc" ? "desc" : null;
                }

                return (
                  <ListItem key={field.field} disablePadding>
                    <ListItemButton
                      onClick={() => handleSortChange(field.field, nextSort)}
                    >
                      <ListItemIcon>
                        {fieldInSortModel && (
                          <Badge
                            badgeContent={
                              sortCount > 1 ? fieldIndexInSortModel + 1 : null
                            }
                          >
                            {fieldInSortModel.sort === "asc" ? (
                              <GridArrowUpwardIcon />
                            ) : (
                              <GridArrowDownwardIcon />
                            )}
                          </Badge>
                        )}
                      </ListItemIcon>
                      <ListItemText>{field.headerName}</ListItemText>
                    </ListItemButton>
                  </ListItem>
                );
              })}
            </List>
          </Paper>
        </ClickAwayListener>
      </Popper>
    </Fragment>
  );
}

function ColumnsButton() {
  const apiRef = useGridApiContext();
  const columns = useGridSelector(apiRef, gridColumnDefinitionsSelector);
  const columnVisibilityModel = useGridSelector(
    apiRef,
    gridColumnVisibilityModelSelector
  );

  const toggleFieldVisibility = (field) => {
    apiRef.current.setColumnVisibility(
      field,
      columnVisibilityModel[field] === false
    );
  };
  const [newPanelOpen, setNewPanelOpen] = React.useState(false);
  const newPanelTriggerRef = React.useRef(null);
  const handleClick = () => {
    setNewPanelOpen((prev) => !prev);
  };
  const handleClose = () => {
    setNewPanelOpen(false);
  };
  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      handleClose();
    }
  };
  return (
    <Fragment>
      <Button variant="outlined" ref={newPanelTriggerRef} onClick={handleClick}>
        <Stack direction={"row"} alignItems={"center"} gap={1}>
          <GridColumnIcon fontSize="small" />
          Columns
        </Stack>
      </Button>
      <Popper
        open={newPanelOpen}
        anchorEl={newPanelTriggerRef.current}
        placement="bottom-end"
        id="columns-panel"
        onKeyDown={handleKeyDown}
        sx={{ zIndex: 1300 }}
      >
        <ClickAwayListener onClickAway={handleClose}>
          <Paper
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              width: 300,
              p: 2,
              zIndex: 1200,
            }}
            elevation={8}
          >
            <List>
              {columns.map((column) => {
                const isVisible = columnVisibilityModel[column.field] !== false;
                return (
                  <ListItem key={column.field} disablePadding>
                    <ListItemButton
                      onClick={() => toggleFieldVisibility(column.field)}
                      disabled={column.hideable === false}
                    >
                      <ListItemIcon>
                        {isVisible ? (
                          <CheckBox color="primary" />
                        ) : (
                          <CheckBoxOutlineBlank />
                        )}
                      </ListItemIcon>
                      <ListItemText>
                        {column.headerName || column.field}
                      </ListItemText>
                    </ListItemButton>
                  </ListItem>
                );
              })}
            </List>
          </Paper>
        </ClickAwayListener>
      </Popper>
    </Fragment>
  );
}
