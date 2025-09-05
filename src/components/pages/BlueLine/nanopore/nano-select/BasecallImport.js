import { Close } from "@mui/icons-material";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import {
  DataGridPro,
  gridClasses,
  useGridApiRef,
  gridRowSelectionManagerSelector,
  createRowSelectionManager,
} from "@mui/x-data-grid-pro";
import { useAppDispatch } from "app/hooks.ts";
import { formatDate } from "components/pages/user-dashboard/GridUserProjects/DateFormatter";
import {
  api,
  useBasecallingJobsQuery,
  useUploadBasecallOutputMutation,
} from "features/api/apiSlice.ts";
import { showSnackbar } from "features/api/snackbarActions";
import React, { Fragment, useMemo } from "react";

export default function BasecallImport() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const isBelowMd = useMediaQuery((theme) => theme.breakpoints.down("md"));
  const [uploadBasecall, { ...other }] = useUploadBasecallOutputMutation();
  const dispatch = useAppDispatch();
  const pid = api?.endpoints?.getProject?.useQueryState()?.data?.id;
  const [selectedIds, setSelectedIds] = React.useState([]);
  const access =
    api?.endpoints?.getProfile?.useQueryState()?.data?.elevated_access || false;
  const { data: basecallData, isLoading } = useBasecallingJobsQuery();

  const handleUpload = async (selectedIds) => {
    const sequenceIds = [...selectedIds].map((id) => {
      const item = basecallData.find((entry) => entry.id === id);
      return item?.sequence_ids;
    });
    try {
      let resp;
      resp = await uploadBasecall({
        seq_ids: sequenceIds.flat(Infinity),
        pid: pid,
      });
      dispatch(
        showSnackbar(
          "Basecalled sequences successfully added to project.",
          "success"
        )
      );
    } catch (err) {
      dispatch(showSnackbar(err.data.error, "error"));
    }
  };
  return (
    <Fragment>
      {access && <Button onClick={handleOpen}>Basecall Results</Button>}
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
        fullScreen={isBelowMd}
        closeAfterTransition={false}
        scroll="paper"
        aria-labelledby="dialog-title"
        slotProps={{
          paper: {
            sx: {
              height: "90vh",
              maxHeight: "600px",
            },
          },
        }}
      >
        <DialogTitle id="dialog-title">
          Basecall Results
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{
              position: "absolute",
              right: 8,
              top: 8,
            }}
          >
            <Close></Close>
          </IconButton>
        </DialogTitle>

        <BasecallOverlay setSelectedIds={setSelectedIds} />

        <DialogActions sx={{ px: 2, py: 2 }}>
          <Button onClick={() => handleUpload(selectedIds)}>
            Add to Project
          </Button>
          <Button onClick={handleClose} variant={"text"}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Fragment>
  );
}
function getRows(basecallData) {
  const rows = basecallData
    ?.map((item) => ({
      id: item.id,
      name: item.output_name,
      status: item.status,
      date: item.created_at ? formatDate(item.created_at) : "N/A",
    }))
    .filter((item) => item.status === "FINISHED");
  return rows;
}
const useGridRows = (basecallData) => {
  return useMemo(() => getRows(basecallData), [basecallData]);
};
function BasecallOverlay(props) {
  const { setSelectedIds } = props;
  const { data: basecallData, isLoading } =
    api.endpoints.basecallingJobs.useQueryState();
  const apiRef = useGridApiRef();
  const columns = useMemo(
    () => [
      {
        field: "id",
        headerName: "Basecall Results",
        flex: 1,
        renderCell: (params) => <CustomCell {...params} />,
      },
      {
        field: "name",
        headerName: "Name",
        minWidth: 150,
      },
      {
        field: "date",
        headerName: "Date",
        minWidth: 130,
      },
      {
        field: "status",
        headerName: "Status",
        minWidth: 100,
      },
    ],
    []
  );

  return (
    <DialogContent>
      <Box sx={{ width: "100%", minWidth: "300px" }}>
        <DataGridPro
          apiRef={apiRef}
          rows={useGridRows(basecallData) || []}
          loading={isLoading}
          columns={columns}
          onRowSelectionModelChange={(newRowSelectionModel) => {
            setSelectedIds(newRowSelectionModel.ids);
          }}
          disableColumnMenu
          hideFooterRowCount
          hideFooterSelectedRowCount
          disableColumnResize
          checkboxSelection
          initialState={{
            columns: {
              columnVisibilityModel: {
                name: false,
                date: false,
                status: false,
              },
            },
            filter: {
              filterModel: {
                items: [],
                quickFilterExcludeHiddenColumns: false,
              },
            },
          }}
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
    </DialogContent>
  );
}

function CustomCell(props) {
  return (
    <Stack direction={"row"} justifyContent={"space-between"} width={"100%"}>
      <Stack>
        <Typography variant="body1">{props.row.name}</Typography>
        <Typography variant="caption">{props.row.date}</Typography>
      </Stack>
    </Stack>
  );
}
