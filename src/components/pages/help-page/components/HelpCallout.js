import React from "react";
import { Paper, Stack, Typography } from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";

const VARIANT_CONFIG = {
  concept: {
    icon: InfoOutlinedIcon,
    label: "Concept",
    color: "info",
  },
  note: {
    icon: DescriptionOutlinedIcon,
    label: "Note",
    color: "secondary",
  },
  tip: {
    icon: LightbulbOutlinedIcon,
    label: "Tip",
    color: "warning",
  },
};

export function HelpCallout({
  variant = "concept",
  title,
  children,
  id,
}) {
  const config = VARIANT_CONFIG[variant] || VARIANT_CONFIG.concept;

  const Icon = config.icon;
  const color = config.color;

  return (
    <Paper
      {...(id ? { id } : {})}
      variant="outlined"
      sx={{
        p: 1.25,
        mt: 0.625,
        borderRadius: 2,

        // soft tinted background
        bgcolor: `${color}.50`,

        // colored accent border
        borderLeft: "3px solid",
        borderColor: `${color}.main`,
      }}
    >
      <Stack gap={1}>
        <Stack direction="row" gap={1} alignItems="center">
          <Icon sx={{ color: `${color}.main` }} />

          <Typography
            variant="subtitle1"
            fontWeight={600}
            sx={{ color: `${color}.dark` }}
          >
            {title || config.label}
          </Typography>
        </Stack>

        {children}
      </Stack>
    </Paper>
  );
}
