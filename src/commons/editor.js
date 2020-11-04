import React, { Component } from 'react';
import { Link, withRouter } from 'react-router-dom';
import { Button, Container, Form, FormGroup, Input, Label } from 'reactstrap';
import * as API_PERSON from '../person/api/person-api'
import Cookies from "universal-cookie";

let cookie = new Cookies();

class Editor extends Component {


    constructor(props) {
        super(props);
        this.state = {
            patientId:props.match.params.id,
            doctorId:cookie.get('userId',{ path: '/' }),
            userCredentialId: {},
            caregiverId:{},
            doctor:{},
            birthDate:null,
            address:"",
            name:"",
            caregiverName:"",
            medicalRecord:"",
            medicalPlan:true,
            request:{}
        };

        let user = { userId:this.props.match.params.id }
        API_PERSON.getPersonById(user,(result, status, err)=> {
            this.setState({
                patient: result,
                name:result.name,
                birthDate:result.birthDate,
                address:result.address,
            });
        });
        API_PERSON.getTreatment(user.userId,(result, status, err)=> {
            this.setState({
                caregiver: result.caregiverId,
                doctor:result.doctorId,
                medicalRecord:result.medicalRecord,
                period:result.period,
                caregiverName:(result.caregiverId!==null)?result.caregiverId.name:"",
            });
        });

    }


    handleRecordChange = (e) => {
        this.setState({medicalRecord: e.target.value});
    }
    handlePeriodChange = (e) => {
        this.setState({period: e.target.value});
    }
    handleCaregiverChange = (e) => {
        this.setState({caregiverName: e.target.value});
    }
    handleNameChange = (e) => {
        this.setState({name:e.target.value});
    }
    handleAddressChange = (e) => {
        this.setState({address:e.target.value});
    }
    handleBirthDateChange = (e) => {
        this.setState({birthDate:e.target.value});
    }

    handleSubmit = (event)=>{
        event.preventDefault();
        const {item} = this.state;
        console.log(this.state);

        this.setState(
            {request: {
                    userCredentialId: this.state.userCredentialId,
                    medicalRecord: "anything",
                    medicalPlan: true,
                    doctorId: this.state.doctorId,
                    caregiverId: this.state.caregiverId,
                    period: this.state.period
                },}
        );
        console.log("request: "+this.state.request);
        API_PERSON.updateMedicalPlan(this.state,(result, status, err)=> {
            console.log(result);
        });

    }

    render() {


        return <div>

            <Container>
                Add treatment plan
                <form>
                    <p>
                        <input type='text' placeholder='name' name='name' value={this.state.name} onChange={this.handleNameChange} />
                    </p>
                    <p>
                        <input type='text' placeholder='birthDate' name='birthDate' value={this.state.birthDate} onChange={this.handleBirthDateChange} />
                    </p>
                    <p>
                        <input type='text' placeholder='address' name='address' value={this.state.address} onChange={this.handleAddressChange} />
                    </p>
                    <p>
                        <input type='text' placeholder='medical record' name='medicalRecord' value={this.state.medicalRecord} onChange={this.handleRecordChange} />
                    </p>
                    <p>
                        <input type='text' placeholder='treatment period' name='period' value={this.state.period} onChange={this.handlePeriodChange} />
                    </p>
                    <p>
                        <input type='text' placeholder='caregiver name' name='caregiverName' value={this.state.caregiverName} onChange={this.handleCaregiverChange} />
                    </p>
                    <p>
                        <button type="button" onClick={this.handleSubmit}>Save</button>
                    </p>
                </form>
            </Container>
        </div>
    }
}

export default withRouter(Editor);