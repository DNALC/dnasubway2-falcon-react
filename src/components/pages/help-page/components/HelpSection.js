import { Divider, Stack, Typography } from "@mui/material";

export function HelpSection({ title, children }) {
  return (
    <Stack gap={4} sx={{ mb: 1 }}>
      <Typography variant="h5" fontWeight={600} sx={{ color: "primary.main" }}>
        {title}
      </Typography>
      <Stack gap={2}>{children}</Stack>
    </Stack>
  );
}
