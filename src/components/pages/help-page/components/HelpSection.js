import { Stack, Typography } from "@mui/material";

export function HelpSection({ title, children, id }) {
  return (
    <Stack gap={4} sx={{ mb: 1, mt: 3 }} {...(id ? { id } : {})}>
      {title && <Typography variant="h5" fontWeight={600} sx={{ color: "primary.main" }}>
        {title}
      </Typography>}
      <Stack gap={2}>{children}</Stack>
    </Stack>
  );
}
