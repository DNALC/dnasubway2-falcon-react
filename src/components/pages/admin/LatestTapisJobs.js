/**
 * LatestTapisJobs component displays the latest Tapis jobs for superusers.
 *
 * @component
 * @returns {JSX.Element} The rendered tapis jobs UI.
 */
import React, { Fragment, useState, useCallback } from "react";
import {
  Button,
  Divider,
  Link,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { api, useLatestJobsQuery } from "features/api/apiSlice.ts";
import { offWhite } from "../BlueLine/components/Colors";
import JobDetailsModal from "../purple-line/JobDetailsModal";
import { useSearchParams } from "react-router-dom";
import AppBarMui from "../AppBarMui";

export default function LatestTapisJobs() {
  const [jobDetailsOpen, setJobDetailsOpen] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const { data, refetch } = useLatestJobsQuery();
  const jobs = data?.jobs || [];

  const [searchParams, setSearchParams] = useSearchParams();

  const updateQuery = useCallback(
    (key, value) => {
      const params = new URLSearchParams(searchParams);
      params.set(key, value);
      setSearchParams(params);
      refetch();
    },
    [searchParams, setSearchParams, refetch]
  );

  const removeQuery = useCallback(
    (key) => {
      const params = new URLSearchParams(searchParams);
      if (params.has(key)) {
        params.delete(key);
        setSearchParams(params);
        refetch();
      }
    },
    [searchParams, setSearchParams, refetch]
  );

  const { superuser } = api?.endpoints?.getProfile?.useQueryState().data || {};
  const isSmall = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  const activeQueries = ["username", "project_id", "status", "task"].filter((key) =>
    searchParams.has(key)
  );

  if (!superuser) return null;

  return (
    <Fragment>
    <AppBarMui />
    <Stack
      gap={3}
      sx={{
        backgroundColor: offWhite,
        padding: 3,
        borderRadius: 2,
        maxWidth: "1000px",
        marginX: "auto",
        marginY: 2,
      }}
    >
      <Stack gap={1}>
        <Typography variant="h5" sx={{ fontWeight: 500, color: "text.primary" }}>
          Latest Jobs
        </Typography>
        <Typography variant="body1">View the latest Tapis jobs</Typography>
      </Stack>

      <Divider />

      {activeQueries.length > 0 && (
        <Stack direction="row" gap={1} flexWrap="wrap" mb={2}>
          {activeQueries.map((key) => (
            <Button
              key={key}
              size="small"
              variant="outlined"
              sx={{textTransform: "capitalize"}}
              onClick={() => removeQuery(key)}
            >
              Clear {key.replace("_", " ")}
            </Button>
          ))}
        </Stack>
      )}

      <TableContainer component={Paper}>
        <Table size={isSmall ? "small" : "medium"}>
          <TableHead>
            <TableRow>
              <TableCell>Username</TableCell>
              <TableCell>Project</TableCell>
              <TableCell>Task name</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {jobs.map((job) => (
              <TableRow key={job.jid}>
                <TableCell>
                  <Stack spacing={0.5}>
                    <Typography variant="body2">
                      <Link
                        component="button"
                        onClick={(e) => {
                          e.preventDefault();
                          updateQuery("username", job.username);
                        }}
                      >
                        {job.username}
                      </Link>
                    </Typography>
                    <Typography variant="body2">
                      <Link
                        href={`mailto:${job.email}?body=Hi ${job.first_name} ${job.last_name},`}
                      >
                        {job.first_name} {job.last_name}
                      </Link>
                    </Typography>
                  </Stack>
                </TableCell>
                <TableCell>
                  <Stack spacing={0.5}>
                    <Typography variant="body2">
                      <Link
                        href={`/pages/starter?pid=${job.project_id}`}
                      >
                        {job.project_id}
                      </Link>
                    </Typography>
                    <Typography variant="body2">
                      <Link
                        component="button"
                        onClick={(e) => {
                          e.preventDefault();
                          updateQuery("project_id", job.project_id);
                        }}
                      >
                        {job.project_name}
                      </Link>
                    </Typography>
                  </Stack>
                </TableCell>
                <TableCell>
                  <Link
                    component="button"
                    onClick={(e) => {
                      e.preventDefault();
                      updateQuery("task", job.task_name);
                    }}
                  >
                    {job.task_name}
                  </Link>
                </TableCell>
                <TableCell>
                  <Link
                    component="button"
                    onClick={(e) => {
                      e.preventDefault();
                      updateQuery("status", job.status);
                    }}
                  >
                    {job.status}
                  </Link>
                </TableCell>
                <TableCell>
                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() => {
                      setSelectedJobId(job.jid);
                      setJobDetailsOpen(true);
                    }}
                  >
                    Job Details
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <JobDetailsModal
        open={jobDetailsOpen}
        onClose={() => setJobDetailsOpen(false)}
        jid={selectedJobId}
      />
    </Stack>
    </Fragment>
  );
}

