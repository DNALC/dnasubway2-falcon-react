import { Fragment } from "react";
import AppBarMui from "../AppBarMui";
import { Stack, Typography, Divider } from "@mui/material";
import { Intro } from "./sections/Intro";
import Devices from "./sections/Devices";
import Accounts from "./sections/Accounts";
import { BlueLine } from "./sections/BlueLine";

export default function HelpMain() {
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
            DNA Subway Usage Guide
          </Typography>
          <Typography variant="subtitle1">
            Find guides to DNA Subway processes and tools.
          </Typography>
        </Stack>

        <Divider />

        <Intro />
        <Devices />
        <Accounts />
        <BlueLine />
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
