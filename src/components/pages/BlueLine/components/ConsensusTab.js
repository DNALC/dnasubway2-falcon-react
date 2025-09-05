import React, { useContext, useState } from "react";
import ConsensusPicker from "./ConsensusPicker";
import { ReactComponent as ConsIcon } from "./Icons/icon_Consensus.svg";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Typography,
  Stack,
  SvgIcon,
} from "@mui/material";
import { ArrowForwardIos } from "@mui/icons-material";

function ConsensusIcon(props) {
  return (
    <SvgIcon {...props} inheritViewBox>
      <ConsIcon />
    </SvgIcon>
  );
}

/**
 * ConsensusTab component renders an accordion UI element for editing consensus.
 * It displays a summary with an icon and title, and expands to show the ConsensusPicker component.
 *
 * @component
 * @returns {JSX.Element} The rendered ConsensusTab component.
 */
const ConsensusTab = () => {
  return (
    <Accordion disableGutters elevation={0} sx={{ padding: 1 }}>
      <AccordionSummary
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
            <ConsensusIcon sx={{ mr: 2 }}></ConsensusIcon>Edit Consensus
          </Typography>

          {/* <ArrowForwardIos style={{transform: transform}}/> */}
        </Stack>
      </AccordionSummary>
      <AccordionDetails>
        <ConsensusPicker />
      </AccordionDetails>
    </Accordion>
  );
};

export default ConsensusTab;
