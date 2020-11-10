import React from 'react'
import * as USER_API from '../person/api/person-api'
import FormGroup from "reactstrap/es/FormGroup";
import Label from "reactstrap/es/Label";
import {Col, Row} from "reactstrap";
import Button from "react-bootstrap/Button";
import Input from "reactstrap/es/Input";
import Container from "reactstrap/es/Container";
import Cookies from "universal-cookie";
import { Redirect, withRouter } from 'react-router-dom';

class CaregiverEdit extends React.Component{

    emptyItem = {
        id: '',
        name: '',
        gender: '',
        address: '',
        birthDate: null,
        email:'',
        password:'',
        role:'caregiver'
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
            this.getCaregiver(this.props.match.params.id);
        else this.setState({
            method:"Add"
        });
    }

    getCaregiver(id){
        return USER_API.getPersonById(id, (result, status, err) =>{
            if(result !== null && status === 200){
                this.setState({item: result});
            }
        })
    }

    updateCaregiver(body){
        return USER_API.editCaregiver(body, (result, status, err) =>{
            if(result !== null && status === 200){
                console.log("Successful update");
            }
        })
    }
    addCaregiver(body){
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
        if(this.state.method === 'Edit')
            this.updateCaregiver(this.state.item);
        else
            this.addCaregiver(this.state.item);
        this.props.history.push('/profile');
    }

    render(){
        const {item} = this.state;
        const title = <h2>{this.state.method} Caregiver</h2>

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

                <Row>
                    <Col sm={{size: '4'}}>
                        <Button type={"submit"} onClick={this.handleSubmit}>  Submit </Button>
                    </Col>
                </Row>
            </Container>


        </div>);
    }

}

export default withRouter(CaregiverEdit);