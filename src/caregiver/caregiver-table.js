import React from "react";
import Table from "../commons/tables/table";
import Button from "reactstrap/es/Button";
import Link from "react-router-dom/Link";
import ButtonGroup from "reactstrap/es/ButtonGroup";
import {withRouter} from "react-router-dom";

const columns = [
    {
        Header: 'ID',
        accessor: 'id',
        show: false,
    },
    {
        Header: 'Name',
        accessor: 'name',
    },

    {
        Header: 'Birth date',
        accessor: 'birthDate',
    },

    {
        Header: 'Address',
        accessor: 'address',
    },

    {
        Header: 'Actions',
        Cell: cell =>
            <ButtonGroup>
                <Button color='primary' tag={Link} to={"/patient/" + cell.original.id}>More</Button>
            </ButtonGroup>

    }

];
const filters = [
    {
        accessor: 'name',
    }
];

class CaregiverTable extends React.Component {
    constructor(props) {
        super(props);
        this.reloadHandler = this.props.reloadHandler;
        this.state = {
            tableData: this.props.tableData
        };
    }

    render() {
        let columns_type = columns;
        return(
            <Table
                data={this.state.tableData}
                columns={columns_type}
                search={filters}
                pageSize={10}
            />
        )
    }
}

export default withRouter(CaregiverTable);