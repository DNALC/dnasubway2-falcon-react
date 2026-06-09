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
import { orange } from "../BlueLine/components/Colors";

export default function OrangeLineMain() {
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
  const orangeTheme = createTheme(theme, {
    palette: {
      secondary: {
        main: orange,
      },
      button: {
        main: orange,
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          ...theme.components.MuiButton?.styleOverrides,
          root: {
            ...theme.components.MuiButton?.styleOverrides?.root,
            "&.Mui-focusVisible": {
              outline: `2px solid ${orange}`,
            },
          },
          contained: {
            ...theme.components.MuiButton?.styleOverrides?.contained,
            backgroundColor: orange,
            color: "white",
            "&:hover": { backgroundColor: orange },
          },
          outlined: {
            ...theme.components.MuiButton?.styleOverrides?.outlined,
            borderColor: orange,
            color: orange,
            "&.Mui-focusVisible": {
              outline: `2px solid  ${orange}`,
            },
            "&:hover": {
              boxShadow: "none",
              outline: `1px solid ${orange}`,
            },
          },
          "&:hover": {
            boxShadow: "none",
            outline: `1px solid ${orange}`,
          },
        },
      },
    },
  });
  return (
    <ThemeProvider theme={orangeTheme}>
      <ProjectContainer>
        <ProjectStepper lineType="orange" />
      </ProjectContainer>
    </ThemeProvider>
  );
}
