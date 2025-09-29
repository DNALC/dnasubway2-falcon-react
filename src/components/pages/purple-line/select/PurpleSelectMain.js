import { Stack } from "@mui/material";
import MetadataCard from "./MetadataCard";
import SelectCard from "./SelectCard";
import ViewSeqsDataGrid from "./ViewSeqsDataGrid";

export default function PurpleSelectMain() {
  return (
    <Stack gap={2} py={2}>
      <SelectCard />
      <MetadataCard />
      <ViewSeqsDataGrid />
    </Stack>
  );
}
