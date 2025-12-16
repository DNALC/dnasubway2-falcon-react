import React from "react";
import {
  Box,
  Button,
  Modal,
  Typography,
  CircularProgress,
  IconButton,
  Divider,
} from "@mui/material";
import { Close } from "@mui/icons-material";
import { useJobInfoQuery, useStopJobMutation } from "features/api/purpleSlice.ts";
import { selectIsProjectOwner } from "features/api/apiSlice.ts";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "70%",
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  borderRadius: 3,
  maxHeight: "80vh",
  overflowY: "auto",
};

export default function JobDetailsModal({ open, onClose, jid }) {
  const dispatch = useAppDispatch();
  const [job, setJob] = React.useState(null);
  const isProjectOwner = selectIsProjectOwner();
  const [stopJob] = useStopJobMutation();

  const handleStopJob = async () => {
    try {
      await stopJob({ jid }).unwrap();
      dispatch(showSnackbar("Job stopped successfully", "success"));
    } catch (err) {
      dispatch(showSnackbar(err?.data?.error || "Failed to stop job", "error"));
    }
  };

  const { data: jobData, isLoading, error } = useJobInfoQuery(jid, {
    skip: !open || !jid,
  });

  React.useEffect(() => {
    setJob(jobData ?? null);
  }, [jobData, open]);

  React.useEffect(() => {
    if (!open) {
      setJob(null);
    }
  }, [open]);

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={modalStyle}>
        {/* Header */}
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h5" fontWeight={700}>
            Job Details
          </Typography>
          <IconButton onClick={onClose}>
            <Close />
          </IconButton>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* States */}
        {(isLoading || (!job && !error)) && (
          <Box textAlign="center" my={4}>
            <CircularProgress />
          </Box>
        )}

        {error && (
          <Typography color="error">
            Failed to load job details.
          </Typography>
        )}

        {!isLoading && job && (
          <Box>
            {/* Basic Info */}
            <Typography variant="h6" sx={{ mb: 1 }}>
              Summary
            </Typography>

            <Box sx={{ mb: 2 }}>
              <Typography><strong>UUID:</strong> {job.uuid}</Typography>
              <Typography><strong>Name:</strong> {job.name}</Typography>
              <Typography><strong>Status:</strong> {job.status}</Typography>
              <Typography><strong>Owner:</strong> {job.owner}</Typography>
              <Typography><strong>Tenant:</strong> {job.tenant}</Typography>
              <Typography><strong>App:</strong> {job.appId} ({job.appVersion})</Typography>
              <Typography><strong>Created:</strong> {job.created}</Typography>
              <Typography><strong>Last Updated:</strong> {job.lastUpdated}</Typography>
              <Typography><strong>Last Message:</strong> {job.lastMessage}</Typography>
            </Box>

            {!["CANCELLED", "STOPPED", "FINISHED", "FAILED"].includes(job.status) && isProjectOwner && (
              <Box sx={{ mt: 2 }}>
                <Button
                  style={{
                    backgroundColor: "#d32f2f",
                    color: "white",
                    border: "none",
                    padding: "8px 16px",
                    borderRadius: 4,
                    cursor: "pointer",
                  }}
                  onClick={handleStopJob}
                >
                  Stop Job
                </Button>
              </Box>
            )}

            <Divider sx={{ my: 2 }} />

            {/* File Inputs */}
            <Typography variant="h6" sx={{ mb: 1 }}>
              File Inputs
            </Typography>

            <div style={{ background: "#111", color: "#0f0", padding: 12, borderRadius: 8 }}>
            {JSON.parse(job.fileInputs || "[]").map((f, i, arr) => (
              <span key={i}>
                <a style={{ color: "inherit" }} href={f.sourceUrl}>
                  {f.name}
                </a>
                {i < arr.length - 1 && ", "}
              </span>
            ))}
            </div>

            <Divider sx={{ my: 2 }} />

            {/* Parameter Set */}
            <Typography variant="h6" sx={{ mb: 1 }}>
              Parameter Set
            </Typography>

            <pre style={{ background: "#111", color: "#0f0", padding: 12, borderRadius: 8 }}>
              {(() => {
                const params = JSON.parse(job.parameterSet || "{}");
                const envs = params.envVariables || [];

                return envs
                  .filter(e => !e.key?.startsWith("_"))
                  .map(e => `${e.key}: ${e.value}`)
                  .join("\n");
              })()}
            </pre>
          </Box>
        )}
      </Box>
    </Modal>
  );
}
