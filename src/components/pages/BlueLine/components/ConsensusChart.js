import AdvanceTable from "components/common/advance-table/AdvanceTable";
import AdvanceTableFooter from "components/common/advance-table/AdvanceTableFooter";
import IconButton from "components/common/IconButton";
import useAdvanceTable from "hooks/useAdvanceTable";
import AdvanceTableProvider, { useAdvanceTableContext } from "providers/AdvanceTableProvider";
import React from "react";
import { Button, Card, Col, Form, Nav, Row, Tab } from "react-bootstrap";

const columns = [
    {
        accessorKey: 'direction',
        header: 'Direction',
        meta: {
            headerProps: { className: 'text-900' }
        }
    },

    {
        accessorKey: 'sequence',
        header: 'Sequence',
        meta: {
            headerProps: { className: 'text-900' },
        },
        cell: ({ row: { original } }) => {
            const { sequence } = original;;
            return (
                <a >
                    {sequence}
                </a>
            )
        }
    }
];

const data = [
    {
        direction: 'F',

        sequence: 'Sequence'
    },
    {
        direction: 'R',

        sequence: 'Sequence'
    },
    {
        direction: 'Consensus',

        sequence: 'Sequence'
    }

];


function ConsensusChart() {
    const table = useAdvanceTable({
        data,
        columns,
        sortable: true,
        pagination: true,
        perPage: 5
    });
    return (
        <AdvanceTableProvider className="mx-0 px-0" {...table}>

            <AdvanceTable
                className="mx-0 px-0"
                headerClassName="bg-200  text-nowrap align-middle"
                rowClassName="px-0 align-content-end white-space-nowrap"
                tableProps={{
                    bordered: true,
                    striped: true,
                    className: 'fs-10 mb-0 mx-0 px-0'
                }}
            />
            <div className="mt-3 mx-0 px-0">
                <AdvanceTableFooter />
            </div>
        </AdvanceTableProvider>
    )

}

export default ConsensusChart