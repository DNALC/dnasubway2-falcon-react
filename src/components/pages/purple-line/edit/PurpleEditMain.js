import { Stack } from "@mui/material";
import DemultiplexCard from "./DemultiplexCard";
import TrimCard from "./TrimCard";
import PronameImportCard from "./PronameImportCard";
import FilterCard from "./FilterCard";
import RefineCard from "./RefineCard";
import RarefactionCard from "./RarefactionCard";
import { selectSequencingType } from "features/api/apiSlice.ts";

export default function PurpleEditMain() {
  const seqType = selectSequencingType();
  return (
    <Stack gap={2} py={2}>
      {seqType === "nanopore" && <PronameImportCard />}
      {seqType === "nanopore" && <FilterCard />}
      {seqType === "nanopore" && <RefineCard />}
      {seqType !== "nanopore" && <DemultiplexCard />}
      {seqType !== "nanopore" && <TrimCard />}
      <RarefactionCard />
    </Stack>
  );
}
