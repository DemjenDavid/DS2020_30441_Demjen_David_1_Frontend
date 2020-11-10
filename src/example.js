import ReactTable from "react-table";
import * as React from "react";
import {FormGroup, Input, Label, Modal, ModalBody, ModalHeader} from "reactstrap";

class MyTable extends React.Component {
    constructor(props){
        super(props);
        this.state = {
            personData: {
                firstName: '',
                lastName: '',
                id: ''
},
            visible: false
}
        this.handleButtonClick = this.handleButtonClick.bind(this);
    }
    render() {
        return (
            <div>
                <ReactTable
data={this.makeData()}columns={[
                        {
                            Header: "ID",
                            accessor: "identifier",
                            width: 50
},
                        {
                            Header: "First Name",
                            accessor: "firstName",
                            width: 50
},
                        {
                            Header: "Last Name",
                            accessor: "lastName",
                            width: 200
},
                        {
                            header: 'Drugs',
                            accessor: 'drugs',
                            Cell: ({row}) => {
                                let output = '';
                                row.drugs.forEach(drug=> {
                                    output = output.concat(drug.drug);
                                output = output.concat(', ')});
                                return output;
                            }
                        },
                        {
                            Header: "Edit",
                            id: "id",
                            Cell: ({ row }) => (
                                <button onClick={e => this.handleButtonClick(e, row)}>
                                    Edit
                                </button>
                            )
                        }
                    ]}defaultPageSize={10}showPaginationBottom
/>
                {this.state.visible && <Modal isOpen={this.state.visible}className={this.props.className}size="lg">
                    <ModalHeader> Add Person: </ModalHeader>
                    <ModalBody>
                        <FormGroup id='fname'>
                            <Label for='nameField'> Name: </Label>
                            <Input name='name' value={this.state.personData.firstName}/>
                        </FormGroup>
                        <FormGroup id='lname'>
                            <Label for='lnameField'> Last Name: </Label>
                            <Input name='lastname' value={this.state.personData.lastName}/>
                        </FormGroup>
                        <FormGroup id='identifier'>
                            <Label for='idField'> Identifier: </Label>
                            <Input name='identifier' value={this.state.personData.id}/>
                        </FormGroup>
                    </ModalBody>
                </Modal>}
                            </div>
    );
    }
    makeData() {
         return [
            {
                "firstName": "john",
                "lastName": "smith",
                "age": 16,
                "identifier": 1,
                "drugs": [
                    {
                        drug:'algocalmin'
},
                    {
                        drug: 'nurofen'
}
                ]
            },
            {
                "firstName": "ann",
                "lastName": "doe",
                "age": 17,
                "identifier": 2,
                "drugs": [
                    {
                        drug:'algocalmin'
},
                    {
                        drug: 'nurofen'
}
    ]
            }
        ]
    }
    handleButtonClick = (e, row) => {
        console.log(row.id);
        this.setState({ visible: true,
        personData: {
            firstName: row.firstName,
            lastName: row.lastName,
            id: row.identifier
}});
    };

}
export default MyTable