import React, { useEffect, useMemo } from "react";
import { Card } from "react-bootstrap";

import ImportFiles from "./components/ImportFiles";

import NanoSelect from "./nanopore/nano-select/NanoSelect";
import { Stack } from "@mui/material";

import { ViewSeqsDataGrid } from "./sanger/select/ViewSeqsDataGrid";

import {
  api,
  selectIsProjectOwner,
} from "features/api/apiSlice.ts";

function SangerSelect() {
  const isProjectOwner = selectIsProjectOwner();
  return (
    <Stack gap={2} py={2}>
      <Card style={{ boxShadow: "none" }}>
        {isProjectOwner && <ImportFiles />}
        {/* <Divider sx={{fontFamily:'poppins'}}>OR</Divider>

                <SelectSampleSet></SelectSampleSet> */}
      </Card>
      <ViewSeqsDataGrid></ViewSeqsDataGrid>
    </Stack>
  );
}
const selectDisplay = {
  nanopore: <NanoSelect />,
  sanger: <SangerSelect />,
};

/**
 * Selects and returns the appropriate display component or value based on the project's sequencing type.
 *
 * Utilizes the sequencing type from the project info obtained via an API query,
 * and uses it to retrieve the corresponding display from the `selectDisplay` mapping.
 *
 * @returns {*} The display component or value associated with the current sequencing type.
 */
function Select() {
  const type =
    api.endpoints.getProject.useQueryState().data.projectInfo.sequencingType;
  const display = useMemo(() => selectDisplay[type], [type]);

  return display;
}
export default Select;
