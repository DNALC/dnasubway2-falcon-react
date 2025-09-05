import Section from "components/common/Section";
import React, { createContext, useContext, useState } from "react";
import {
  Accordion,
  Button,
  Row,
  Col,
  Card,
  useAccordionButton,
  AccordionContext,
  AccordionButton,
} from "react-bootstrap";
import MuscleUI from "./MuscleUI";
import {
  createTheme,
  Stack,
  SvgIcon,
  ThemeProvider,
  Typography,
} from "@mui/material";
import { ReactComponent as PhyIcon } from "../../components/Icons/icon_Phylip.svg";
import { ReactComponent as MusIcon } from "../../components/Icons/icon_Muscle.svg";
import PhylipUI from "./PhylipUI";
import BlastUI from "./BlastUI";
import AnalyzeIcon from "../../components/Icons/AnalyzeIcon";
import { blue, textSecondary } from "../../components/Colors";
import { InfoDrawer } from "components/pages/InfoDrawer";
import { PhylipInfo } from "./PhylipInfo";
import MuscleInfo from "./MuscleInfo";
import BlastInfo from "./BlastInfo";

const theme = createTheme({
  palette: {
    primary: {
      main: blue,
    },
  },
  typography: {
    fontFamily: "poppins",
    textTranform: "none",
    button: {
      textTransform: "none",
      fontFamily: "poppins",
    },
  },
});
function PhylipIcon(props) {
  return (
    <SvgIcon {...props} inheritViewBox>
      <PhyIcon />
    </SvgIcon>
  );
}

function MuscleIcon(props) {
  return (
    <SvgIcon {...props} inheritViewBox>
      <MusIcon />
    </SvgIcon>
  );
}

/**
 * Analyze component renders a set of analysis tools for DNA sequence data,
 * including BLASTn, MUSCLE, and PHYLIP. Each tool is presented in a Card with
 * a header, description, and corresponding UI component. Info drawers provide
 * additional information about each tool.
 *
 * @component
 * @returns {JSX.Element} The Analyze page containing BLASTn, MUSCLE, and PHYLIP analysis sections.
 */
function Analyze() {
  return (
    <Stack gap={2} py={2}>
      <Card
        className=" justify-content-start align-content-end text-start flex-fill"
        style={{ boxShadow: "none" }}
      >
        <Card.Header className=" text-start pb-0">
          <Stack mb={1}>
            <Stack direction={"row"} sx={{ justifyContent: "space-between" }}>
              <Stack direction={"row"} alignItems={"center"} gap={2}>
                <AnalyzeIcon />
                <Typography variant="h6">BLASTn</Typography>
              </Stack>
              <InfoDrawer title="BLAST">
                <BlastInfo />
              </InfoDrawer>
            </Stack>
            <Typography
              style={{ fontSize: ".9em" }}
              sx={{ color: textSecondary }}
            >
              (Nucleotide Basic Local Alignment Search Tool)
              <br />
              Search a local copy of BLAST databases to check for published
              matches in GenBank.
            </Typography>
          </Stack>
        </Card.Header>

        <Card.Body className="pt-0 px-3">
          <BlastUI></BlastUI>
        </Card.Body>
      </Card>

      <Card
        className=" justify-content-start align-content-end text-start flex-fill"
        style={{ boxShadow: "none" }}
      >
        <Card.Header className="text-start">
          <Stack mb={1}>
            <Stack direction={"row"} sx={{ justifyContent: "space-between" }}>
              <Stack direction={"row"} alignItems={"center"} gap={2}>
                <MuscleIcon />

                <Typography variant="h6">MUSCLE </Typography>
              </Stack>
              <InfoDrawer title="MUSCLE">
                <MuscleInfo />
              </InfoDrawer>
            </Stack>
            <Typography
              style={{ fontSize: ".9em" }}
              sx={{ color: textSecondary }}
            >
              (Multiple Sequence Comparison by Log-Expectation)
              <br />
              Select multiple project sequences to align and reveal conserved
              regions and potential evolutionary relationships.
            </Typography>
          </Stack>
        </Card.Header>
        <Card.Body className="pt-0 px-3 pb-3">
          <MuscleUI></MuscleUI>
        </Card.Body>
      </Card>

      <Card
        className="justify-content-start align-content-end text-start flex-fill"
        style={{ boxShadow: "none" }}
      >
        <Card.Header className="text-start pb-0">
          <Stack mb={1}>
            <Stack direction={"row"} sx={{ justifyContent: "space-between" }}>
              <Stack direction={"row"} alignItems={"center"} gap={2}>
                <PhylipIcon />
                <Typography variant="h6">PHYLIP</Typography>
              </Stack>
              <InfoDrawer title="PHYLIP">
                <PhylipInfo></PhylipInfo>
              </InfoDrawer>
            </Stack>
            <Typography
              style={{ fontSize: ".9em" }}
              sx={{ color: textSecondary }}
            >
              (PHYLogeny Inference Package)
              <br />
              Use Neighbor Joining (NJ) or Maximum Likelihood (ML) method to
              construct phylogenetic trees with MUSCLE data.
            </Typography>
          </Stack>
        </Card.Header>
        <Card.Body className="pt-0 px-3 pb-3">
          <PhylipUI></PhylipUI>
        </Card.Body>
      </Card>
    </Stack>
  );
}

export default Analyze;
