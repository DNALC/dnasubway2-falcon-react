import React, { useState, Fragment } from "react";
import ContentCard from "../ContentCard";
import { Stack } from "@mui/material";
import { InfoBody, InfoHeader } from "components/pages/InfoDrawer";
import { useGetProjectQuery } from "features/api/apiSlice.ts";
import Qiime2ResultsDialog from "../Qiime2ResultsDialog";
import Qiime2Selector from "../Qiime2Selector";

export default function AlphaDiversityCard() {
  const { data } = useGetProjectQuery();
  const hasFinishedCoremetricsJob = !!data?.coremetrics?.jobs?.some(
    job => job.status === "FINISHED"
  );
  if (!hasFinishedCoremetricsJob) {
    return;
  }
  return (
    <ContentCard
      title="Alpha Diversity"
      content={<Content data={data} />}
      infoDrawer={{ title: "Alpha Diversity", body: <InfoDrawer /> }}
    />
  );
}

function Content({data}) {
  const [open, setOpen] = useState(false);
  const [openJobIndex, setOpenJobIndex] = useState(null);
  const [openResultType, setOpenResultType] = useState("Pielou's Evenness Correlation");
  const [selectedResults, setSelectedResults] = useState({});
  const coremetricsData = data?.coremetrics;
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
          jobType="alphadiversity"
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
        <InfoHeader>Alpha Diversity</InfoHeader>
        <InfoBody>
          If you had numerical metadata columns, you may have alpha diversity results based on your core metrics job(s).
          <br />
          <br />
          You can explore the microbial composition of the
          samples in the context of the sample metadata:
          <ul>
            <li>Pielou's Evenness is a measure of community evenness.</li>
            <li>Faith's Phylogenetic Diversity is a qualitiative measure of community richness that incorporates phylogenetic relationships between the features.</li>
            <li>Observed Features is a qualitative measure of community richness.</li>
            <li>Shannon’s diversity index is a a quantitative measure of community richness.</li>
          </ul>
        </InfoBody>
      </Stack>
    </Fragment>
  );
}
