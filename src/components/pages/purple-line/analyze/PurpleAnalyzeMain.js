import { Stack } from "@mui/material";
import CoreMetricsCard from "./CoreMetricsCard";
import DifferentialCard from "./DifferentialCard";

export default function PurpleAnalyzeMain() {
  return (
    <Stack gap={2} py={2}>
      <CoreMetricsCard />
      <DifferentialCard />
    </Stack>
  );
}
