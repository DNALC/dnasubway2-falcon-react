import {
  //Button,
  createTheme,
  //Stack,
  ThemeProvider,
  //Typography,
  useTheme,
} from "@mui/material";
//import { api, useGetProjectQuery } from "features/api/apiSlice.ts";
import React from "react";
//import { LoadingBox } from "../BlueLine/BlueLineMain";
//import { offWhite } from "../BlueLine/components/Colors";
//import { ProjectInfoDrawer } from "../BlueLine/ProjectInfoDrawer";
import ProjectContainer from "../ProjectContainer";
//import VerticalLinearStepper from "../BlueLine/components/VerticalLinearStepper";
import ProjectStepper from "../ProjectStepper";
import { purple } from "@mui/material/colors";

export default function PurpleLineMain() {
  //const [open, setOpen] = useState(false);
  //const [loading, setLoading] = useState(false);
  const theme = useTheme();
  /*const { data, isLoading, isError, error } =
    api.endpoints.getProject.useQueryState(undefined, {
      selectFromResult: ({ data, isLoading, isError, error }) => ({
        data,
        isLoading,
        isError,
        error,
      }),
    });*/
  const purpleTheme = createTheme(theme, {
    palette: {
      secondary: {
        main: purple[700],
      },
      button: {
        main: purple[700],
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
            backgroundColor: purple[700],
            color: "white",
            "&:hover": { backgroundColor: purple[900] },
          },
          outlined: {
            ...theme.components.MuiButton?.styleOverrides?.outlined,
            borderColor: purple[700],
            color: purple[700],
          },
          text: {
            ...theme.components.MuiButton?.styleOverrides?.text,
            color: purple[700],
          },
        },
      },
    },
  });
  return (
    <ThemeProvider theme={purpleTheme}>
      <ProjectContainer>
        <ProjectStepper lineType="purple" />
      </ProjectContainer>
    </ThemeProvider>
  );
}
