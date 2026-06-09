/**
 * Component that shows the steps and describes the line on the create project page
 */

import { Circle, ModeEdit, Add, Troubleshoot } from "@mui/icons-material";
import {
  Box,
  createTheme,
  Stack,
  Step,
  StepContent,
  StepLabel,
  Stepper,
  ThemeProvider,
  Typography,
  useMediaQuery,
} from "@mui/material";
import React from "react";
import { blue, purple, orange, darkBlue } from "./Colors";

const CustomStepIcon = ({ icon, active, lineType }) => {
  // Define custom styles here
  const commonStyles = {
    borderRadius: 50,
    p: 0.75,
    backgroundColor: lineType === "purple" ? purple : lineType === "orange" ? orange : blue, // Use active state for background color
    color: "white",
    width: "24px",
    height: "24px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  };

  // Render the appropriate icon based on step index
  const icons = {
    1: <Add sx={commonStyles} />,
    2: <ModeEdit sx={commonStyles} />,
    3: <Troubleshoot sx={commonStyles} />,
  };

  return <Box>{icons[icon]}</Box>;
};

const theme = createTheme({
  palette: {
    primary: {
      main: darkBlue,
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

  components: {
    MuiStepContent: {
      styleOverrides: {
        root: { borderLeft: "3px solid #0039A6", marginLeft: "12px" },
        last: { borderLeft: "none" },
      },
    },
    MuiStepConnector: {
      styleOverrides: {
        root: { borderLeft: "3px solid #0039A6", marginLeft: "12px" },
        horizontal: { marginLeft: 0, marginTop: 0 },
        lineVertical: { borderLeftWidth: 0 },
        lineHorizontal: { borderColor: blue, borderWidth: 3 },
      },
    },
    MuiStepLabel: {
      styleOverrides: {
        vertical: { paddingTop: 0, paddingBottom: 0, flex: "flex-fill" },
      },
    },
    MuiStepIcon: {
      styleOverrides: {
        root: {
          width: "24px",
          height: "24px",
          fill: blue,
        },
      },
    },
  },
});
const purpleTheme = createTheme({
  palette: {
    primary: {
      main: darkBlue,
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

  components: {
    MuiStepContent: {
      styleOverrides: {
        root: { borderLeft: "3px solid #B933AD", marginLeft: "12px" },
        last: { borderLeft: "none" },
      },
    },
    MuiStepConnector: {
      styleOverrides: {
        root: { borderLeft: "3px solid #B933AD", marginLeft: "12px" },
        horizontal: { marginLeft: 0, marginTop: 0 },
        lineVertical: { borderLeftWidth: 0 },
        lineHorizontal: { borderColor: purple, borderWidth: 3 },
      },
    },
    MuiStepLabel: {
      styleOverrides: {
        vertical: { paddingTop: 0, paddingBottom: 0, flex: "flex-fill" },
      },
    },
    MuiStepIcon: {
      styleOverrides: {
        root: {
          width: "24px",
          height: "24px",
          fill: purple,
        },
      },
    },
  },
});
const orangeTheme = createTheme({
  palette: {
    primary: {
      main: darkBlue,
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

  components: {
    MuiStepContent: {
      styleOverrides: {
        root: { borderLeft: `3px solid ${orange}`, marginLeft: "12px" },
        last: { borderLeft: "none" },
      },
    },
    MuiStepConnector: {
      styleOverrides: {
        root: { borderLeft: `3px solid ${orange}`, marginLeft: "12px" },
        horizontal: { marginLeft: 0, marginTop: 0 },
        lineVertical: { borderLeftWidth: 0 },
        lineHorizontal: { borderColor: orange, borderWidth: 3 },
      },
    },
    MuiStepLabel: {
      styleOverrides: {
        vertical: { paddingTop: 0, paddingBottom: 0, flex: "flex-fill" },
      },
    },
    MuiStepIcon: {
      styleOverrides: {
        root: {
          width: "24px",
          height: "24px",
          fill: orange,
        },
      },
    },
  },
});

export default function IntroComponent({ lineType }) {
  const matches = useMediaQuery(theme.breakpoints.down("md"));
  return (
    <ThemeProvider theme={lineType === "purple" ? purpleTheme : lineType === "orange" ? orangeTheme : theme}>
      <Box
        sx={{
          WebkitTextFillColor: lineType === "purple" ? purple : lineType === "orange" ? orange : blue,
          alignContent: "center",
          borderRadius: 4,
        }}
      >
        <Stack sx={{ pr: !matches ? 3 : "" }}>
          <Stepper
            orientation={matches ? "horizontal" : "vertical"}
            alternativeLabel={matches}
          >
            <Step active={!matches} icon={<Circle />}>
              <StepLabel
                sx={{ marginTop: 0 }}
                StepIconComponent={(props) => (
                  <CustomStepIcon icon={1} lineType={lineType} {...props} />
                )}
              >
                <Typography variant={matches ? "subtitle1" : "h6"}>
                  Select
                </Typography>
              </StepLabel>
              {!matches && (
                <StepContent>
                  <p>
		    {lineType === "purple" ? "Metadata and quality control" : "Add DNA sequences to your project from several source options "}
                  </p>
                </StepContent>
              )}
            </Step>
            <Step active={!matches}>
              <StepLabel
                StepIconComponent={(props) => (
                  <CustomStepIcon icon={2} lineType={lineType} {...props} />
                )}
              >
                <Typography variant={matches ? "subtitle1" : "h6"}>
                  {lineType === "purple" ? "Refine" : lineType === "orange" ? "Quality Control" : "Edit"}
                </Typography>
              </StepLabel>
              {!matches && (
                <StepContent>
                  <p>
                    {lineType === "purple" ? "Clustering sequences" : lineType === "orange" ? "QC with Fastp and Subsampling Reads with Rasusa" : "View sequences and sequence traces, trim sequences, pair forward and reverse reads, and generate consensus sequences"}
                  </p>
                </StepContent>
              )}
            </Step>
            <Step active={!matches}>
              <StepLabel
                StepIconComponent={(props) => (
                  <CustomStepIcon icon={3} lineType={lineType} {...props} />
                )}
              >
                <Typography variant={matches ? "subtitle1" : "h6"}>
	          {lineType === "orange" ? "Assembly and Annotation" : "Analyze"}
                </Typography>
              </StepLabel>
              {!matches && (
                <StepContent>
                  <p>
                    {lineType === "purple" ? "Alpha and beta diversity" : lineType === "orange" ? "Assembly with Flye, Quality Assessment with QUAST, and Annotation with Prokka or pLannotate" : "Analyze sequences with bioinformatics tools including MUSCLE, BLASTN, and PHYLIP"}
                  </p>
                </StepContent>
              )}
            </Step>
          </Stepper>
        </Stack>
      </Box>
    </ThemeProvider>
  );
}
