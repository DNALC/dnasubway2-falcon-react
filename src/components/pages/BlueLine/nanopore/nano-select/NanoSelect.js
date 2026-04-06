import {
  createTheme,
  Stack,
} from "@mui/material";
import { Card } from "react-bootstrap";

import NanoImport from "./NanoImport";
import { NanoViewGrid } from "./NanoViewGrid";
import {
  selectIsProjectOwner,
} from "features/api/apiSlice.ts";

/**
 * Container for the Nanopore select stop
 *
 * Displays import options and current files
 *
 * @returns JSX Element for the NanoSelect component
 */
export default function NanoSelect() {
  const isProjectOwner = selectIsProjectOwner();
  return (
    // <ThemeProvider theme={theme}>
    <Stack gap={2} py={2}>
      {isProjectOwner && (
        <Card style={{ boxShadow: "none" }}>
          <NanoImport></NanoImport>
          {/* <Divider>OR</Divider>
      <SelectSampleSet /> */}
        </Card>
      )}
      <Card
        className="my-2 justify-content-start align-content-center text-start flex-fill"
        style={{ boxShadow: "none" }}
      >
        <Card.Header className="flex-fill pb-0">
          <div className="h5">Project Files</div>
        </Card.Header>
        <Card.Body>
          <NanoViewGrid></NanoViewGrid>

          {/* {currentFiles && 
            
            <Expanding/>
            } */}
        </Card.Body>
      </Card>
    </Stack>
    // </ThemeProvider>
  );
}
