import React, { Fragment } from "react";

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Stack,
  Typography,
} from "@mui/material";
import { ReactComponent as PIcon } from "./Icons/icon_Pair.svg";
import { SvgIcon } from "@mui/material";
import { ArrowForwardIos } from "@mui/icons-material";

import { textSecondary } from "./Colors";
import { InfoBody, InfoDrawer, InfoHeader } from "components/pages/InfoDrawer";
import { PairDataGrid } from "./PairDataGrid";

function PairIcon(props) {
  return (
    <SvgIcon {...props} inheritViewBox>
      <PIcon />
    </SvgIcon>
  );
}

/**
 * PairTab component for managing and displaying sequence pairing functionality.
 *
 * This component provides an interface for users to create pairs of sequences,
 * either manually or using an auto-pair feature. It displays information about
 * the pairing process and renders a data grid of sequences available for pairing.
 *
 * @component
 *
 * @returns {JSX.Element} The rendered PairTab component.
 */
const PairTab = () => {
  return (
    <Accordion disableGutters elevation={0} sx={{ py: 1, px: 0 }}>
      <AccordionSummary
        sx={{ px: { xs: 2, sm: 2, md: 3, lg: 3, xl: 3 } }}
        aria-controls="trim-panel-content"
        id="trim-panel-header"
        expandIcon={<ArrowForwardIos />}
      >
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          alignItems={"center"}
        >
          <Typography
            sx={{ marginBottom: 0 }}
            fontFamily={"poppins"}
            color="textPrimary"
            fontWeight={500}
            variant="h6"
          >
            <PairIcon sx={{ mr: 2 }}></PairIcon>Pair Sequences{" "}
          </Typography>

          {/* <ArrowForwardIos style={{transform: transform}}/> */}
        </Stack>
      </AccordionSummary>
      <AccordionDetails sx={{ px: 0 }}>
        <Box sx={{ px: { xs: 2, sm: 2, md: 3, lg: 3, xl: 3 } }}>
          <Stack style={{ flexWrap: "wrap", display: "flex" }}>
            <Stack direction={"row"} sx={{ justifyContent: "space-between" }}>
              <Typography textAlign={"start"} fontWeight={600} pt={1}>
                Create Pairs
              </Typography>

              <InfoDrawer title="Pairing">
                <PairingInfo />
              </InfoDrawer>
            </Stack>

            <Typography
              fontSize={".95em"}
              sx={{ color: textSecondary }}
              textAlign={"start"}
              pb={1}
            >
              To start creating pairs, select two sequences to pair or utilize
              the auto-pair feature. Once paired, a consensus sequence will be
              generated from the paired sequences.
            </Typography>
          </Stack>

          <PairDataGrid />
        </Box>
      </AccordionDetails>
    </Accordion>
  );
};
function PairingInfo() {
  return (
    <Fragment>
      <Stack gap={2}>
        <InfoHeader>Pairing</InfoHeader>
        <InfoBody>Description</InfoBody>
      </Stack>
    </Fragment>
  );
}
export default PairTab;
