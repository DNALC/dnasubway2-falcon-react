import React from "react";
import { CreateProjectContainer } from "./CreateProjectContainer";
import { createTheme, Stack, ThemeProvider, Typography } from "@mui/material";
import ProjectTypeInfo from "./ProjectTypeInfo";
import { darkBlue, green, purple } from "../BlueLine/components/Colors";
import { theme } from "./Theme";
import { blue } from "@mui/material/colors";

const greenTheme = createTheme(theme, {
  palette: {
    primary: {
      main: darkBlue,
    },
    secondary: {
      main: green,
    },
  },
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
export default function CreateGreen() {
  return (
    <ThemeProvider theme={greenTheme}>
      <Stack>
        <ProjectTypeInfo lineType="green" />
      </Stack>
    </ThemeProvider>
  );
}
