import React from "react";
import { Button, Stack } from "@mui/material";
import {
  useGridApiContext,
} from "@mui/x-data-grid-pro";

const filters = [
  {
    label: "All",
    filterModel: { items: [] },
  },
  {
    label: "Fastp Done",
    filterModel: {
      items: [{ field: "fastpResult", operator: "is", value: true }],
    },
  },
  {
    label: "Fastp Not Done",
    filterModel: {
      items: [{ field: "fastpResult", operator: "isNot", value: true }],
    },
  },
];
/**
 * NanoToolbarFilter is a React component that renders a toolbar with filter buttons
 * for a data grid. It allows users to apply predefined filters and clear all filters.
 *
 * @component
 * @param {Object} props - The component props.
 * @returns {JSX.Element} The rendered toolbar filter component.
 */
export function NanoToolbarFilter(props) {
  const apiRef = useGridApiContext();

  return (
    <Stack>
      {filters.map(({ label, filterModel }, index) => {
        console.log(filterModel);
        return (
          <Button
            key={label}
            onClick={() => apiRef.current.setFilterModel(filterModel)}
          >
            {label}
          </Button>
        );
      })}
      <Button></Button>
    </Stack>
  );
}
