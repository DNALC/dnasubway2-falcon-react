import { Button, Stack } from "@mui/material";
import {
  gridFilterActiveItemsSelector,
  GridLogicOperator,
  useGridApiContext,
  useGridSelector,
} from "@mui/x-data-grid-pro";
import React, { useState } from "react";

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
  // const { listView} = props;
  const [open, setOpen] = useState(false);
  const apiRef = useGridApiContext();

  const activeFilters = useGridSelector(apiRef, gridFilterActiveItemsSelector);

  const currentStatus = activeFilters.filter(
    (filter) => filter.field === "fastpResult"
  );
  console.log(currentStatus);
  const clearFilters = () => {
    apiRef.current.setFilterModel.apply({
      items: [],
    });
  };
  const [filterModel, setFilterModel] = useState({
    items: [],
  });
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
