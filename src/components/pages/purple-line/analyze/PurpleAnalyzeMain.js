import { Stack } from "@mui/material";
import CoreMetricsCard from "./CoreMetricsCard";
import AlphaDiversityCard from "./AlphaDiversityCard";
import BetaDiversityCard from "./BetaDiversityCard";
import TaxonomicDiversityCard from "./TaxonomicDiversityCard";
import DifferentialCard from "./DifferentialCard";

export default function PurpleAnalyzeMain() {
  return (
    <Stack gap={2} py={2}>
      <CoreMetricsCard />
      <AlphaDiversityCard />
      <BetaDiversityCard />
      <TaxonomicDiversityCard />
      <DifferentialCard />
    </Stack>
  );
}
