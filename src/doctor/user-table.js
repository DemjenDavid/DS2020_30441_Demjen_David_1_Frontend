import React from "react";
import Table from "../commons/tables/table";
import Button from "reactstrap/es/Button";
import Link from "react-router-dom/Link";
import ButtonGroup from "reactstrap/es/ButtonGroup";
import {withRouter} from "react-router-dom";
import * as USER_API from '../person/api/person-api'

function deleteCaregiver(id){
    console.log(id);
    return USER_API.deleteCaregiver(id, (result, status, err)=>{
        if(result !== null && (status === 200 || status ===201)){
            console.log("Deleted caregiver: " + result);

        } else{
            this.setState(({
                errorStatus: status,
                error: err
            }));
        }
    });
}
function deletePatient(id){
    console.log(id);
    return USER_API.deletePatient(id, (result, status, err)=>{
        if(result !== null && (status === 200 || status ===201)){
            console.log("Deleted patient: " + result);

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
        Header: 'Role',
        accessor: 'role',
        show: false,
    },
    {
        Header: 'Name',
        accessor: 'name',
    },

    {
        Header: 'Birth Date',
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
                <Button color='primary' tag={Link} to={
                    ((cell.original.role === 'patient')?
                    "/patiente/": "/caregiver/") + cell.original.id}>Edit</Button>
                <Button color='danger' onClick={() => {
                    if(cell.original.role === 'patient')
                        deletePatient(cell.original.id)
                    else
                        deleteCaregiver(cell.original.id)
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

class UserTable extends React.Component {

    constructor(props) {
        super(props);
        this.reloadHandler = this.props.reloadHandler;
        this.state = {
            usertype:this.props.usertype,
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

export default withRouter(UserTable);