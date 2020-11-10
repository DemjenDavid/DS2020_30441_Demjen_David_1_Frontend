import React from 'react'
import * as MED_API from "./medication-api"
import FormGroup from "reactstrap/es/FormGroup";
import Label from "reactstrap/es/Label";
import {Col, Row} from "reactstrap";
import Button from "react-bootstrap/Button";
import Input from "reactstrap/es/Input";
import Container from "reactstrap/es/Container";
import Cookies from "universal-cookie";
import { Redirect, withRouter } from 'react-router-dom';

class MedicationEdit extends React.Component{

    emptyItem = {
        id: '',
        name: '',
        sideEffects: '',
        dosage: ''
    };

    constructor(props){
        super(props);
        this.state = {
            method:"Edit",
            item: this.emptyItem
        };


        this.handleSubmit = this.handleSubmit.bind(this);
        this.handleChange = this.handleChange.bind(this);


    }

    componentWillMount() {
        let cookie = new Cookies();
        let role = cookie.get('userRole', {path:'/'});
        if(role !== "doctor"){
            this.props.history.push('/');
        }
    }

    componentDidMount() {
        if(this.props.match.params.id!=0)
            this.getMedication(this.props.match.params.id);
        else this.setState({
            method:"Add"
        });
    }

    getMedication(id){
        return MED_API.findById(id, (result, status, err) =>{
            if(result !== null && status === 200){
                this.setState({item: result});
            }
        })
    }

    updateMedication(medication){
        return MED_API.editMedication(medication, (result, status, err) =>{
            if(result !== null && status === 200){
                console.log("Successful update");
            }
        })
    }
    addMedication(medication){
        return MED_API.addMedication(medication, (result, status, err) =>{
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
        const {item} = this.state;
        if(this.state.method === 'Edit')
            this.updateMedication(item);
        else
            this.addMedication(item);
        this.props.history.push('/profile');
    }

    render(){
        const {item} = this.state;
        const title = <h2>{this.state.method} Medication</h2>

        return (<div>
            <Container>
                {title}
                <FormGroup>
                    <Label for="name">Name</Label>
                    <Input type="text" name="name" id="nameField" value={item.name || ''}
                           onChange={this.handleChange} autoComplete="name"/>
                </FormGroup>

                <FormGroup>
                    <Label for="sideEffects">Side Effects</Label>
                    <Input type="textarea" name="sideEffects" id="sideEffectsField" value={item.sideEffects || ''}
                           onChange={this.handleChange} autoComplete="sideEffects"/>
                </FormGroup>

                <FormGroup>
                    <Label for="dosage">Dosage</Label>
                    <Input
                           type="textarea" name="dosage" id="dosageField" value={item.dosage || ''}
                           onChange={this.handleChange} autoComplete="dosage"/>
                </FormGroup>

                <Row>
                    <Col sm={{size: '4'}}>
                        <Button type={"submit"} onClick={this.handleSubmit}>  Submit </Button>
                    </Col>
                </Row>
            </Container>


        </div>);
    }

}

export default withRouter(MedicationEdit);