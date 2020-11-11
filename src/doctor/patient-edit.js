import React from 'react'
import * as USER_API from '../person/api/person-api'
import FormGroup from "reactstrap/es/FormGroup";
//import {FormGroup, FormControl} from "react-bootstrap";
import Label from "reactstrap/es/Label";
import {Col, Row} from "reactstrap";
import Button from "react-bootstrap/Button";
import Input from "reactstrap/es/Input";
import Container from "reactstrap/es/Container";
import Cookies from "universal-cookie";
import { Redirect, withRouter } from 'react-router-dom';
import * as MED_API from "./medication-api";
import {getMedications} from "./medication-api";

class PatientEdit extends React.Component{

    emptyItem = {
        id: '',
        name: '',
        gender: '',
        address: '',
        birthDate: null,
        email:'',
        password:'',
        role:'patient',
        medicalPlan:false,
        userCredentialId: '',
        caregiverId: '',
        doctorId: '',
        medicalRecord: '',
        period: '',
        medication: '',
        medications:[],
        caregiver:'',
    }

    constructor(props){
        super(props);
        this.state = {
            method:"Edit",
            item: this.emptyItem,
            meds:[],
            caregivers:[]
            //treatment: this.emptyTreatment
        };
        this.handleSubmit = this.handleSubmit.bind(this);
        this.handleChange = this.handleChange.bind(this);

        USER_API.getCaregivers((result, status, err) =>{
            this.setState({
                caregivers:result
            })
        });

        MED_API.getMedications((result, status, err) => {
            this.setState({
                meds:result

            })
        });
        //this.setMedicationAndCaregiver();
    }

    componentWillMount() {
        let cookie = new Cookies();
        let role = cookie.get('userRole', {path:'/'});
        if(role !== "doctor"){
            this.props.history.push('/');
        }
        this.state.item.doctorId = cookie.get('userId',{path:'/'});
    }

    componentDidMount() {
        if(this.props.match.params.id!=0)
        {
            this.getPatient(this.props.match.params.id);
            //this.setMedicationAndCaregiver();
            }
        else this.setState({
            method:"Add"
        });
    }
    setMedicationAndCaregiver(){
        if(this.state.item.caregiverId!==null)
            USER_API.getEmployeeById(this.state.item.caregiverId,(result, status, err) =>{
                console.log(result);
                this.state.item.caregiver = result.name;
                this.setState(this.state);

        });
        if(this.state.item.medications!=[]){
            console.log(this.state.item.medications);
            this.state.item.medication = '';
            this.state.item.medications.forEach(med=>{
                this.state.item.medication += med.name + ', ';
                this.setState(this.state);
            });
        }

    }
    getPatient(id){
        return USER_API.getPersonById(id, (result, status, err) =>{
            if(result !== null && status === 200){
                this.setState({item: result});
                USER_API.getTreatment(this.state.item.id,(result, status, err)=>{
                    this.state.item.medicalPlan = result.medicalPlan;
                    this.state.item.caregiverId = result.caregiverId;
                    this.state.item.medicalRecord = result.medicalRecord;
                    this.state.item.period = result.period;
                    this.state.item.medications = result.medications;
                    this.setMedicationAndCaregiver();
                })

            }
        })
    }

    updatePatient(body){
        return USER_API.editPatient(body, (result, status, err) =>{
            if(result !== null && status === 200){
                console.log("Successful update");
            }
        })
    }
    updateTreatment(body){
        return USER_API.updateMedicalPlan(body,(result, status, err) =>{
            if(result !== null && status === 200){
                console.log("Successful update");
            }
        })
    }
    addPatient(body){
        return USER_API.addUser(body, (result, status, err) =>{
            if(result !== null && status === 200){
                console.log("Successful add");
            }
        })
    }
    handleChange(event){
        const target = event.target;
        const value = target.value;
        const name = target.name;
        let item = {...this.state.item};
        item[name] = value;
        this.setState({item});
    }

    handleSubmit(event){
        event.preventDefault();
        const {item} = this.state.item;
        console.log(this.state.item);
        let patient = {
            "id": this.state.item.id,
            name: this.state.item.name,
            gender: this.state.item.gender,
            address: this.state.item.address,
            birthDate: this.state.item.birthDate,
            email:this.state.item.email,
            password:this.state.item.password,
            role:'patient'
        };
        console.log(patient);
        let cookie = new Cookies();
        let treatment = {
            id:this.state.item.id,
            medicalPlan:true,
            userCredentialId: this.state.item.id,
            caregiverId: this.state.item.caregiverId,
            doctorId: cookie.get('userId',{path:'/'}),
            medicalRecord: this.state.item.medicalRecord,
            period: this.state.item.period,
            medications: []
        };
        if(this.state.method === 'Edit')
        {
            this.updatePatient(patient);

            //find caregiver and set medications
            this.state.caregivers.forEach(careg =>{
                if(careg.email == this.state.item.caregiver || careg.name == this.state.item.caregiver)
                {
                    treatment.caregiverId = careg.id;

                }
            });


            let ms = this.state.item.medication.toString().split(", ");

            ms.forEach(m=>{
                this.state.meds.forEach(medicine => {
                    if(m == medicine.name)
                    {
                        console.log(medicine)
                        treatment.medications.push(medicine);
                    }
                })
            })
            console.log(treatment)
            this.updateTreatment(treatment);
        }
        else
            this.addPatient(patient);
        this.props.history.push('/profile');
    }

    render(){
        const {item} = this.state;
        const title = <h2>{this.state.method} Patient</h2>

        return (<div>
            <Container>
                {title}
                <FormGroup>
                    <Label for="name">Name</Label>
                    <Input type="text" name="name" id="nameField" value={item.name || ''}
                           onChange={this.handleChange} autoComplete="name"/>
                </FormGroup>

                <FormGroup>
                    <Label for="address">Address</Label>
                    <Input type="text" name="address" id="addressField" value={item.address || ''}
                           onChange={this.handleChange} autoComplete="address"/>
                </FormGroup>

                <FormGroup>
                    <Label for="birthDate">Birth Date</Label>
                    <Input
                        type="date" name="birthDate" id="birthDateField" value={item.birthDate || ''}
                        onChange={this.handleChange} autoComplete="birthDate"/>
                </FormGroup>

                <FormGroup>
                    <Label for="gender">Gender</Label>
                    <Input
                        type="text" name="gender" id="genderField" value={item.gender || ''}
                        onChange={this.handleChange} autoComplete="gender"/>
                </FormGroup>
                <FormGroup>
                    <Label for="email">Email</Label>
                    <Input
                        type="text" name="email" id="emailField" value={item.email || ''}
                        onChange={this.handleChange} autoComplete="email"/>
                </FormGroup>
                <FormGroup>
                    <Label for="password">Password</Label>
                    <Input
                        type="text" name="password" id="passwordField" value={item.password || ''}
                        onChange={this.handleChange} autoComplete="password"/>
                </FormGroup>

                    <Container>
                    <FormGroup>
                        <Label for="medicalRecord">Medical Record</Label>
                        <Input
                            type="text" name="medicalRecord" id="medicalRecord" value={item.medicalRecord || ''}
                            onChange={this.handleChange} autoComplete="medicalRecord"/>
                    </FormGroup>
                    <FormGroup>
                        <Label for="period">Period</Label>
                        <Input
                            type="text" name="period" id="period" value={item.period || ''}
                            onChange={this.handleChange} autoComplete="period"/>
                    </FormGroup>
                    <FormGroup>
                    <Label for="medication">Medication</Label>
                    <Input
                    type="text" name="medication" id="medication" value={item.medication || ''}
                    onChange={this.handleChange} autoComplete="medication"/>
                    </FormGroup>
                    <FormGroup>
                    <Label for="caregiver">Caregiver</Label>
                    <Input
                    type="text" name="caregiver" id="caregiver" value={item.caregiver || ''}
                    onChange={this.handleChange} autoComplete="caregiver"/>
                    </FormGroup></Container>




                <Row>
                    <Col sm={{size: '4'}}>
                        <Button type={"submit"} onClick={this.handleSubmit}>  Submit </Button>
                    </Col>
                </Row>
            </Container>


        </div>);
    }

}

export default withRouter(PatientEdit);