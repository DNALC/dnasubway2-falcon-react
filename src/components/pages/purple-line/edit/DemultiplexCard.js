import { useEffect, useState } from "react";
import { Box, Button, CircularProgress, Stack, TextField } from "@mui/material";
import ContentCard from "../ContentCard";
import { Fragment } from "react";
import { InfoBody, InfoHeader } from "components/pages/InfoDrawer";
import SelectLabel from "components/pages/BlueLine/components/SelectLabel";
import { useGetProjectQuery } from "features/api/apiSlice.ts";
import { useDemuxMutation } from "features/api/purpleSlice.ts";
import { showSnackbar } from "features/api/snackbarActions";
import { selectProjectId, selectIsProjectOwner} from "features/api/apiSlice.ts";
import { useAppDispatch } from "app/hooks.ts";
import Qiime2ResultsDialog from "../Qiime2ResultsDialog";
import { UnfinishedJobsAccordion} from "../Qiime2Selector";
import JobDetailsModal from "../JobDetailsModal";

export default function DemultiplexCard() {
  const [pollingInterval, setPollingInterval] = useState(0);
  const { data } = useGetProjectQuery(undefined, { pollingInterval: pollingInterval, skipPollingIfUnfocused: true });
  const demuxData = data?.demux;
  const isFinished = demuxData?.status === "FINISHED";
  const isRunning = Object.keys(demuxData).length > 0 && !["FINISHED", "CANCELLED", "FAILED", "STOPPED"].includes(demuxData.status);
  const iconType = isRunning ? "running" : isFinished ? "finished" : "not-started";
  return (
    <ContentCard
      title="Demultiplex"
      iconType={iconType}
      content={<Content data={data} demuxData={demuxData} isFinished={isFinished} isRunning={isRunning} pollingInterval={pollingInterval} setPollingInterval={setPollingInterval} />}
      infoDrawer={{ title: "Demultiplexing", body: <InfoDrawer /> }}
    />
  );
}
function Content({data, demuxData, isRunning, pollingInterval, setPollingInterval, isFinished}) {
  return (
    <Stack gap={2}>
      <Box>
        <NewJob data={data} demuxData={demuxData} isRunning={isRunning} pollingInterval={pollingInterval} setPollingInterval={setPollingInterval} isFinished={isFinished} />
      </Box>
    </Stack>
  );
}
function NewJob({data, demuxData, isRunning, pollingInterval, setPollingInterval, isFinished}) {
  const [randSamples, setRandSamples] = useState(1000);
  const [open, setOpen] = useState(false);
  const [jobDetailsOpen, setJobDetailsOpen] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [demux] = useDemuxMutation();
  const pid = selectProjectId() || "";
  const dispatch = useAppDispatch();
  const isProjectOwner = selectIsProjectOwner();
  const canRun = isProjectOwner && data?.metabarcoding && Object.keys(data?.metabarcoding).length > 0;
  const demuxRunningOrFailed = demuxData?.status && demuxData?.status !== "FINISHED" && demuxData?.status !== "STARTING";
  useEffect(() => {
    if (pollingInterval > 0 && !isRunning) {
      setPollingInterval(0);
    }
    if (pollingInterval === 0 && isRunning) {
      setPollingInterval(10000);
    }
  }, [isRunning, pollingInterval, setPollingInterval]);
  const handleChange = (e) => {
    const value = Number(e.target.value);
    setRandSamples(value);
  };
  const handleDemux = async () => {
    try {
      await demux({ pid: pid, randSamples: randSamples }).unwrap();
      dispatch(showSnackbar("Demux job submitted.", "success"));
      setPollingInterval(10000);
    } catch (err) {
      dispatch(
        showSnackbar(err?.data?.error || "An error has occurred. Please try again.", "error")
      );
    }
  };
  return (
    <Stack gap={2}>
      {isFinished ? (
        <>
          <Box display="flex" flexDirection={{ xs: "column", sm: "row" }} gap={1}>
            <Box>
              <Button size="small" variant="outlined" onClick={() => setOpen(true)}>
                View Demultiplexing Summary
              </Button>
            </Box>
            <Box>
              <Button
                size="small"
                variant="outlined"
                onClick={() => {
                  setSelectedJobId(demuxData.id);
                  setJobDetailsOpen(true);
                }}
              >
                Job Details
              </Button>
            </Box>
          </Box>
          {open && (
            <Qiime2ResultsDialog
              jobType="demux"
              resultType="summary"
              open={open}
              onClose={() => setOpen(false)}
              listView
            />
          )}
          <JobDetailsModal
            open={jobDetailsOpen}
            onClose={() => setJobDetailsOpen(false)}
            jid={selectedJobId}
          />
        </>
      ) : (
        <>
      <Stack>
        {demuxRunningOrFailed && (
          <UnfinishedJobsAccordion unfinishedJobs={[demuxData]} jobName={'demux'} setSelectedJobId={setSelectedJobId} setJobDetailsOpen={setJobDetailsOpen} />
        )}
        {canRun && (<><SelectLabel>
          Enter the number of random sequences to sample for quality control
          (1000 is recommended)
        </SelectLabel>

        <Box maxWidth={"200px"}>
          <TextField
            label=""
            variant="standard"
            fullWidth={false}
            slots={{ inputLabel: SelectLabel }}
            slotProps={{ input: { min: 0 }, inputLabel: { shrink: true } }}
            defaultValue={1000}
            onChange={handleChange}
          />
        </Box></>)}
        <JobDetailsModal
          open={jobDetailsOpen}
          onClose={() => setJobDetailsOpen(false)}
          jid={selectedJobId}
        />
      </Stack>
      {isRunning && (
        <CircularProgress size={24} />
      )}
      {!isRunning && canRun && (<Box>
        <Button onClick={handleDemux}>Submit Job</Button>
      </Box>)}
      {!isRunning && isProjectOwner && !canRun && (
        'You must add sequencing files to run demultiplexing.'
      )}
      {!isRunning && !isProjectOwner && (
        'Job not yet run.'
      )}
        </>
      )}
    </Stack>
  );
}

function InfoDrawer() {
  return (
    <Fragment>
      <Stack gap={2}>
        <InfoHeader>Demultiplexing</InfoHeader>
        <InfoBody>
          At this step, reads will be grouped according to the sample metadata.
          This includes separating reads according to their index sequences if
          this was not done prior to running the Purple Line. For demultiplexing
          based on index sequences, the index sequences must be defined in the
          metadata file. For sequences that were demultiplexed outside the
          Purple Line (with sequence files for each sample), this step maps
          sample information to sequence files. Sequence quality is also checked
          at this point. In 'Random sequences to sample for QC', enter a value
          (1000 is recommended), then click Demux reads to demultiplex your
          sample reads. When demultiplexing is complete, a file (.qzv) will be
          generated that summarizes data about your samples and sequence
          quality. Click the Demultiplexing Summary link to view a sequence
          counts and a visualization of sequence quality for the sampled
          sequences.
        </InfoBody>
        <InfoBody>
          Sequence quality is also checked at this point. In 'Random sequences
          to sample for QC', enter a value (1000 is recommended), then click
          Demux reads to demultiplex your sample reads. When demultiplexing is
          complete, a file (.qzv) will be generated that summarizes data about
          your samples and sequence quality. Click the Demultiplexing Summary
          link to view a sequence counts and a visualization of sequence quality
          for the sampled sequences.
        </InfoBody>
        <InfoBody>
          <strong>Note:</strong>
          <br />
          Even if your files were previously demultiplexed (as will usually be
          the case with Illumina data) you must still complete this step to have
          your sequence files appropriately associated with metadata.
        </InfoBody>
      </Stack>
    </Fragment>
  );
}
