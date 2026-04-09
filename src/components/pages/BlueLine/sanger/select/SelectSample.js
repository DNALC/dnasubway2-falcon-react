import {
  Add,
  Check,
  Close,
  FormatListBulleted,
} from "@mui/icons-material";
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogContent,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { DataGridPro, useGridApiRef } from "@mui/x-data-grid-pro";
import { useAppDispatch } from "app/hooks.ts";
import { DrawerHeader } from "components/pages/user-dashboard/GridUserProjects/ProjectDrawer";
import {
  api,
  selectProjectId,
  useUploadReferenceSetMutation,
} from "features/api/apiSlice.ts";
import {
  apiBlueLine,
  useUploadNanoSampleSetMutation,
} from "features/api/blueSlice.ts";
import { showSnackbar } from "features/api/snackbarActions";
import React, { Fragment, useCallback, useEffect, useMemo, useState } from "react";
import { blue } from "../../components/Colors";

function OverlayContainer(props) {
  const { children, anchor, onClose, open, ...other } = props;

  return (
    <Dialog
      {...other}
      open={open}
      closeAfterTransition={false}
      onClose={onClose}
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
      {children}
    </Dialog>
  );
}

function OverlayContent(props) {
  return (
    <Fragment>
      <DialogContent>
        <SampleSetGrid></SampleSetGrid>
      </DialogContent>
    </Fragment>
  );
}

/**
 * SampleOverlay is a React component that renders a button labeled "Sample Sets".
 * When clicked, it opens an overlay containing a header and content area for adding sample sets to the project.
 * The overlay can be closed by clicking the close icon.
 *
 * @component
 * @returns {JSX.Element} The rendered SampleOverlay component.
 */
export default function SampleOverlay() {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const dispatch = useAppDispatch();
  const type =
    api.endpoints.getProject.useQueryState().data?.projectInfo?.sequencingType;

  useEffect(() => {
    if (type === "sanger")
      dispatch(api.util.prefetch("getSamples", undefined, { force: true }));
    else if (type === "nanopore")
      dispatch(api.util.prefetch("getNanoSamples", undefined, { force: true }));
  }, [type, dispatch]);
  return (
    <Fragment>
      <Button
        variant="contained"
        onClick={handleOpen}
        sx={{ textWrap: "nowrap" }}
        startIcon={<FormatListBulleted />}
      >
        Sample Sets
      </Button>
      <OverlayContainer open={open} onClose={handleClose}>
        <DrawerHeader>
          <Stack
            direction={"row"}
            sx={{ justifyContent: "space-between", width: "100%" }}
          >
            <Typography variant="h6" id="dialog-title">
              Add Sample Sets
            </Typography>
            <IconButton aria-label="close" onClick={handleClose}>
              <Close />
            </IconButton>
          </Stack>
        </DrawerHeader>
        <OverlayContent></OverlayContent>
      </OverlayContainer>
    </Fragment>
  );
}

function SampleSetGrid() {
  const type =
    api.endpoints.getProject.useQueryState().data?.projectInfo?.sequencingType;
  const sangerSamples = apiBlueLine.endpoints.getSamples.useQueryState().data;
  const nanoSamples = apiBlueLine.endpoints.getNanoSamples.useQueryState().data;
  const sangerSeqs =
    apiBlueLine.endpoints.getProject.useQueryState().data?.sequences;
  const nanoSeqs =
    apiBlueLine.endpoints.getProject.useQueryState().data?.nanopore;
  const pid = selectProjectId();
  const data = useMemo(
    () => ({
      sanger: sangerSamples,
      nanopore: nanoSamples,
    }),
    [sangerSamples, nanoSamples]
  );
  const [typeList, setTypeList] = useState([]);
  console.log(sangerSamples, nanoSamples);
  useEffect(() => {
    console.log("useEffect dependencies:", {
      type,
      sangerSamples,
      nanoSamples,
      sangerSeqs,
      nanoSeqs,
      data,
    });
    if (
      (type === "sanger" && sangerSamples && sangerSeqs) ||
      (type === "nanopore" && nanoSamples && nanoSeqs)
    ) {
      const value = Object.entries(data[type] || [])
        .map(([key, value]) => {
          const child = value.map((value) => ({ ...value, type: key }));
          return child;
        })
        .flat()
        .map((item) => {
          let inProject;
          if (type === "sanger") {
            inProject = sangerSeqs.some(
              (seq) => seq.source === "sample" && seq.source_origin === item.id
            );
          } else if (type === "nanopore") {
            inProject = nanoSeqs.some(
              (seq) =>
                seq.sample_set === true && seq.sample_set_name === item.name
            );
          }
          return {
            ...item,
            inProject: inProject,
          };
        });
      setTypeList(value);
    }
  }, [data, type, sangerSamples, nanoSamples, sangerSeqs, nanoSeqs]);
  const [uploadSanger] = useUploadReferenceSetMutation();
  const [uploadNanopore] = useUploadNanoSampleSetMutation();
  const dispatch = useAppDispatch();
  const apiRef = useGridApiRef();
  const ListViewCell = useCallback((params) => {
    const handleAdd = async (id) => {
      try {
        type === "sanger"
          ? (await uploadSanger({
              pid: pid,
              reference_id: [],
              sample_id: [id],
            }).unwrap())
          : (await uploadNanopore({ pid: pid, set_id: [id] }).unwrap());
        dispatch(showSnackbar("Sample set uploaded successfully.", "success"));
      } catch (err) {
        dispatch(showSnackbar("Error uploading sample set.", "error"));
        console.error(err);
      }
    };
    return (
      <Stack
        direction={"row"}
        sx={{ alignItems: "center", height: "100%" }}
        gap={1}
      >
        <IconButton
          onClick={() => handleAdd(params.row.id)}
          disabled={params.row.inProject}
          aria-label={
            params.row.inProject
              ? "added to project"
              : "add sample set to project"
          }
        >
          {params.row.inProject ? (
            <Check color="success" />
          ) : (
            <Add sx={{ fill: blue }} />
          )}
        </IconButton>
        <Stack direction={"row-reverse"} gap={1}>
          <Typography>{params.row.name}</Typography>
          <Box>
            <Chip label={params.row.type} size="small"></Chip>
          </Box>
        </Stack>
      </Stack>
    );
  }, [uploadNanopore, uploadSanger, dispatch, pid, type])
  const columns = useMemo(() => [
    {
      field: "id",
      flex: 1,
      renderCell: ListViewCell,
    },
    {
      field: "type",
    },
  ], [ListViewCell]);

  const listColDef = {
    field: "listColumn",
    renderCell: ListViewCell,
  };
  return (
    <Box
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        height: "400px",
      }}
    >
      <DataGridPro
        columns={columns}
        apiRef={apiRef}
        rows={typeList || []}
        hideFooter
        getRowHeight={() => "auto"}
        rowSelection={false}
        listView={true}
        listViewColumn={listColDef}
      ></DataGridPro>
    </Box>
  );
}
