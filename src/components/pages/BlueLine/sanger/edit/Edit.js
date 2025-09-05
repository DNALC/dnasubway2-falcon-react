import React, { Fragment, useMemo } from "react";

import TrimTab from "../../components/TrimTab";
import PairTab from "../../components/PairTab";
import ConsensusTab from "../../components/ConsensusTab";

import { createTheme, Stack, ThemeProvider } from "@mui/material";
import { blue } from "../../components/Colors";
import { api, selectSequencingType } from "features/api/apiSlice.ts";
import { NanoEdit } from "../../nanopore/nano-edit/NanoEdit";
const theme = createTheme({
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
  },
});
const TrimTabMemo = React.memo(TrimTab);
const PairTabMemo = React.memo(PairTab);
const ConsensusTabMemo = React.memo(ConsensusTab);
const NanoEditMemo = React.memo(NanoEdit);

function SangerEdit() {
  return (
    <Stack py={2} gap={1}>
      <TrimTabMemo />
      <PairTabMemo />
      <ConsensusTabMemo />
    </Stack>
  );
}

const Edit = () => {
  const sequencingType = selectSequencingType() || "";
  const display = useMemo(() => {
    return sequencingType === "nanopore" ? <NanoEditMemo /> : <SangerEdit />;
  }, [sequencingType]);

  return <Fragment>{display}</Fragment>;
};

export default Edit;
