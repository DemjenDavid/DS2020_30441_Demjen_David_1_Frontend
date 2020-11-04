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
import Cookies from "universal-cookie";
import { array } from 'prop-types';
import {getTreatment} from "../person/api/person-api";
import {forEach} from "react-bootstrap/ElementChildren";

let cookie = new Cookies();

class CaregiverContainer extends React.Component {
    

    constructor(props){
        super(props);
        this.state = {
            userId: cookie.get('userId',{ path: '/' }),
            patients:[],
            errorStatus: 0,
            error: null,
            treatments : {},
        };
        if(this.state.userId == null)
        {
            this.props.history.push('/'); 
        }
        API_USER.getPatientsOfCaregiver(this.state,(result, status, err)=>{
            this.setState({
                patients:result,
            });

        })
        getTreatment()
    }


    getPatients = () => {
        if(this.state.patients.length > 0)
        {
            
            return this.state.patients.map(function(patient){

                return(
                    <Row style = {{justifyContent:"center"}}>
                        <Row>
                            <Col>
                            Name: {(patient.name!=null)?
                                        patient.name : '-'
                                        }
                            </Col>
                            <Col>
                            Gender: {(patient.gender!=null)?
                                        patient.gender : '-'
                                        }
                            </Col>
                            <Col>
                            Birth date: {(patient.birthDate!=null)?
                                        patient.birthDate : '-'
                                        }
                            </Col>
                            <Col>
                            Address: {(patient.address!=null)?
                                        patient.address : '-'
                                        }
                            </Col>

                            <Row>

                            </Row>
                        </Row>
                    </Row>
                );
            })
        }
        else{
            return(
                <Row style={{justifyContent:"center"}}>
                <h5>
                    You dont have any patients assigned to you yet.
                </h5>
                </Row>
                
            )
        }
    }

    render(){
        return(
            <div>
                <Col>
                <h4>
                    Your patients:
                </h4>
                </Col>
                {this.state.patients.length > 0 && <PersonTable tableData = {this.state.patients}/>}
            </div>
        );
    }
}

export default withRouter(CaregiverContainer)