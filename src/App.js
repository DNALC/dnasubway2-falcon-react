import React, { useEffect, useState } from "react";
import is from "is_js";
import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { Chart as ChartJS, registerables } from "chart.js";
import { CloseButton } from "components/common/Toast";
import SettingsToggle from "components/settings-panel/SettingsToggle";
import SettingsPanel from "components/settings-panel/SettingsPanel";
import { useAppContext } from "providers/AppProvider";
import "react-datepicker/dist/react-datepicker.css";
import "react-toastify/dist/ReactToastify.css";
import { MotionConfig } from "framer-motion";
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from "@tanstack/react-query";
import { useShepherd, ShepherdJourneyProvider } from "react-shepherd";
import { createTheme, GlobalStyles, ThemeProvider } from "@mui/material";
import { LicenseInfo } from "@mui/x-license";
import Clarity from "@microsoft/clarity";
import {
  darkBlue,
  offWhite,
  blue as blueColor,
} from "components/pages/BlueLine/components/Colors";
import { Steps } from "intro.js-react";
import "intro.js/introjs.css";
import "shepherd.js/dist/css/shepherd.css";
import SuccessSnackbar from "components/pages/SuccessSnackbar";
import { useGetProfileQuery } from "features/api/apiSlice.ts";
import { blue, grey } from "@mui/material/colors";

const clarityID = "pqb5dy597e";
Clarity.init(clarityID);
Clarity.identify(
  "custom-id",
  "custom-session-id",
  "custom-page-id",
  "friendly-name"
);
ChartJS.register(...registerables);

LicenseInfo.setLicenseKey(
  "cc976e46806ae3c0b5f6630e37b93019Tz0xMDQ3MDEsRT0xNzY2MzM3MDU4MDAwLFM9cHJvLExNPXN1YnNjcmlwdGlvbixQVj1RMy0yMDI0LEtWPTI="
);

const queryClient = new QueryClient();
const App = () => {
  const HTMLClassList = document.getElementsByTagName("html")[0].classList;
  const {
    config: { navbarPosition },
  } = useAppContext();

  useEffect(() => {
    if (is.windows()) {
      HTMLClassList.add("windows");
    }
    if (is.chrome()) {
      HTMLClassList.add("chrome");
    }
    if (is.firefox()) {
      HTMLClassList.add("firefox");
    }
    if (is.safari()) {
      HTMLClassList.add("safari");
    }
  }, [HTMLClassList]);

  useEffect(() => {
    if (navbarPosition === "double-top") {
      HTMLClassList.add("double-top-nav-layout");
    }
    return () => HTMLClassList.remove("double-top-nav-layout");
  }, [navbarPosition]);
  const inputGlobalStyles = (
    <GlobalStyles
      styles={{
        button: { boxShadow: "none", textTransform: "none" },
        p: { fontFamily: "poppins" },
      }}
    ></GlobalStyles>
  );

  let mainTheme = createTheme({
    palette: {
      contrastThreshold: 4.5,
      primary: {
        dark: "#555C69",
        main: "#212E3F",
      },
      secondary: {
        dark: "#555C69",
        main: "#212E3F",
      },
      text: {
        primary: "#212E3F",
        secondary: "#555C69",
      },
      button: {
        main: "#555C69",
      },
    },
    typography: {
      fontFamily: "poppins",
      textTransform: "none",
      button: {
        textTransform: "none",
        fontFamily: "poppins",
      },
    },
    customColor: {
      dark: "#212E3F",
      blue: "#0039A6",
      purple: "#B933AD",
      green: "#00933C",
      offWhite: "#F9FAFB",
    },

    components: {
      MuiRadio: {
        defaultProps: {
          disableFocusRipple: true,
        },
      },
      MuiTextField: {
        variants: [
          {
            props: { variant: "outlined", type: "text" },
            slotProps: {
              select: {
                MenuProps: {
                  sx: {
                    maxHeight: "50vh",
                  },
                },
              },
              inputLabel: {
                variant: "filled",
                shrink: true,
                sx: {
                  fontFamily: "poppins",
                  fontSize: "18px",
                  color: darkBlue,

                  mb: "2px",
                },
              },
              htmlInput: {
                sx: {
                  paddingTop: "26px",
                  paddingBottom: "8px",
                  className: "form-control",
                  fontSize: "16px",
                },
              },
              input: {
                label: "",

                sx: {
                  fontFamily: "poppins",
                  fontSize: "16px",
                },
              },
              formHelperText: {
                sx: {
                  mx: "2px",
                },
              },
            },
          },
        ],
        defaultProps: {
          fullWidth: true,
          variant: "outlined",
        },
        styleOverrides: {
          root: {},
        },
      },
      MuiButton: {
        defaultProps: {
          variant: "contained",
          disableFocusRipple: true,
          disableElevation: true,
        },
        styleOverrides: {
          root: {
            boxShadow: "none",
            "&.Mui-focusVisible": {
              outline: `2px solid ${blue[400]}`,
            },
          },
          contained: {
            "&:disabled": {
              color: grey[800],
            },

            "&.Mui-focusVisible": {
              boxShadow: "none",
            },
            "&.MuiButton-loading": {
              color: "transparent",
            },

            "&:hover": {
              boxShadow: "none",
              // backgroundColor: `#555C69 !important`,
            },
          },
          outlined: {
            color: "primary.main",
            borderColor: darkBlue,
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
      MuiIconButton: {
        styleOverrides: {
          root: {
            "&.Mui-focusVisible": {
              outline: `2px solid  ${blue[400]}`,
            },
          },
        },
      },
      MuiAccordionSummary: {
        styleOverrides: {
          expandIconWrapper: {
            "&.Mui-expanded": {
              transform: "rotate(90deg)",
            },
          },
        },
      },
      MuiAccordion: {
        styleOverrides: {
          root: {
            border: "none !important",
            borderRadius: "6px",
            "&::before": {
              backgroundColor: "transparent",
            },
          },
        },
      },
      MuiStepContent: {
        styleOverrides: {
          root: {
            borderLeft: `3px solid ${blueColor} !important`,
            marginLeft: "17px",
          },
          last: { borderLeft: "none" },
        },
      },
      MuiStepConnector: {
        styleOverrides: {
          root: {
            borderLeft: `3px solid ${blueColor} !important`,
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
            fill: blue,
            boxSizing: "content-box",
          },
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
  mainTheme = createTheme(mainTheme, {
    palette: {
      blue: mainTheme.palette.augmentColor({
        color: {
          main: "#0039A6",
          dark: "#002261",
        },
        name: "blue",
      }),
      purple: mainTheme.palette.augmentColor({
        color: {
          main: "#512da8",
        },
        name: "purple",
      }),
      green: mainTheme.palette.augmentColor({
        color: {
          main: "#00933C",
        },
        name: "green",
      }),
    },
  });
  useGetProfileQuery();

  return (
    <>
      <QueryClientProvider client={queryClient}>
        <SuccessSnackbar />
        <ShepherdJourneyProvider>
          <ThemeProvider theme={mainTheme}>
            <Outlet />
            {/* {inputGlobalStyles} */}

            <ToastContainer
              closeButton={CloseButton}
              icon={false}
              position="bottom-left"
            />
          </ThemeProvider>
        </ShepherdJourneyProvider>
      </QueryClientProvider>
    </>
  );
};

export default App;
