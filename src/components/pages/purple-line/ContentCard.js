import {
  Card,
  CardContent,
  //CardHeader,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";
import { InfoDrawer } from "../InfoDrawer";
import { CheckCircleOutline, HourglassTop } from '@mui/icons-material';

export default function ContentCard(props) {
  const { title, subtitle, iconType, content, infoDrawer } = props;
  const iconMap = {
    "running": <HourglassTop />,
    "finished": <CheckCircleOutline />,
    "not-started": "",
  }
  return (
    <Stack sx={{}}>
      <Card
        sx={{
          boxShadow: "none",
          justifyContent: "start",
          textAlign: "start",
          alignContent: "end",
        }}
      >
        <Stack sx={{ flexWrap: "wrap", px: 2, pt: 2 }}>
          <Stack direction={"row"} justifyContent="space-between" sx={{}}>
            <Typography variant="h6">{title} {iconMap[iconType]}</Typography>
            {infoDrawer && (
              <InfoDrawer title={infoDrawer.title || ""}>
                {infoDrawer.body || ""}
              </InfoDrawer>
            )}
          </Stack>
          {subtitle && (
            <Typography
              variant="subtitle1"
              sx={{ color: "text.primary" }}
              textAlign={"start"}
            >
              {subtitle}
            </Typography>
          )}
        </Stack>
        <CardContent>{content}</CardContent>
      </Card>
    </Stack>
  );
}
