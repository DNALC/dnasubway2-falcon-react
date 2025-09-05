import React, {
  useCallback,
  useEffect,
  useState,
  useRef,
  createContext,
  useMemo,
  Fragment,
} from "react";
import { isEqual } from "lodash";

import AppBarMui from "../AppBarMui";
//import { CircularProgress, Stack, Typography } from "@mui/material";
import {
  Button,
  createTheme,
  Stack,
  ThemeProvider,
  Typography,
} from "@mui/material";
import { darkBlue, medGrey, offWhite } from "./components/Colors";
//import AlertSnackbar from "./components/AlertSnackbar";
//import { LoadingBox } from "./BlueLineMain";
import { BlueLineMain, LoadingBox } from "./BlueLineMain";
import { useAppDispatch } from "app/hooks.ts";
import { api, useGetProjectQuery } from "features/api/apiSlice.ts";
import FooterContainer from "./Footer";
import { useNavigate } from "react-router-dom";
import PurpleLineMain from "../purple-line/PurpleLineMain";
import { theme } from "../create-project/Theme";
import { purple } from "@mui/material/colors";

//import { useLoaderData } from "react-router-dom";
const purpleTheme = createTheme(theme, {
  palette: {
    secondary: {
      main: purple[700],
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
          fill: purple[700],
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
    // MuiButton: {
    //   defaultProps: {
    //     disableFocusRipple: true,
    //     size: "medium",
    //     disableElevation: true,
    //   },
    //   styleOverrides: {
    //     root: {
    //       borderRadius: 6,
    //       "&:focus-within": {
    //         outline: `1px solid black`,
    //         backgroundColor: darkBlue,
    //         color: offWhite,
    //         textDecoration: "underline",
    //       },
    //     },
    //     contained: {
    //       backgroundColor: theme.palette.secondary.main,
    //       color: offWhite,
    //     },
    //   },
    // },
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
};
//container that holds the main content of the page (AppBarMui,BlueLineMain , FooterContainer)
export function Starter() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  useEffect(() => {
    dispatch(api.util.prefetch("getProject", undefined, { force: true }));
  }, []);
  const data = useGetProjectQuery();
  const lineType = useMemo(
    () => projectTypes[data.data?.projectInfo?.projectType],
    [data.data?.projectInfo?.projectType]
  );
  const lineDisplays = {
    blue: <BlueLineMain />,
    purple: (
      <ThemeProvider theme={purpleTheme}>
        <PurpleLineMain />
      </ThemeProvider>
    ),
    green: <div>Green Line Main</div>,
  };
  const display = useMemo(() => {
    return lineDisplays[lineType] || null;
  }, [lineType]);
  // useEffect(()=>{
  //   if (data.isError){
  //     navigate('/')
  //   }
  // },[data])
  // console.log("data", data, "lineType", lineType);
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
