import React from "react";
import Table from "../../commons/tables/table";



const columns = [
    {
        Header: 'Name',
        accessor: 'name',
    },
    {
        Header: 'Birthday',
        accessor: 'birthDate',
    },
    {
        Header: 'Gender',
        accessor: 'gender',
    },
    {
        Header: 'Address',
        accessor: 'address',
    }

];

const filters = [
    {
        accessor: 'name',
    }
];

class PersonTable extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            table_type : 'person',
            tableData: this.props.tableData
        };
        console.log("From pt ", this.state.tableData)
    }

    render() {
        return (
            <Table
                data={this.state.tableData}
                columns={columns}
                search={filters}
                pageSize={10}
            >

            </Table>
        )
    }
}

export default PersonTable;