/**
 * BaseCallGrid component displays a data grid of basecalling jobs using MUI DataGridPro.
 *
 * - Fetches basecalling job data via `useBasecallingJobsQuery`.
 * - Formats and memoizes rows for the grid.
 * - Autosizes columns after data loads.
 * - Configures columns for name, date, and status.
 * - Disables column menu, resizing, and row selection.
 * - Hides the "id" column by default.
 *
 * @component
 * @returns {JSX.Element} The rendered DataGridPro component with basecalling job data.
 */
import { DataGridPro, useGridApiRef } from "@mui/x-data-grid-pro";
import { useBasecallingJobsQuery } from "features/api/apiSlice.ts";
import React, { useEffect, useMemo } from "react";
import { formatDate } from "components/pages/user-dashboard/GridUserProjects/DateFormatter";

function getRows(basecallData) {
  const rows = basecallData?.map((item) => ({
    id: item.id,
    name: item.output_name,
    status: item.status,
    date: item.created_at ? formatDate(item.created_at) : "N/A",
  }));
  return rows;
}
const useGridRows = (basecallData) => {
  return useMemo(() => getRows(basecallData), [basecallData]);
};

export default function BaseCallGrid() {
  const basecallJobs = useBasecallingJobsQuery();
  const { data: basecallData, isLoading } = basecallJobs;
  // console.log(basecallData);
  const apiRef = useGridApiRef();

  useEffect(() => {
    if (basecallData && apiRef.current) {
      // Autosize specified columns after data loads
      apiRef.current.autosizeColumns(["name", "status", "date"]);
    }
  }, [basecallData, apiRef]);
  const columns = useMemo(
    () => [
      {
        field: "id",
      },
      {
        field: "name",
        headerName: "Name",
        minWidth: 150,
      },
      {
        field: "date",
        headerName: "Date",
        minWidth: 130,
      },
      {
        field: "status",
        headerName: "Status",
        minWidth: 100,
      },
    ],
    []
  );

  return (
    <DataGridPro
      apiRef={apiRef}
      rows={useGridRows(basecallData) || []}
      autosizeOnMount
      loading={isLoading}
      columns={columns}
      disableColumnMenu
      hideFooterRowCount
      hideFooterSelectedRowCount
      disableColumnResize
      rowSelection={false}
      autosizeOptions={{
        columns: ["name", "status", "date"],
        includeOutliers: true,
        includeHeaders: true,
      }}
      initialState={{
        columns: {
          columnVisibilityModel: {
            id: false,
          },
        },
        filter: {
          filterModel: {
            items: [],
            quickFilterExcludeHiddenColumns: false,
          },
        },
      }}
      sx={{
        fontFamily: "poppins",
        border: 0,
        borderRadius: 0,
        // [`& .${gridClasses.row}`]:{
        //     minHeight:'36px'
        // }
      }}
    ></DataGridPro>
  );
}
