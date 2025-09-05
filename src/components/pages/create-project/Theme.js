import { blue, grey, purple } from "@mui/material/colors";
import { darkBlue, offWhite } from "../BlueLine/components/Colors";
import { createTheme } from "@mui/material";

export const theme = createTheme({
  palette: {
    primary: {
      main: darkBlue,
    },

    text: {
      primary: darkBlue,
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

  components: {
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
          backgroundColor: darkBlue,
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
          color: darkBlue,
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
      //   defaultProps: {
      //     fullWidth: true,
      //     variant: "outlined",

      //     slotProps: {
      //       select: {
      //         MenuProps: {
      //           sx: {
      //             maxHeight: "50vh",
      //           },
      //         },
      //       },
      //       inputLabel: {
      //         variant: "filled",
      //         shrink: true,
      //         sx: {
      //           fontFamily: "poppins",
      //           fontSize: "18px",
      //           color: darkBlue,

      //           mb: "2px",
      //         },
      //       },
      //       htmlInput: {
      //         sx: {
      //           paddingTop: "26px",
      //           paddingBottom: "8px",
      //           className: "form-control",
      //           fontSize: "16px",
      //         },
      //       },
      //       input: {
      //         label: "",

      //         sx: {
      //           fontFamily: "poppins",
      //           fontSize: "16px",
      //           background: offWhite,
      //         },
      //       },
      //       formHelperText: {
      //         sx: {
      //           mx: "2px",
      //         },
      //       },
      //     },
      //   },
      //   styleOverrides: {
      //     root: {},
      //   },
    },
  },
});
