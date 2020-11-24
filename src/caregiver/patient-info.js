import React from "react";
import {withRouter} from "react-router-dom";
import * as API_USER from "../person/api/person-api";
import {Col, Row} from "reactstrap";
import Cookies from "universal-cookie";
import Container from "reactstrap/es/Container";
import SockJS from "sockjs-client";
import Stomp from 'stompjs';
const ENDPOINT = "https://ds2020-demjen-david-2-consumer.herokuapp.com/gs-guide-websocket";
let sock;
let cookie = new Cookies();

class PatientInfo extends React.Component {
    constructor(props) {
        super(props);
        this.state ={
            userId: cookie.get('userId',{ path: '/' }),
            patient:{},
            doctor:{},
            doctorId:null,
            treatment:{},
            medications:[],
            errorStatus: 0,
            error: null,
            activities: [] 
        };
        if(this.state.userId == null)
        {
            this.props.history.push('/');
        }
        console.log(this.props)
        API_USER.getEmployeeById(this.props.match.params.id,(result, status, err)=>{
            this.setState({
                    patient: result
                }
            );
        });
        API_USER.getMedicalPlan(this.props.match.params.id,(result, status, err)=>{
            this.setState({
                treatment:result,
                doctorId:result.doctorId,
                medications: result.medications
            });
            if(this.state.doctorId != null)
                API_USER.getEmployeeById(this.state.doctorId,(result, status, err)=>{
                    this.setState({
                        doctor:result
                    });
                    console.log(result);
                });
        });
        API_USER.getActivities(this.props.match.params.id,(result, status, err)=>{
            this.setState({
                    activities: result
                }
            );
        });
        sock = new SockJS(ENDPOINT);
        // sock.onopen = function() {
        //     console.log('Connected');
        // };
        // sock.onclose = function() {
        //     console.log('close');
        // };
        let stompClient = Stomp.over(sock);
        stompClient.connect({}, function (frame) {
            console.log("Connected: "+frame)
            stompClient.subscribe('/topic/message', function (message) {
                alert(JSON.parse(message.body).content);
                console.log(message)
            });
        });

    }


    // componentWillMount(){
    //     sock = new SockJS(ENDPOINT);
    //     // sock.on('connect', function (){
    //     //     console.log("Connected...")
    //     // });
    //     // sock.on('event', function(data){
    //     //     console.log(data)
    //     // });
    //     sock.onopen = function() {
    //         console.log('Connected');
    //     };
    //
    //     // sock.onmessage = function(e) {
    //     //     console.log('Message: ', e.data);
    //     //     sock.close();
    //     // };
    //
    //
    //     sock.onclose = function() {
    //         console.log('close');
    //     };
    //     let stompClient = Stomp.over(sock);
    //     stompClient.connect({}, function (frame) {
    //         console.log("Connected: "+frame)
    //         stompClient.subscribe('/topic/message', function (greeting) {
    //             console.log(greeting)
    //         });
    //     });
    //
    // }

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
        if(this.state.treatment.medicalPlan)
        {
            return(
                <div>
                    <Row>
                        <h4>
                            Medical history: {(this.state.treatment.medicalRecord!=null)?
                            this.state.treatment.medicalRecord : '-'
                        }
                        </h4>
                    </Row>
                    <Row>
                        <h4>
                            Doctor: {(this.state.doctorId!=null)?
                            this.state.doctor.name : '-'
                        }
                        </h4>
                    </Row>
                    <Row>
                        <h4>
                            Treatment period: {(this.state.treatment.period!=null)?
                            this.state.treatment.period : '-'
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
                        Medical plan is not yet ready. Please check back later.
                    </h5>
                </Row>

            );
        }
    }
    getActivity(){
        if(this.state.activities.length > 0)
        {
            this.state.activities.reverse();
            console.log(this.state.activities)
            
            return this.state.activities.map(function(act){
                return(
                    <Row>
                        <Col>
                            {act.activity}
                        </Col>
                        <Col>
                            {act.startDate}
                        </Col>
                        <Col>
                            {act.endDate}
                        </Col>
                    </Row>
                )
            })
        }
        else
            return('');


    }
    render() {
        return (
            <div >
                <Container>
                        <h3>
                            {this.state.patient.name}
                        </h3>
                        <Row>
                            <Col>
                                Born: {this.state.patient.birtDate}
                            </Col>
                            <Col>
                                {this.state.patient.gender}
                            </Col>
                        </Row>
                        <Row>
                            <Col>
                                Address: {this.state.patient.address}
                            </Col>
                        </Row>
                        <hr></hr>
                        <Row>
                            <Col>
                                {this.getTreatment()}
                            </Col>

                        </Row>
                        <hr></hr>
                        {
                            (this.state.activities.length > 0) ?
                            <div>
                            <Row>
                                <h4>
                                    Activities:
                                </h4>
                            </Row>
                            <Row>
                                <Col>
                                    Activity:
                                </Col>
                                <Col>
                                    Start date:
                                </Col>
                                <Col>
                                    End date:
                                </Col>
                            </Row>
                            </div>   : ''
                        }
                        <Row>
                            <Col>
                                {this.getActivity()}
                            </Col>

                        </Row>
                </Container>
            </div>
        );
    }
}
export default withRouter(PatientInfo);