import AdvanceTable from "components/common/advance-table/AdvanceTable";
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
        accessorKey: 'title',
        header: 'Title',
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
        direction: 'F1',
        title: 'Sequence Forward',
        sequence: 'Sequence'
    },
    {
        direction: '1R',
        title: 'Sequence Reverse',
        sequence: 'Sequence'
    },
    {
        direction: '2F',
        title: 'Sequence Forward',
        sequence: 'Sequence'
    },
    {
        direction: '2R',
        title: 'Sequence Reverse',
        sequence: 'Sequence'
    },
    {
        direction: '3F',
        title: 'Sequence Forward',
        sequence: 'Sequence'
    },
    {
        direction: '3R',
        title: 'Sequence Reverse',
        sequence: 'Sequence'
    }
];

function BulAction() {
    const { getSelectedRowModel } = useAdvanceTableContext();
    return (
        <Row className=" justify-content-start mb-3">
            <Col xs={4} sm="auto" className="d-flex align-items-start pe-0">
                <h5 className="fs-9 mb-0 text-nowrap py-2 py-xl-0">
                    {
                        getSelectedRowModel().rows.length > 0 ?
                            'You have selected ' + getSelectedRowModel().rows.length + ' rows'
                            :
                            'Select Pairs '
                    }
                </h5>
            </Col>

            <Col xs={8} sm="auto" className="ms-auto text-end ps-0">
                {getSelectedRowModel().rows.length > 0 ? (
                    <div className="d-flex">

                        <Button
                            type="button"
                            variant="falcon-default"
                            size="sm"
                            className="ms-2"
                        >
                            Pair
                        </Button>
                    </div>
                ) : (
                    <div id="orders-actions">
                        <IconButton
                            variant="falcon-default"
                            size="sm"
                            icon="plus"
                            transform="shrink-3"
                            className='me-2'
                        >
                            <span className="d-none d-sm-inline-block ms-1">New</span>
                        </IconButton>
                        <IconButton
                            variant="falcon-default"
                            size="sm"
                            icon="external-link-alt"
                            transform="shrink-3"
                        >
                            <span className="d-none d-sm-inline-block ms-1">Export</span>
                        </IconButton>
                    </div>
                )}
            </Col>
        </Row>
    );
};

function UnpairedChart() {

    const table = useAdvanceTable({
        data,
        columns,
        sortable: true,
        selection: true,
        pagination: true,
        perPage: 5,
        selectionColumnWidth: 30
    });

    return (
        <AdvanceTableProvider {...table}>
            <BulAction />
            <AdvanceTable
                headerClassName="bg-200 text-nowrap align-middle"
                rowClassName="align-middle white-space-nowrap"
                tableProps={{
                    striped: true,
                    className: 'fs-10 mb-0 overflow-hidden'
                }}
            />
        </AdvanceTableProvider>
    )
}
export default UnpairedChart

