import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  MenuItem,
  TextField,
} from "@mui/material";
//import { Stack, Typography } from "@mui/material";
import React, { useState } from "react";
//import { Children, Fragment } from "react";
import SavedSequences from "./SavedSequences";
import { Close, Search, RestartAlt } from "@mui/icons-material";
import { ButtonTooltip } from "components/pages/ButtonTooltip";
import {
  selectProjectId,
  selectProjectResult,
  useGetUserIdMutation,
  useDuplicateFileMutation,
} from "features/api/apiSlice.ts";
import { useAppDispatch, useAppSelector } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";

export default function ImportFilesDialog(props) {
  return <DialogContainer {...props} />;
}

/**
 * DialogContainer component renders a dialog for importing and duplicating sequence files into a project.
 *
 * Features:
 * - Displays a list of sequences for selection.
 * - Allows users to select sequences and add them to the current project.
 * - Handles duplication of selected sequences via an API mutation.
 * - Shows success or error notifications based on the operation result.
 * - Provides a close button to dismiss the dialog.
 *
 * @param {Object} props - Component props.
 * @param {function} props.onClose - Callback function to close the dialog.
 * @param {Object} [props.otherProps] - Additional props passed to the Dialog component.
 * @returns {JSX.Element} The rendered DialogContainer component.
 */
function DialogContainer(props) {
  //const {onClose, open, ...other}=props
  const { onClose, ...otherProps } = props;
  const pid = selectProjectId();
  const reduxUid = useAppSelector(
    (state) => selectProjectResult(state).data.user.uid
  );
  const [uid, setUid] = useState(reduxUid);
  //const uid = useAppSelector(selectProjectResult).data.user.uid;
  const [searchBy, setSearchBy] = useState("email");
  const [query, setQuery] = useState("");
  const [duplicate, { ...other }] = useDuplicateFileMutation();
  const [getUserId, { data, error, isLoading }] = useGetUserIdMutation();
  const dispatch = useAppDispatch();

  //const [selectionModel, setSelecteionModel]=useState([]);
  const [selectedIds, setSelectedIds] = useState([]);

  const handleDuplicateSequences = async () => {
    console.log(selectedIds);
    try {
      let resp;
      resp = await duplicate({ datafile_id: selectedIds, pid: pid }).unwrap();
      dispatch(
        showSnackbar("Saved sequence successfully added to project.", "success")
      );
    } catch (err) {
      console.error(err.data);
      const message = err.data.warnings[0]
        ? `${err.data.error} ${err.data.warnings[0]}`
        : err.data.error;
      dispatch(showSnackbar(message, "error"));
    }
  };

  const handleSearch = async () => {
    console.log(`Searching by ${searchBy}: ${query}`);
    const resp = await getUserId({ [searchBy]: query });
    if (resp.error) {
      dispatch(
        showSnackbar(resp.error?.data?.error || "Could not find user", "error")
      );
    }
    if (resp.data?.uid) {
      setUid(resp.data.uid);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSearch();
  };

  return (
    <Dialog
      {...props}
      closeAfterTransition={false}
      scroll="paper"
      maxWidth="md"
      fullWidth
      aria-labelledby="dialog-title"
    >
      <DialogTitle id="dialog-title">
        Sequence Collection
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
          }}
        >
          <Close></Close>
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <Box display="flex" gap={2} alignItems="center" sx={{ mt: 2 }}>
            <TextField
              select
              label="Search By"
              value={searchBy}
              onChange={(e) => setSearchBy(e.target.value)}
              sx={{ width: 150 }}
            >
              <MenuItem value="email">Email</MenuItem>
              <MenuItem value="username">Username</MenuItem>
            </TextField>

            <TextField
              label={`Enter ${searchBy}`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              sx={{ flex: 1 }}
            />

            <Button type="submit" variant="contained" startIcon={<Search />}>
              Search
            </Button>
            {uid !== reduxUid && (
              <Button
                variant="outlined"
                color="secondary"
                startIcon={<RestartAlt />}
                onClick={() => setUid(reduxUid)}
                sx={{ ml: 1, whiteSpace: "nowrap" }}
              >
                Reset
              </Button>
            )}
          </Box>
        </form>
        <DialogContentBox
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          pid={pid}
          uid={uid}
          other_user={uid !== reduxUid}
        ></DialogContentBox>
      </DialogContent>
      <DialogActions sx={{ px: 2, py: 2 }}>
        <ButtonTooltip
          enableConditions
          conditionTest={selectedIds.length > 0}
          onClick={handleDuplicateSequences}
          tooltipProps={{
            title: "Select sequences to add to project",
          }}
          buttonProps={{ variant: "contained" }}
        >
          Add to Project
        </ButtonTooltip>
        <Button onClick={onClose} variant="text">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}
function DialogContentBox(props) {
  return <SavedSequences {...props}></SavedSequences>;
}
