import React from "react";
import Table from "../commons/tables/table";
import Button from "reactstrap/es/Button";
import Link from "react-router-dom/Link";
import ButtonGroup from "reactstrap/es/ButtonGroup";
import {withRouter} from "react-router-dom";
import * as MED_API from './medication-api';

function removeMedication(id){
    console.log(id);
    return MED_API.deleteMedication(id, (result, status, err)=>{
        if(result !== null && (status === 200 || status ===201)){
            console.log("Deleted medication: " + result);

        } else{
            this.setState(({
                errorStatus: status,
                error: err
            }));
        }
    });
}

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
        Header: 'Dosage',
        accessor: 'dosage',
    },

    {
        Header: 'Side Effects',
        accessor: 'sideEffects',
    },

    {
        Header: 'Actions',
        Cell: cell =>
            <ButtonGroup>
                <Button color='primary' tag={Link} to={"/medication/" + cell.original.id}>Edit</Button>
                <Button color='danger' onClick={() => {
                    removeMedication(cell.original.id);
                    window.location.reload(false);
                }}>Delete</Button>

            </ButtonGroup>

    }

];
const filters = [
    {
        accessor: 'name',
    }
];

class MedicationTable extends React.Component {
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

export default withRouter(MedicationTable);