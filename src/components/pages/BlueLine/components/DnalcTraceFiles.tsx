import { useMemo } from 'react';
import {
    MaterialReactTable,
    useMaterialReactTable,
    type MRT_ColumnDef,
} from 'material-react-table';
import React from 'react';

//example data type
type DnalcTraceFiles = {
    id: string;
    tracking: string;
    date: string;
    contributor: string;
    institution: string;

};

//nested data is ok, see accessorKeys in ColumnDef below
const data: DnalcTraceFiles[] = [
    {
        id: '1',
        tracking: 'MN702128.1',
        date: '2024-07-15',
        contributor: 'Jason',
        institution: 'CSHl',

    },



];

const Example = () => {
    //should be memoized or stable
    const columns = useMemo<MRT_ColumnDef<DnalcTraceFiles>[]>(
        () => [
            {
                accessorKey: 'tracking', //access nested data with dot notation
                header: 'tracking #',

            },
            {
                accessorKey: 'date',
                header: 'date',

            },
            {
                accessorKey: 'contributor', //normal accessorKey
                header: 'Aln. contributor',

            },
            {
                accessorKey: 'institution',
                header: 'Bit Score',

            },
            {
                accessorKey: 'e',
                header: 'e',

            },
            {
                accessorKey: 'mismatches',
                header: 'Mismatches',

            },
        ],
        [],
    );

    const table = useMaterialReactTable({
        columns,
        data, //data must be memoized or stable (useState, useMemo, defined outside of this component, etc.)
        enableColumnFilterModes: true,
        enableColumnOrdering: true,
        enableGrouping: true,
        enableColumnPinning: true,
        enableFacetedValues: true,
        enableRowActions: true,
        enableRowSelection: true,
        initialState: {
            showColumnFilters: true,
            showGlobalFilter: true,
            columnPinning: {
                left: ['mrt-row-expand', 'mrt-row-select'],
                right: ['mrt-row-actions'],
            },
        },
        paginationDisplayMode: 'pages',
        positionToolbarAlertBanner: 'bottom',
        muiSearchTextFieldProps: {
            size: 'small',
            variant: 'outlined',
        },
        muiPaginationProps: {
            color: 'secondary',
            rowsPerPageOptions: [10, 20, 30],
            shape: 'rounded',
            variant: 'outlined',
        },
    });

    return <MaterialReactTable table={table} />;
};

export default DnalcTraceFiles;
