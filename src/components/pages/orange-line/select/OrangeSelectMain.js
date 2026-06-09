import { Stack } from "@mui/material";
import SelectCard from "./SelectCard";
import ViewSeqsDataGrid from "./ViewSeqsDataGrid";

export default function OrangeSelectMain() {
  return (
    <Stack gap={2} py={2}>
      <SelectCard />
      <ViewSeqsDataGrid />
    </Stack>
  );
}
