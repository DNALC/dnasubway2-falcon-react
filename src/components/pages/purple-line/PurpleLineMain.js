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
import { purple } from "../BlueLine/components/Colors";
import { purple as MUIpurple } from "@mui/material/colors";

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
        main: purple,
      },
      button: {
        main: purple,
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          ...theme.components.MuiButton?.styleOverrides,
          root: {
            ...theme.components.MuiButton?.styleOverrides?.root,
            "&.Mui-focusVisible": {
              outline: `2px solid ${purple}`,
            },
          },
          contained: {
            ...theme.components.MuiButton?.styleOverrides?.contained,
            backgroundColor: purple,
            color: "white",
            "&:hover": { backgroundColor: MUIpurple[900] },
          },
          outlined: {
            ...theme.components.MuiButton?.styleOverrides?.outlined,
            borderColor: purple,
            color: purple,
            "&.Mui-focusVisible": {
              outline: `2px solid  ${purple}`,
            },
            "&:hover": {
              boxShadow: "none",
              outline: `1px solid ${purple}`,
            },
          },
          "&:hover": {
            boxShadow: "none",
            outline: `1px solid ${purple}`,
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
