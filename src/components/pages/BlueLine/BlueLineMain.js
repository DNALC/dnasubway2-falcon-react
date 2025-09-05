import React, { Fragment, useContext, useEffect, useState } from "react";
import AppBarMui from "../AppBarMui";
import VerticalLinearStepper from "./components/VerticalLinearStepper";
import {
  Box,
  Button,
  CircularProgress,
  createTheme,
  Divider,
  IconButton,
  Stack,
  ThemeProvider,
  Typography,
  useTheme,
} from "@mui/material";
import { backgroundGrey, blue, darkBlue, offWhite } from "./components/Colors";
import { ProjectIcon } from "../user-dashboard/GridUserProjects/ProjectIcon";
import { Info, InfoOutlined } from "@mui/icons-material";
import { ProjectInfoDrawer } from "./ProjectInfoDrawer";
import { Icon } from "../Icons";
import { api, useGetProjectQuery } from "features/api/apiSlice.ts";

export function LoadingBox() {
  return (
    <Stack
      sx={{
        backgroundColor: "white",
        margin: "auto",
        borderRadius: 2,
        height: "80px",
        width: "60%",
        minWidth: "300px",
        justifyContent: "center",
        my: 2,
      }}
    >
      <Stack
        direction={"row"}
        gap={2}
        sx={{ justifyContent: "center", alignItems: "center" }}
      >
        <CircularProgress size={20} disableShrink></CircularProgress>
        <Typography variant={"subtitle1"} fontFamily={"poppins"}>
          Loading data
        </Typography>
      </Stack>
    </Stack>
  );
}
/**
 * Main component for the Blue Line page.
 *
 * Fetches project data using the `useGetProjectQuery` hook and displays the project title,
 * a loading indicator, or error messages as appropriate. Renders a stepper component and a
 * project info drawer.
 *
 * @component
 * @returns {JSX.Element} The rendered BlueLineMain component.
 */

export function BlueLineMain() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const theme = useTheme();
  const blueTheme = createTheme(theme, {
    palette: {
      secondary: {
        main: blue,
      },
      button: {
        main: theme.palette.blue.main,
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          ...theme.components.MuiButton?.styleOverrides,
          root: {
            ...theme.components.MuiButton?.styleOverrides?.root,
          },
          contained: {
            ...theme.components.MuiButton?.styleOverrides?.contained,
            backgroundColor: theme.palette.blue.main,
            color: "white",
            "&:hover": { backgroundColor: theme.palette.blue.dark },
          },
          outlined: {
            ...theme.components.MuiButton?.styleOverrides?.outlined,
            borderColor: theme.palette.blue.main,
            color: theme.palette.blue.main,
          },
          text: {
            ...theme.components.MuiButton?.styleOverrides?.text,
            color: theme.palette.blue.main,
          },
        },
      },
    },
  });

  const project = useGetProjectQuery();
  const data = project.data;
  const isLoading = project.isLoading;
  const isError = project.isError;
  const error = project.error;
  return (
    <Stack sx={{ height: "100%", minHeight: "90dvh" }}>
      {isLoading ? (
        <div
          style={{
            alignContent: "center",
            width: "100%",
            height: "100%",
            margin: "auto",
          }}
        >
          <LoadingBox></LoadingBox>
        </div>
      ) : data && isError ? (
        <div>Error: {error}</div>
      ) : data && "status" in data && data.status === "error" ? (
        <div>Error: {"message" in data ? data.message : "unknown error"}</div>
      ) : (
        <div>
          <Stack
            sx={{
              backgroundColor: offWhite,
              p: 2,
              mb: 2,
              alignItems: "center",
            }}
          >
            <Stack sx={{ maxWidth: "1300px", width: "100%" }}>
              <Stack direction="row" sx={{ justifyContent: "center" }}>
                <Stack gap={1} direction={"row"}>
                  {/* <Box width={'36px'} height={'36px'}> 
                            
                          </Box> */}
                  <Button
                    disableFocusRipple
                    variant="text"
                    onClick={() => setOpen(true)}
                    sx={{
                      "&.Mui-focusVisible": {
                        borderRadius: "2px",
                        outline: `2px solid ${blue}`,
                      },
                    }}
                  >
                    <Typography variant="h5" fontWeight={500} lineHeight={1.5}>
                      {data?.projectInfo?.title}
                    </Typography>
                  </Button>
                </Stack>
                <Box></Box>
              </Stack>
            </Stack>
          </Stack>
          <div style={{ margin: "auto", paddingBottom: "16px" }}>
            <div
              className="justify-content-center"
              style={{ display: "flex", justifyContent: "center" }}
            >
              <ThemeProvider theme={blueTheme}>
                <VerticalLinearStepper />
              </ThemeProvider>
            </div>
          </div>
        </div>
      )}
      <ProjectInfoDrawer open={open} setOpen={setOpen}></ProjectInfoDrawer>
    </Stack>
  );
}
