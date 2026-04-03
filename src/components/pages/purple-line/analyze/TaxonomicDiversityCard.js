import React, { useState, Fragment } from "react";
import ContentCard from "../ContentCard";
import { Stack } from "@mui/material";
import { InfoBody, InfoHeader } from "components/pages/InfoDrawer";
import { useGetProjectQuery, selectIsProjectOwner } from "features/api/apiSlice.ts";
import { useAppDispatch } from "app/hooks.ts";
import Qiime2ResultsDialog from "../Qiime2ResultsDialog";
import Qiime2Selector from "../Qiime2Selector";

export default function TaxonomicDiversityCard() {
  const { data } = useGetProjectQuery();
  const hasFinishedCoremetricsJob = !!data?.coremetrics?.jobs?.some(
    job => job.status === "FINISHED"
  );
  if (!hasFinishedCoremetricsJob) {
    return;
  }
  return (
    <ContentCard
      title="Taxonomic Diversity"
      content={<Content data={data} />}
      infoDrawer={{ title: "Taxonomic Diversity", body: <InfoDrawer /> }}
    />
  );
}

function Content({data}) {
  const [open, setOpen] = useState(false);
  const [openJobIndex, setOpenJobIndex] = useState(null);
  const [openResultType, setOpenResultType] = useState("Taxonomic Diversity Taxonomy");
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
          jobType="taxonomicdiversity"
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
        <InfoHeader>Taxonomic Diversity</InfoHeader>
        <InfoBody>
          You will have taxonomic diversity results based on your core metrics job(s).
          <br />
          <br />
          You can explore the microbial composition of the
          samples in the context of the sample metadata:
          <ul>
            <li>Taxonomic Diversity is the taxonomic composition of the samples.</li>
          </ul>
        </InfoBody>
      </Stack>
    </Fragment>
  );
}
