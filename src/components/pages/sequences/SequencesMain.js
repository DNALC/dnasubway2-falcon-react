import { Box, createTheme, ThemeProvider } from "@mui/material";
//import { Typography } from "@mui/material";
import React from "react";
//import { Fragment, useRef } from "react";
import AppBarMui from "../AppBarMui";
//import { CreateSequencesMain } from "./CreateSequences/CreateSequencesMain";
import { Outlet } from "react-router-dom";
import { darkBlue } from "../BlueLine/components/Colors";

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
    MuiButton: {
      styleOverrides: {
        root: {
          boxShadow: "none",
        },
      },
    },
  },
});
export function SequencesMain() {
  /*const [publicData, setPublicData] = useState(null);
  console.log("Public data");
  console.log(publicData);*/
  const publicData = null

  return (
    <Box minHeight={"100dvh"} height="100%">
      <AppBarMui></AppBarMui>
      <ThemeProvider theme={theme}>
        <Box height={"100%"}>
          <Outlet data={publicData} />
        </Box>
      </ThemeProvider>
    </Box>
  );
}
