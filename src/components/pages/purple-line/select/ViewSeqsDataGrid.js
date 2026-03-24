import {
  //Box,
  //Button,
  //ButtonBase,
  //Chip,
  //createTheme,
  //Divider,
  //FormControl,
  //IconButton,
  //InputLabel,
  //ListSubheader,
  //MenuItem,
  //OutlinedInput,
  Stack,
  //TextField,
  //ThemeProvider,
  //ToggleButton,
  //ToggleButtonGroup,
  //Typography,
} from "@mui/material";
//import EditIcon from "@mui/icons-material/Edit";
//import SaveIcon from "@mui/icons-material/Save";
//import CancelIcon from "@mui/icons-material/Cancel";
import React from "react";
import { Card } from "react-bootstrap";
import { selectSequencingType } from "features/api/apiSlice.ts";
import { NanoViewGrid } from "../../BlueLine/nanopore/nano-select/NanoViewGrid";

//import { blue, offWhite } from "../../BlueLine/components/Colors";
/*import {
  Add,
  AddOutlined,
  FileDownloadDone,
  FileDownloadDoneOutlined,
  Remove,
} from "@mui/icons-material";*/
import { SequenceViewGrid } from "./SequenceViewGrid";
/*import {
  api,
  selectProjectId,
} from "features/api/apiSlice.ts";
import { apiBlueLine } from "features/api/blueSlice.ts";*/

/*const theme = createTheme({
  palette: {
    primary: {
      main: blue,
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
      defaultProps: {
        disableFocusRipple: true,
        variant: "outlined",
      },
      styleOverrides: {
        root: {
          boxShadow: "none",
          textWrap: "nowrap",
        },
        text: {
          "&.Mui-focusVisible": {
            backgroundColor: `${blue} !important`,
            color: `${offWhite}`,
          },
        },
        contained: {
          "&:disabled": {
            color: "darkgrey",
          },
        },
        outlined: {
          color: blue,
          borderColor: blue,
          "&:disabled": {
            borderColor: "grey",
            color: "grey",
          },
          "&.Mui-focusVisible, &:hover": {
            backgroundColor: `${blue} !important`,
            color: `${offWhite}`,
          },
        },
        disabled: {},
      },
    },
    "&.Mui-selected": {
      backgroundColor: blue,
      WebkitTextFillColor: "white",
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          marginRight: 8,
          border: `solid 1px ${blue}`,
          textTransform: "uppercase",
          color: blue,
          fontWeight: "500",
          marginBottom: 8,
          paddingBottom: 3,
          paddingTop: 3,
          WebkitTextFillColor: blue,
          "&:hover, &.Mui-selected, &.Mui-selected:hover": {
            backgroundColor: blue,
            WebkitTextFillColor: "white",
          },
        },
      },
    },
    MuiToggleButtonGroup: {
      styleOverrides: {
        root: {
          borderLeftColor: blue,
          borderBottomLeftRadius: 4,
          borderBottomRightRadius: 4,
          borderTopLeftRadius: 4,
          borderTopRightRadius: 4,
          borderWidth: 4,
        },
        firstButton: {
          borderLeftColor: blue,
          borderBottomLeftRadius: 4,
          borderBottomRightRadius: 4,
          borderTopLeftRadius: 4,
          borderTopRightRadius: 4,
        },
        lastButton: {
          borderLeftColor: blue,
          borderBottomLeftRadius: 4,
          borderBottomRightRadius: 4,
          borderTopLeftRadius: 4,
          borderTopRightRadius: 4,
        },
        middleButton: {
          borderLeftColor: blue,
          borderBottomLeftRadius: 4,
          borderBottomRightRadius: 4,
          borderTopLeftRadius: 4,
          borderTopRightRadius: 4,
        },
      },
    },
  },
});*/

/**
 * Container for the Purple line select stop
 *
 * Displays current files
 *
 * @returns JSX Element for the ViewSeqsDataGrid component
 */
export default function ViewSeqsDataGrid() {
  const seqType = selectSequencingType();
  return (
    // <ThemeProvider theme={theme}>
    <Stack gap={2}>
      <Card
        className="my-2 justify-content-start align-content-center text-start flex-fill"
        style={{ boxShadow: "none" }}
      >
        <Card.Header className="flex-fill pb-0">
          <div className="h5">Project Files</div>
        </Card.Header>
        <Card.Body>
	  {seqType !== "nanopore" && <SequenceViewGrid />}
	  {seqType === "nanopore" && <NanoViewGrid />}

          {/* {currentFiles && 
            
            <Expanding/>
            } */}
        </Card.Body>
      </Card>
    </Stack>
    // </ThemeProvider>
  );
}
