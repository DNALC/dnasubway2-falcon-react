import React, { useEffect, useState, Fragment } from "react";
import ContentCard from "../ContentCard";
import { Box, Button, CircularProgress, MenuItem, Stack, TextField } from "@mui/material";
import { useGetUbiomeClassifiersQuery, useCoremetricsMutation } from "features/api/purpleSlice.ts";
import SelectLabel from "components/pages/BlueLine/components/SelectLabel";
import Select from "react-select";
import { InfoBody, InfoHeader } from "components/pages/InfoDrawer";
import { selectProjectId, useGetProjectQuery, selectIsProjectOwner } from "features/api/apiSlice.ts";
import { useAppDispatch } from "app/hooks.ts";
import { showSnackbar } from "features/api/snackbarActions";
import Qiime2ResultsDialog from "../Qiime2ResultsDialog";
import Qiime2Selector from "../Qiime2Selector";

export default function BetaDiversityCard() {
  const { data } = useGetProjectQuery();
  const hasFinishedCoremetricsJob = !!data?.coremetrics?.jobs?.some(
    job => job.status === "FINISHED"
  );
  if (!hasFinishedCoremetricsJob) {
    return;
  }
  return (
    <ContentCard
      title="Beta Diversity"
      content={<Content data={data} />}
      infoDrawer={{ title: "Beta Diversity", body: <InfoDrawer /> }}
    />
  );
}

function Content({data}) {
  const pid = selectProjectId() || "";
  const [open, setOpen] = useState(false);
  const [openJobIndex, setOpenJobIndex] = useState(null);
  const [openResultType, setOpenResultType] = useState("Bray Curtis Distance Emperor");
  const [selectedResults, setSelectedResults] = useState({});
  const coremetricsData = data?.coremetrics;
  const isRunning = coremetricsData && Object.keys(coremetricsData).length > 0 && coremetricsData?.running;
  const dispatch = useAppDispatch();
  const isProjectOwner = selectIsProjectOwner();
  const handleClose = () => {
    setOpen(false);
    setOpenJobIndex(null);
    setOpenResultType(null);
    setSelectedResults({});
  };
  return (
    <Stack gap={2}>
        {/* Show dialog if opened */}
        {open && (
          <Qiime2ResultsDialog
            open={open}
            jobType="coremetrics"
            jobIndex={openJobIndex ?? 0}
            resultType={openResultType}
            listView
            onClose={handleClose}
          />
        )}
        {/* Existing finished jobs dropdowns */}
        <Qiime2Selector
          jobName="cm"
          jobType="betadiversity"
          data={coremetricsData}
          selectedResults={selectedResults}
          setSelectedResults={setSelectedResults}
          setOpen={setOpen}
          setOpenJobIndex={setOpenJobIndex}
          setOpenResultType={setOpenResultType}
        />
    </Stack>
  );
}

function InfoDrawer() {
  return (
    <Fragment>
      <Stack gap={2}>
        <InfoHeader>Beta Diversity</InfoHeader>
        <InfoBody>
          You may have beta diversity results based on your core metrics job(s).
          <br />
          <br />
          You can explore the microbial composition of the samples in the context of the sample metadata. This includes via Emperor to explore principal coordinates (PCoA) plots in the context of sample metadata and via Bioenv to find the subsets of variables in metadata whose Euclidean distances are maximally rank-correlated with distance matrix:
          <ul>
            <li>Bray-Curtis Distance is a quantitative measure of community dissimilarity.</li>
            <li>Jaccard Distance is a qualitative measure of community dissimilarity.</li>
            <li>Unweighted UniFrac Distance is a qualitative measure of community dissimilarity that incorporates phylogenetic relationships between the features.</li>
            <li>Weighted UniFrac Distance is a quantitative measure of community dissimilarity that incorporates phylogenetic relationships between the features.</li>
          </ul>
        </InfoBody>
      </Stack>
    </Fragment>
  );
}
