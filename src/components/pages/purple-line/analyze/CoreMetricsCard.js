import ContentCard from "../ContentCard";
import { Box, Button, Stack } from "@mui/material";

export default function CoreMetricsCard() {
  return <ContentCard title="Core Metrics" content={<Content />} />;
}

function Content() {
  return (
    <Stack gap={2}>
      <Box>
        <Button>Core Metrics</Button>
      </Box>
    </Stack>
  );
}
