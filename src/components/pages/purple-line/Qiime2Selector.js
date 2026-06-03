import { Accordion, AccordionDetails, AccordionSummary, Box, Button, FormControl, InputLabel, MenuItem, Select, Typography } from "@mui/material";
import { ExpandMore } from "@mui/icons-material";
import { selectReadType, selectMetadata, selectIsProjectOwner } from "features/api/apiSlice.ts";
import { useAppDispatch, useAppSelector } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";
import { useSetJobPrimaryMutation } from "features/api/purpleSlice.ts";
import JobDetailsModal from "./JobDetailsModal";
import { useState } from "react";

export function UnfinishedJobsAccordion({ unfinishedJobs, jobName, setSelectedJobId, setJobDetailsOpen}) {
  if (!unfinishedJobs || unfinishedJobs.length === 0) return null;
  return (
    <Accordion sx={{ mt: 3 }}>
      <AccordionSummary expandIcon={<ExpandMore />}>
        <Typography sx={{ fontWeight: 600 }}>
          In-Progress and Failed Jobs
        </Typography>
      </AccordionSummary>

      <AccordionDetails>
        {unfinishedJobs.map((job) => (
          <Box
            key={job.id}
            sx={{
              border: "1px solid #ccc",
              p: 2,
              borderRadius: 2,
              mb: 2,
              backgroundColor: "#fafafa",
            }}
          >
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
            >
              <Typography fontWeight={600}>
                {jobName}{job.id} — {job.status}
              </Typography>

              <Button
                variant="outlined"
                size="small"
                onClick={() => {
                  setSelectedJobId(job.id);
                  setJobDetailsOpen(true);
                }}
              >
                Job Details
              </Button>
            </Box>
          </Box>
        ))}
      </AccordionDetails>
    </Accordion>
  );
}

export default function Qiime2Selector({
  jobName,
  jobType,
  data,
  selectedResults,
  setSelectedResults,
  setOpen,
  setOpenJobIndex,
  setOpenResultType,
}) {
  const dispatch = useAppDispatch();
  const jobs = data?.jobs?.filter((job) => job.status === "FINISHED") || [];
  const unfinishedJobs = data?.jobs?.filter((job) => job.status !== "STARTING" && job.status !== "FINISHED") || [];

  const metadataInfo = useAppSelector(selectMetadata) || {};
  const isProjectOwner = selectIsProjectOwner();
  const readType = selectReadType();
  const [setJobPrimary] = useSetJobPrimaryMutation();
  const [jobDetailsOpen, setJobDetailsOpen] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const handleSetPrimary = async (jobId) => {
    try {
      await setJobPrimary({ job_id: jobId }).unwrap();
      dispatch(showSnackbar("Marked job as primary", "success"));
    } catch (err) {
      dispatch(showSnackbar(err?.data?.error || "Failed to mark job as primary", "error"));
    }
  }
  const allowedIncludesByJobType = {
    alphadiversity: ["correlation.qzv", "group-significance.qzv", "raincloud.qzv"],
    betadiversity: ["bioenv.qzv", "emperor.qzv"],
    taxonomicdiversity: ["taxa-bar-plots.qzv", "taxonomy.qzv"],
  };
  const readableJobTypes = {
    alphadiversity: "Alpha Diversity",
    betadiversity: "Beta Diversity",
    taxonomicdiversity: "Taxonomic Diversity",
  }

  return (
    <>
      {jobs.map((job, index) => {
        if (jobType === "coremetrics") return null;
        const results = job.results || {};
        const availableResults = Object.keys(results).filter(key =>
          results[key] &&
          (
            !allowedIncludesByJobType[jobType] ||
            allowedIncludesByJobType[jobType].some(s => results[key].includes(s))
          )
        );
        let params = {};

        if (readType === "single") {
          params = {
            trimLeft: job?.trimLeft,
            truncLen: job?.truncLen,
          };
        }

        if (readType === "paired") {
          params = {
            trimLeftF: job?.trimLeftF,
            trimLeftR: job?.trimLeftR,
            truncLenF: job?.truncLenF,
            truncLenR: job?.truncLenR,
          };
        }

        params = {
          ...params,
          metadata: job?.metadata_file_id in metadataInfo && metadataInfo[job?.metadata_file_id].length > 0 ? metadataInfo[job?.metadata_file_id][0] : job?.metadata_file_id,
          trimJob: job?.dada2_job_id ? "trim" + job?.dada2_job_id : undefined,
          coreMetricsJob: job?.coremetrics_job_id ? "cm" + job?.coremetrics_job_id : undefined,
          minDepth: job?.minDepth,
          maxDepth: job?.maxDepth,
          sdepth: job?.sdepth,
          classifier: job?.classifier,
          formula: job?.formula,
          category: job?.category,
          taxalevel: job?.taxalevel,
          kit: job?.kit,
          hasDuplex: job?.has_duplex,
          trimAdapters: job?.trim_adapters,
          trimPrimers: job?.trim_primers,
          forwardPrimer: job?.trim_primers ? job?.forward_primer : null,
          reversePrimer: job?.trim_primers ? job?.reverse_primer : null,
          dataType: job?.data_type,
          filtMinLen: job?.filt_min_length,
          filtMaxLen: job?.filt_max_length,
          filtMinQual: job?.filt_min_qual,
          clusteringIdentity: job?.cluster_id,
          chimeraDB: job?.chimera_db,
          clusteringMethod: job?.clustering_method,
          minReadsPerCluster: job?.min_reads_per_cluster,
          medakaModel: job?.medaka_model,
        };

        // Filter only the parameters that actually exist
        const existingParams = Object.entries(params).filter(
          ([, value]) => value !== undefined && value !== null
        );

        if (availableResults.length === 0) {
          return (
            <Box
              key={job.id}
              sx={{ border: "1px solid #ccc", p: 2, borderRadius: 2, mb: 2 }}
            >
              <Box display="flex" alignItems="center" gap={1} justifyContent="space-between">
                <Typography variant="subtitle1" fontWeight={600}>
                  {jobName}{job.id}
                </Typography>
                {job?.primary === false && isProjectOwner && (
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => handleSetPrimary(job.id)}
                  >
                    Set as Primary
                  </Button>
                )}

                {job?.primary === true && (
                  <Typography variant="body2" color="success.main">
                    Primary Job
                  </Typography>
                )}
              </Box>

              {existingParams.length > 0 && (
                <Accordion sx={{ mt: 1 }} defaultExpanded={false}>
                  <AccordionSummary expandIcon={<ExpandMore />}>
                    <Typography sx={{ fontWeight: 500 }}>
                      Job Parameters
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    {existingParams.map(([key, value]) => (
                      <Typography
                        key={key}
                        sx={{ fontSize: "0.9rem", mb: 0.5 }}
                      >
                        <strong>{key}</strong>: {String(value)}
                      </Typography>
                    ))}
                  </AccordionDetails>
                </Accordion>
              )}
              <Box mt={2}>
                <Box display="flex" alignItems="center" gap={1}>
                  <Typography variant="body2" color="text.secondary">
                    No available results for {readableJobTypes[jobType] || 'this job'}
                  </Typography>
                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() => {
                      setSelectedJobId(job.id);
                      setJobDetailsOpen(true);
                    }}
                  >
                    Job Details
                  </Button>
                </Box>
              </Box>
            </Box>
          );
        }

        return (
          <Box
            key={job.id}
            sx={{ border: "1px solid #ccc", p: 2, borderRadius: 2, mb: 2 }}
          >
            <Box display="flex" alignItems="center" gap={1} justifyContent="space-between">
              <Typography variant="subtitle1" fontWeight={600}>
                {jobName}{job.id}
              </Typography>
              {job?.primary === false && isProjectOwner && (
              <Button
                variant="outlined"
                size="small"
                onClick={() => handleSetPrimary(job.id)}
              >
                Set as Primary
              </Button>
              )}

              {job?.primary === true && (
              <Typography variant="body2" color="success.main">
                Primary Job
              </Typography>
              )}
            </Box>

            {existingParams.length > 0 && (
              <Accordion sx={{ mt: 1 }} defaultExpanded={false}>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography sx={{ fontWeight: 500 }}>
                    Job Parameters
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  {existingParams.map(([key, value]) => (
                    <Typography
                      key={key}
                      sx={{ fontSize: "0.9rem", mb: 0.5 }}
                    >
                      <strong>{key}</strong>: {String(value)}
                    </Typography>
                  ))}
                </AccordionDetails>
              </Accordion>
            )}
            <Box display="flex" alignItems="center" gap={1}>
            <FormControl sx={{ mt: 1, minWidth: 200 }}>
              <InputLabel>View Result</InputLabel>
              <Select
                label="View Result"
                value={selectedResults[index] || ""}
                onChange={(e) => {
                  const val = e.target.value;

                  setSelectedResults((prev) => ({
                    ...prev,
                    [index]: val,
                  }));

                  setOpen(true);
                  setOpenJobIndex(index);
                  setOpenResultType(val);
                }}
              >
                {availableResults.map((resKey) => (
                  <MenuItem key={resKey} value={resKey}>
                    {resKey}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Button
              size="small"
              variant="outlined"
              onClick={() => {
                setSelectedJobId(job.id);
                setJobDetailsOpen(true);
              }}
            >
              Job Details
            </Button>
            </Box>
          </Box>
        );
      })}
      {!allowedIncludesByJobType[jobType] &&
        <UnfinishedJobsAccordion
          unfinishedJobs={unfinishedJobs}
          jobName={jobName}
          setSelectedJobId={setSelectedJobId}
          setJobDetailsOpen={setJobDetailsOpen}
        />
      }
      <JobDetailsModal
        open={jobDetailsOpen}
        onClose={() => setJobDetailsOpen(false)}
        jid={selectedJobId}
      />
    </>
  );
}
