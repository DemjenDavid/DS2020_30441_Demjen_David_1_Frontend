
import * as API_USERS from "../person/api/person-api"
import { Redirect, withRouter } from 'react-router-dom';
import React from 'react';
import APIResponseErrorMessage from "../commons/errorhandling/api-response-error-message";
import Cookies from "universal-cookie";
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
import DoctorContainer from "../doctor/doctor-container";
import PatientContainer from "../patient/patient-container";
import CaregiverContainer from "../caregiver/caregiver-container"

let cookie = new Cookies();

class Profile extends React.Component {
    
    constructor(props){
        super(props);
        //super();
        this.state = {
            userId: cookie.get('userId',{ path: '/' }),
            userRole: cookie.get('userRole',{ path: '/' }),
            userEmail: cookie.get('userEmail',{ path: '/' }),
            result : {},
            title:''
        };
        
        //this.setState
        console.log("Welcome "+this.state.userId+ " "+ this.state.userEmail + " "+this.state.userRole)
        if(this.state.userId == null)
        {
            this.props.history.push('/'); 
        }
        API_USERS.getPersonById(this.state.userId,(result, status, err)=>{
            this.setState({result:result});  
        });

        
        
    }

    getTitle = () => {
        switch(this.state.userRole) {
            case 'doctor':
                return("Dr");
              break;
            case 'patient':
                console.log(this.state.result.gender);
                if(this.state.result.gender === "male")
                return "Mr";
                else
                    if(this.state.result.gender === "female")
                    return "Ms";
                    else
                    return "";
              break;
            case 'caregiver':
                if(this.state.result.gender === "male")
                return "Mr";
                else
                    if(this.state.result.gender === "female")
                    return "Ms";
                    else
                    return "";
            default:
                return "";
          }
    }

    getProfile = () => {
        console.log("."+this.state.result.name);
        switch(this.state.userRole) {
            case 'doctor':
                return <DoctorContainer />;
              break;
            case 'patient':
                return <PatientContainer />;
              break;
            case 'caregiver':
                return <CaregiverContainer />;
            default:
              // code block
              return (<h4>
                  Error: invalid user role
              </h4>);
          }

    }
    capitalise = (s) => {
        if (typeof s !== 'string') return ''
        return s.charAt(0).toUpperCase() + s.slice(1)
    }

    render(){
        return(
        <div>
            <CardHeader>
                    <strong> {this.capitalise(this.state.userRole)} profile </strong>
            </CardHeader>
            <Container>
                <br/>
                    <Row>
                        <Col sm={{size: '8', offset: 1}}>
                            <h3>Welcome {this.getTitle() +' '+this.state.result.name}</h3>
                            <Row>
                                <Col>
                                    Born: {this.state.result.birthDate}
                                </Col>
                                <Col>
                                    {this.state.result.gender}
                                </Col> 
                            </Row>
                            <Row>
                                <Col>
                                    Address: {this.state.result.address}                               
                                </Col>
                            </Row>
                        </Col>
                    </Row>
                 <br/>
                {/* {this.getProfile()}  */}
            </Container>
            <hr></hr>
            <Container>
                {this.getProfile()}
            </Container>
        </div>
            
        );
    }



}

export default withRouter(Profile);