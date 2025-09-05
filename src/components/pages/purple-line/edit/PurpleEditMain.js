import { Stack } from "@mui/material";
import DemultiplexCard from "./DemultiplexCard";
import TrimCard from "./TrimCard";
import RarefactionCard from "./RarefactionCard";

export default function PurpleEditMain() {
  return (
    <Stack gap={2} py={2}>
      <DemultiplexCard />
      <TrimCard />
      <RarefactionCard />
    </Stack>
  );
}
