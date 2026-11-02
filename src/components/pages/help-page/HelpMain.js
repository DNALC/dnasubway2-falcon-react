import { Fragment, useState } from "react";
import AppBarMui from "../AppBarMui";
import {
  Box,
  Stack,
  Typography,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { Intro } from "./sections/Intro";
import Devices from "./sections/Devices";
import Accounts from "./sections/Accounts";
import { BlueLine } from "./sections/BlueLine";
import { PurpleLine } from "./sections/PurpleLine";
import { Training } from "./sections/Training";
import { TableOfContents } from "./sections/TableOfContents";

export default function HelpMain() {
  const [lineType, setLineType] = useState(() =>
    window.location.hash.startsWith("#purple-line") ? "purple" : "blue"
  );
  const handleLineChange = (event) => {
    setLineType(event.target.value);
    // A hash from the previously selected line should not be left in the URL.
    window.history.replaceState(
      null,
      document.title,
      window.location.pathname + window.location.search
    );
  };
  return (
    <Fragment>
      <AppBarMui />

      <Stack
        gap={4}
        sx={{
          backgroundColor: "white",
          padding: 4,
          borderRadius: 2,
          maxWidth: "1300px",
          marginX: "auto",
          marginY: 4,
        }}
      >
        <Stack gap={1}>
          <Typography
            variant="h5"
            fontWeight={600}
            sx={{ color: "primary.main" }}
          >
            DNA Subway 2.0 - Help Documentation
          </Typography>
        </Stack>

        <Divider />
        {false &&
        <Stack
          direction={{ xs: "column", sm: "row" }}
          alignItems={{ xs: "stretch", sm: "center" }}
          justifyContent="space-between"
          gap={2}
        >
          <Box>
            <Typography variant="h6" fontWeight={600}>
              Workflow instructions
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Choose the DNA Subway line you are using. The general documentation remains available for every line.
            </Typography>
          </Box>
          <FormControl size="small" sx={{ minWidth: { xs: "100%", sm: 240 } }}>
            <InputLabel id="help-line-select-label">DNA Subway line</InputLabel>
            <Select
              labelId="help-line-select-label"
              id="help-line-select"
              value={lineType}
              label="DNA Subway line"
              onChange={handleLineChange}
            >
              <MenuItem value="blue">Blue Line</MenuItem>
              <MenuItem value="purple">Purple Line</MenuItem>
              <MenuItem value="orange" disabled>
                Orange Line (coming soon)
              </MenuItem>
            </Select>
          </FormControl>
        </Stack>
	}

        <Divider />

        <Box sx={{ display: "flex", gap: 4, minWidth: 0 }}>
          <TableOfContents lineType={lineType} />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Training />
            <Intro />
            <Devices />
            <Accounts />
            {lineType === "purple" ? <PurpleLine /> : <BlueLine />}
          </Box>
        </Box>
      </Stack>
    </Fragment>
  );
}

/**
 * Sections:
 * - Introduction
 * - Device Requirements
 * - Accounts
 *     - Guest Accounts
 *     - Registered Accounts
 *        ? - Enhanced Account Features
 *     - Password Recovery
 * -Blue Line
 *      - Glossary
 *      - Introduction
 *      - Create Project
 *      - Sanger Sequencing
 *         - Select
 *         - Edit
 *         - Analyze
 *      - Nanopore Sequencing
 *  *      - Select
 *         - Edit
 *        - Analyze
 *
 *      - Introduction
 */
