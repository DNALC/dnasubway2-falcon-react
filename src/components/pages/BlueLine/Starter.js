import React, {
  useEffect,
  useMemo,
  Fragment,
} from "react";

import AppBarMui from "../AppBarMui";
import {
  Button,
  createTheme,
  Stack,
  ThemeProvider,
  Typography,
} from "@mui/material";
import { purple, orange, medGrey, offWhite } from "./components/Colors";
import { BlueLineMain, LoadingBox } from "./BlueLineMain";
import { useAppDispatch } from "app/hooks.ts";
import { api, useGetProjectQuery } from "features/api/apiSlice.ts";
import FooterContainer from "./Footer";
import { useNavigate } from "react-router-dom";
import PurpleLineMain from "../purple-line/PurpleLineMain";
import OrangeLineMain from "../orange-line/OrangeLineMain";
import { theme } from "../create-project/Theme";

const purpleTheme = createTheme(theme, {
  palette: {
    secondary: {
      main: purple,
      contrastText: offWhite,
    },
  },
  components: {
    MuiStepContent: {
      styleOverrides: {
        root: {
          borderLeft: `3px solid ${theme.palette.secondary.main}`,
          marginLeft: "17px",
        },
        last: { borderLeft: "none" },
      },
    },
    MuiStepConnector: {
      styleOverrides: {
        root: {
          borderLeft: `3px solid ${theme.palette.secondary.main}`,
          marginLeft: "17px",
        },
        lineVertical: { borderLeftWidth: 0 },
      },
    },
    MuiStepLabel: {
      styleOverrides: {
        vertical: {
          paddingTop: 0,
          paddingBottom: 0,
          flex: "flex-fill",
          width: "100%",
          boxSizing: "content-box",
        },
      },
    },
    MuiStepIcon: {
      styleOverrides: {
        root: {
          width: "24px",
          height: "24px",
          fill: purple,
          boxSizing: "content-box",
        },
      },
    },
    MuiStepButton: {
      styleOverrides: {
        root: {},
      },
    },
    MuiSvgIcon: {
      styleOverrides: {
        root: {
          boxSizing: "content-box",
        },
      },
    },
  },
});
const orangeTheme = createTheme(theme, {
  palette: {
    secondary: {
      main: orange,
      contrastText: offWhite,
    },
  },
  components: {
    MuiStepContent: {
      styleOverrides: {
        root: {
          borderLeft: `3px solid ${orange}`,
          marginLeft: "17px",
        },
        last: { borderLeft: "none" },
      },
    },
    MuiStepConnector: {
      styleOverrides: {
        root: {
          borderLeft: `3px solid ${orange}`,
          marginLeft: "17px",
        },
        lineVertical: { borderLeftWidth: 0 },
      },
    },
    MuiStepLabel: {
      styleOverrides: {
        vertical: {
          paddingTop: 0,
          paddingBottom: 0,
          flex: "flex-fill",
          width: "100%",
          boxSizing: "content-box",
        },
      },
    },
    MuiStepIcon: {
      styleOverrides: {
        root: {
          width: "24px",
          height: "24px",
          fill: purple,
          boxSizing: "content-box",
        },
      },
    },
    MuiStepButton: {
      styleOverrides: {
        root: {},
      },
    },
    MuiSvgIcon: {
      styleOverrides: {
        root: {
          boxSizing: "content-box",
        },
      },
    },
  },
});

export function SignedOutMessage() {
  const navigate = useNavigate();

  return (
    <Stack
      sx={{
        backgroundColor: "white",
        margin: "auto",
        p: 2,
        borderRadius: 2,
        height: "200px",
        width: "60%",
        minWidth: "300px",
        justifyContent: "center",
        my: 2,
      }}
    >
      <Stack gap={2} sx={{ justifyContent: "center", alignItems: "center" }}>
        <Typography variant="h6" textAlign="center">
          You have been signed out due to inactivity.
        </Typography>
        <Button variant="contained" onClick={() => navigate("/")}>
          Return to Home Page
        </Button>
      </Stack>
    </Stack>
  );
}
export const projectTypes = {
  PHY: "blue",
  NGS: "green",
  UB: "purple",
  SGA: "orange",
};
//container that holds the main content of the page (AppBarMui,BlueLineMain , FooterContainer)
export function Starter() {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(api.util.prefetch("getProject", undefined, { force: true }));
  }, [dispatch]);
  const data = useGetProjectQuery();
  const lineType = useMemo(
    () => projectTypes[data.data?.projectInfo?.projectType],
    [data.data?.projectInfo?.projectType]
  );
  const display = useMemo(() => {
    const lineDisplays = {
      blue: <BlueLineMain />,
      purple: (
        <ThemeProvider theme={purpleTheme}>
          <PurpleLineMain />
        </ThemeProvider>
      ),
      orange: (
        <ThemeProvider theme={orangeTheme}>
          <OrangeLineMain />
        </ThemeProvider>
      ),
      green: <div>Green Line Main</div>,
  };
    return lineDisplays[lineType] || null;
  }, [lineType]);
  return (
    <div style={{ minHeight: "100dvh", backgroundColor: medGrey }}>
      <AppBarMui />
      {data.data ? (
        <Fragment>{display}</Fragment>
      ) : data.isError ? (
        <div
          style={{
            alignContent: "center",
            width: "100%",
            height: "90dvh",
            margin: "auto",
          }}
        >
          <SignedOutMessage></SignedOutMessage>
        </div>
      ) : (
        <div
          style={{
            alignContent: "center",
            width: "100%",
            height: "90dvh",
            margin: "auto",
          }}
        >
          <LoadingBox></LoadingBox>
        </div>
      )}

      <FooterContainer />
    </div>
  );
}
