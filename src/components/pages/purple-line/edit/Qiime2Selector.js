import { Accordion, AccordionDetails, AccordionSummary, Box, FormControl, InputLabel, MenuItem, Select, Typography } from "@mui/material";
import { ExpandMore } from "@mui/icons-material";
import { selectReadType, selectMetadata } from "features/api/apiSlice.ts";
import { useAppSelector } from "app/hooks.ts";

export default function Qiime2Selector({
  jobName,
  data,
  selectedResults,
  setSelectedResults,
  setOpen,
  setOpenJobIndex,
  setOpenResultType,
}) {
  const jobs = data?.jobs?.filter((job) => job.status === "FINISHED") || [];

  const metadataInfo = useAppSelector(selectMetadata) || {};
  const readType = selectReadType();

  return (
    <>
      {jobs.map((job, index) => {
        const results = job.results || {};
        const availableResults = Object.keys(results).filter(
          (key) => results[key]
        );

        if (availableResults.length === 0) return null;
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
        };

        // Filter only the parameters that actually exist
        const existingParams = Object.entries(params).filter(
          ([, value]) => value !== undefined && value !== null
        );

        return (
          <Box
            key={job.id}
            sx={{ border: "1px solid #ccc", p: 2, borderRadius: 2, mb: 2 }}
          >
            <Typography variant="subtitle1" fontWeight={600}>
		{jobName}{job.id}
            </Typography>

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
          </Box>
        );
      })}
    </>
  );
}
