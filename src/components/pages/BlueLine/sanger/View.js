import { render } from '@testing-library/react';
import AdvanceTable from 'components/common/advance-table/AdvanceTable';
import AdvanceTableFooter from 'components/common/advance-table/AdvanceTableFooter';

import AdvanceTableExamples from 'components/doc-components/AdvanceTableExamples';
import useAdvanceTable from 'hooks/useAdvanceTable';
import AdvanceTableProvider from 'providers/AdvanceTableProvider';
import React from 'react';
import { Button, Card, Col, Form, Row } from 'react-bootstrap';
import MyDropzone from '../components/Dropzone';

const columns = [
    {
        accessorKey: 'title',
        header: 'Title',
        meta: {
            headerProps: { className: 'text-900' }
        },
    },

    {
        accessorKey: 'id',
        header: 'ID',
        meta: {
            headerProps: { className: 'text-900' }
        },
    },
    {
        accessorKey: 'date',
        header: 'Date',
        meta: {
            headerProps: { className: 'text-900' }
        },
    },
    {
        accessorKey: 'owner',
        header: 'Owner',
        meta: {
            headerProps: { className: 'text-900' }
        },
    },
    {
        accessorKey: 'Source',
        header: 'Source',
        meta: {
            headerProps: { className: 'text-900' }
        },

    }
];
const title = 'Example Title';
const id = 'Example ID';
const date = 'Example Date';
const owner = 'Example Owner';
const source = 'Example Source';

const data = [
    {
        title: title,
        id: id,
        date: date,
        owner: owner,
        source: 'source',

    },
    {
        title: title,
        id: id,
        date: date,
        owner: owner,
        source: source,

    },
    {
        title: title,
        id: id,
        date: date,
        owner: owner,
        source: source,

    },
    {
        title: title,
        id: id,
        date: date,
        owner: owner,
        source: source,

    },
    {
        title: title,
        id: id,
        date: date,
        owner: owner,
        source: source,

    },
    {
        title: title,
        id: id,
        date: date,
        owner: owner,
        source: source,

    },
]
function SelectTable() {
    const table = useAdvanceTable({
        data,
        columns,
        sortable: true,
        pagination: true,
        perPage: 5
    });
    return (
        <AdvanceTableProvider {...table}>

            <AdvanceTable
                headerClassName="bg-200 text-nowrap align-middle"
                rowClassName="align-middle white-space-nowrap"
                tableProps={{
                    bordered: true,
                    striped: true,
                    className: 'fs-10 mb-0'
                }}
            />
            <div className="mt-3">
                <AdvanceTableFooter />
            </div>
        </AdvanceTableProvider>
    )

}


const View = () => {
    return (
        <Row className='mx-0 px-0 align-content-center justify-content-center flex-fill'>
            <Card className='pt-3'>
                <Row className='' >
                    <h4>Sequences</h4>
                </Row>
                <Row>

                    <SelectTable className='mx-0 px-0 '
                        style={{}}
                    />
                </Row>

            </Card>
        </Row>

    );
};
export default View;