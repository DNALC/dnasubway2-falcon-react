import React from "react";
import { CreateProjectContainer } from "./CreateProjectContainer";
import {
  Box,
  Button,
  createTheme,
  Stack,
  ThemeProvider,
  Typography,
  useMediaQuery,
} from "@mui/material";
import ProjectTypeInfo from "./ProjectTypeInfo";
import { darkBlue, offWhite } from "../BlueLine/components/Colors";
import ProjectForm from "./ProjectForm";
import { blue, purple } from "@mui/material/colors";
import { ArrowBackIos } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { theme } from "./Theme";

const purpleTheme = createTheme(theme, {
  components: {
    MuiStepContent: {
      styleOverrides: {
        root: {
          borderLeft: `3px solid ${theme.palette.secondary.main}`,
          marginLeft: "12px",
        },
        last: { borderLeft: "none" },
      },
    },
    MuiStepConnector: {
      styleOverrides: {
        root: {
          borderLeft: `3px solid ${theme.palette.secondary.main}`,
          marginLeft: "12px",
          ":first-of-type": {
            borderLeft: "none",
          },
        },
        horizontal: { marginLeft: 0, marginTop: 0 },
        lineVertical: { borderLeftWidth: 0 },
        lineHorizontal: {
          borderColor: theme.palette.secondary.main,
          borderWidth: "3px",
        },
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
          fill: theme.palette.secondary.main,
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableFocusRipple: true,
        variant: "contained",
      },
      styleOverrides: {
        root: {
          boxShadow: "none",
          "&.Mui-focusVisible": {
            outline: `2px solid ${blue[400]}`,
          },
        },
        contained: {
          color: "white",
          backgroundColor: theme.palette.secondary.main,
          "&:disabled": {
            color: "darkGrey",
          },

          "&.Mui-focusVisible": {
            boxShadow: "none",
          },

          "&:hover": {
            boxShadow: "none",
            // backgroundColor: `#555C69 !important`,
          },
        },
        outlined: {
          color: theme.palette.secondary.main,
          borderColor: theme.palette.secondary.main,
          "&:disabled": {
            borderColor: "grey",
            color: "grey",
          },
          "&.Mui-focusVisible": {
            outline: `2px solid  ${blue[400]}`,
          },
          "&:hover": {
            boxShadow: "none",
            outline: `1px solid ${darkBlue}`,
          },
        },
        disabled: {},
      },
    },
  },
});
export default function CreatePurple() {
  const matches = useMediaQuery((theme) => theme.breakpoints.down("sm"));
  const navigate = useNavigate();
  return (
    <ThemeProvider theme={purpleTheme}>
      <Box>
        <Button
          variant="text"
          startIcon={<ArrowBackIos />}
          size={"small"}
          sx={{
            m: { xs: 2, sm: 4 },
            color: theme.palette.secondary.main,
            textTransform: "none",
            fontFamily: "poppins",
            position: matches ? "absolute" : "relative",
            fontWeight: "500",
          }}
          onClick={() => navigate("/dashboard")}
        >
          Back
        </Button>
      </Box>
      <Stack
        direction={{ sm: "column", md: "row" }}
        maxWidth={"1300px"}
        width={"100%"}
      >
        <ProjectTypeInfo lineType="purple" />
        <ProjectForm
          lineType="purple"
          radios={[
            {
              label: "Sequencing Type",
              options: [
                { label: "Illumina", value: "illumina" },
                { label: "Nanopore (coming soon)", value: "nanopore", disabled: true },
              ],
            },
            {
              label: "Read Type",
              options: [
                { label: "Single End Reads", value: "single" },
                { label: "Paired End Reads", value: "paired" },
              ],
            },
          ]}
        />
      </Stack>
    </ThemeProvider>
  );
}
