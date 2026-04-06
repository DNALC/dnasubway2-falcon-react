import React, { useState, useMemo } from "react";
import {
  FormControl,
  Select,
  FormHelperText,
  Typography,
  ThemeProvider,
  createTheme,
  Box,
  Button,
} from "@mui/material";
import { Card } from "react-bootstrap";
import Flex from "components/common/Flex.js";
import SelectReactSelect from "./SelectReactSelect.js";
import { blue, textSecondary } from "./Colors.js";
import InfoAlert from "./InfoAlert.js";
import { selectSequencingType } from "features/api/apiSlice.ts";
import SampleOverlay from "../sanger/select/SelectSample.js";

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
});

/**
 *
 * NOT USED
 *
 * Old display for selecting sample sets
 */
function SelectSampleSet() {
  const type = selectSequencingType() || "";

  return (
    <ThemeProvider theme={theme}>
      <Card
        className="my-0 justify-content-start align-content-center text-start flex-fill"
        style={{ boxShadow: "none" }}
      >
        <Card.Header className=" flex-fill pb-3">
          <Flex
            direction="row"
            className="align-content-center flex-fill justify-content-between"
          >
            <Flex direction="column">
              <div className="h5">Select Sample Sets or Reference Data</div>

              <Typography style={{ fontSize: ".95em", color: textSecondary }}>
                Select a project type to view sample sets and reference data{" "}
              </Typography>
            </Flex>
          </Flex>
        </Card.Header>

        <Card.Body className="pt-0 mt-0">
          {/* <Box>
            <Button
            onClick={handleOpen}
            >
                Add Sample Sets
            </Button>
            </Box> */}
          <SampleOverlay />

          <SelectReactSelect></SelectReactSelect>

          {type === "nanopore" && (
            <InfoAlert>
              Reference data will only be available in the Analyze stop
            </InfoAlert>
          )}
        </Card.Body>
      </Card>
    </ThemeProvider>
  );
}
export default SelectSampleSet;
