import React from 'react';
import APIResponseErrorMessage from "../commons/errorhandling/api-response-error-message";
import {
    Button,
    Card,
    CardHeader,
    Col,
    Container,
    Modal,
    ModalBody,
    ModalHeader,
    Row
} from 'reactstrap';

import { Redirect, withRouter } from 'react-router-dom';
import PersonForm from '../person/components/person-form';
import PersonTable from '../person/components/person-table'
import * as API_USER from '../person/api/person-api'
import MedicationTable from '../person/components/medication-table';



class DoctorContainer extends React.Component {

    constructor(props){
        super(props);
        this.toggleForm = this.toggleForm.bind(this);
        this.reload = this.reload.bind(this);
        this.state = {
            show:'',
            selected: false,
            collapseForm: false,
            isLoaded: false,
            tableData:[],
            errorStatus: 0,
            error: null
        };
    }
    componentDidMount() {
        switch(this.state.show) {
            case 'medication':
                this.setToMedication();
              break;
            case 'patient':
                this.setToPatients();
              break;
            case 'caregiver':
                this.setToCaregivers();
            default:
                  
          }
    }
    toggleForm() {
        this.setState({selected: !this.state.selected});
    }
    reload() {
        this.setState({
            isLoaded: false
        });
        this.toggleForm();
        this.fetchPersons();
    }
    setToPatients = () => {
        
        this.state.show = 'patient';
        console.log(this.state.show)
        return API_USER.getPatients((result, status, err) => {

            if (result !== null && status === 200) {
                this.setState({
                    tableData: result,
                    isLoaded: true
                });
                console.log(this.state.tableData)
            } else {
                this.setState(({
                    errorStatus: status,
                    error: err
                }));
            }
        });
    }
    setToCaregivers = ()=>{
        this.state.show = 'caregiver';
        console.log(this.state.show);
        return API_USER.getCaregivers((result, status, err) => {

            if (result !== null && status === 200) {
                this.setState({
                    tableData: result,
                    isLoaded: true
                });
                console.log(this.state.tableData)
            } else {
                this.setState(({
                    errorStatus: status,
                    error: err
                }));
            }
        });
    }
    setToMedication = () => {
        this.state.show = 'medication';
        console.log(this.state.show);
        return API_USER.getMedication((result, status, err) => {

            if (result !== null && status === 200) {
                this.setState({
                    tableData: result,
                    isLoaded: true
                });
                console.log(this.state.tableData)
            } else {
                this.setState(({
                    errorStatus: status,
                    error: err
                }));
            }
        });
    }

    render() {
        return(
            <div>
            <Container>
                <Row >
                    <Col style={{textAlign:"center"}}>
                        <Button onClick={this.setToPatients}>
                            Patients
                        </Button>
                    </Col>
                    <Col style={{textAlign:"center"}}>
                        <Button onClick={this.setToCaregivers}>
                            Caregivers
                        </Button>
                    </Col>
                    <Col style={{textAlign:"center"}}> 
                        <Button onClick={this.setToMedication}>
                            Medication
                        </Button>
                    </Col>    
                    <Col style={{textAlign:"center"}}> 
                        <Button disabled={!this.state.isLoaded} onClick={this.toggleForm} >
                            Add
                        </Button>
                    </Col> 
                </Row>
                <br></br>
                <Row>
                    <Col>
                        {this.state.show==="patient"&&<PersonTable tableData = {this.state.tableData}/>}
                        {this.state.show==="caregiver"&&<PersonTable tableData = {this.state.tableData}/>}
                        {this.state.show==="medication"&&<MedicationTable tableData = {this.state.tableData}/>}
                        {this.state.errorStatus > 0 && <APIResponseErrorMessage
                                                            errorStatus={this.state.errorStatus}
                                                            error={this.state.error}
                                                        />   }
                    </Col>
                </Row>
            </Container>
            <Modal isOpen={this.state.selected} toggle={this.toggleForm}
                       className={this.props.className} size="lg">
                    <ModalHeader toggle={this.toggleForm}> Add Person: </ModalHeader>
                    <ModalBody>
                        <PersonForm reloadHandler={this.reload}/>
                    </ModalBody>
            </Modal>
        </div>
        );
    }
}

export default withRouter(DoctorContainer)