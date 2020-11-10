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
import Cookies from "universal-cookie";
import { array } from 'prop-types';

let cookie = new Cookies();

class PatientContiner extends React.Component {

    constructor(props){
        super(props);
        this.state = {
            userId: cookie.get('userId',{ path: '/' }),
            doctorId: null,
            caregiverId: null,
            medications:[],
            errorStatus: 0,
            error: null,
            result : {},
            doctor: {},
            caregiver: {}
        };
        if(this.state.userId == null)
        {
            this.props.history.push('/'); 
        }
       this.makeApiCalls();
    }
    async makeApiCalls(){
        await API_USER.getMedicalPlan(this.state.userId,(result, status, err)=>{
            this.setState({
                result:result,
                doctorId:result.doctorId,
                caregiverId: result.caregiverId,
                medications: result.medications
            });
            if(this.state.doctorId != null)
                API_USER.getEmployeeById(this.state.doctorId,(result, status, err)=>{
                    this.setState({
                        doctor:result
                    });
                    console.log(result);
                });
            if(this.state.caregiverId != null)
                API_USER.getEmployeeById(this.state.caregiverId,(result, status, err)=>{
                    this.setState({
                        caregiver:result
                    });
                });
        });

    }
    getMeds = () => {
        
        if(this.state.medications.length > 0)
        {
            console.log(this.state.medications)
            return this.state.medications.map(function(med){
                return(
                    <Row>
                        <Col>
                        Name: {med.name}
                        </Col>
                        <Col>
                        Dosage: {med.dosage}
                        </Col>
                        <Col>
                        Side effects: {med.sideEffects}
                        </Col>
                    </Row>
                )
            })
        }
        else
            return('-');
    }

    getTreatment = () => {
        if(this.state.result.medicalPlan)
        {
            return(
                <div>
                <Row>
                    <h4>
                        Medical history: {(this.state.result.medicalRecord!=null)?
                                        this.state.result.medicalRecord : '-'
                                        }
                    </h4>
                </Row>    
                <Row>
                    <h4>
                        Doctor: {(this.state.result.doctorId!=null)?
                                        this.state.doctor.name : '-'
                                        }
                    </h4>
                </Row>    
                <Row>
                    <h4>
                       Caregiver: {(this.state.result.caregiverId!=null)?
                                        this.state.caregiver.name : '-'
                                        }
                    </h4>
                </Row>
                <Row>
                    <h4>
                        Treatment period: {(this.state.result.period!=null)?
                                        this.state.result.period : '-'
                                        }
                    </h4>
                </Row> 
                <Row>
                    <h4>
                        Medications:
                    </h4>
                </Row>
                {this.getMeds()}

                </div>
                
            );
        }
        else{
            return(
                <Row style={{justifyContent:"center"}}>
                <h5>
                    Your medical plan is not yet ready. Please check back later.
                </h5>
                </Row>
                
            );
        }
    }

    render() {
        return(
            <div>
                {this.getTreatment()}
            </div>
        );
    }
}

export default withRouter(PatientContiner)