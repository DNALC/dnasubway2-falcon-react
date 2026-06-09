import React from "react";
import { Stack } from "@mui/material";
import { Card } from "react-bootstrap";
import { NanoViewGrid } from "../../BlueLine/nanopore/nano-select/NanoViewGrid";

/**
 * Container for the Orange line select stop
 *
 * Displays current files
 *
 * @returns JSX Element for the ViewSeqsDataGrid component
 */
export default function ViewSeqsDataGrid() {
  return (
    <Stack gap={2}>
      <Card
        className="my-2 justify-content-start align-content-center text-start flex-fill"
        style={{ boxShadow: "none" }}
      >
        <Card.Header className="flex-fill pb-0">
          <div className="h5">Project Files</div>
        </Card.Header>
        <Card.Body>
	  <NanoViewGrid />
        </Card.Body>
      </Card>
    </Stack>
  );
}
