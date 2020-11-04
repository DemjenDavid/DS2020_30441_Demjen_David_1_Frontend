import React from 'react';

import BackgroundImg from '../commons/images/future-medicine.jpg';

import {Button, Container, Jumbotron} from 'reactstrap';
import Field from '../commons/tables/fields/Field';

import * as API_LOGIN from './login-api';
import Cookies from 'universal-cookie';
import { Redirect, withRouter } from 'react-router-dom';
import { browserHistory } from 'react-router';

const backgroundStyle = {
    backgroundPosition: 'center',
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    width: "100%",
    height: "1920px",
    backgroundImage: `url(${BackgroundImg})`
};
const textStyle = {color: 'white', };

class Home extends React.Component {

    constructor(props){
        //super(props)
        super();
        this.state = {
            email: "",
            password: ""
        }
    }

    // function redirect(address) {
    //     this.props.history.push('/person')
    // }

    handleSubmit = (event)=>{
        event.preventDefault();
        console.log(this.state);

        API_LOGIN.login(this.state, (result, status, error) => {
            if (result !== null && (status === 200 || status === 201)) {
                console.log("Successful login: " + result.id );
                
                //this.reloadHandler();
                let cookie = new Cookies();
                cookie.set('userId', result.id , { path: '/' });
                cookie.set('userRole', result.role , { path: '/' });
                cookie.set('userEmail', result.email , { path: '/' });
                this.props.history.push('/profile'); 
            } else {
                let cookie =  new Cookies();
                cookie.remove('userId',{ path: '/' });
                cookie.remove('userRole',{ path: '/' });
                cookie.remove('userEmail',{ path: '/' });
                this.setState(({
                    errorStatus: status,
                    error: error
                }));

            }
        });
        
    }

    handleEmailChange = (e) => {
        this.setState({email: e.target.value});
     }
     handlePasswordChange = (e) => {
        this.setState({password: e.target.value});
     }
     handleError =() =>{
         if(this.state.error)
         {
             return(
            <h6 style={{color:'red',}} >
                Invalid email or password
            </h6>
         );
        }
     }

    render() {
        return (

            <div>
                <Jumbotron fluid style={backgroundStyle}>
                    <Container fluid style = {{textAlign:"center"}}>
                        <h3 className="display-5" style={textStyle}>
                        Please log in
                        </h3>
                        {this.handleError()}
                        {/* <h6 color = "red" >
                            Invalid email or password
                        </h6> */}
                        <form onSubmit = {this.handleSubmit}>
                            <p>
                                <input type='text' placeholder='Email' name='email' value={this.state.email} onChange={this.handleEmailChange} />
                            </p>
                            <p>
                                <input type='password' placeholder='Password' name='password' value = {this.state.password} onChange={this.handlePasswordChange} />
                            </p>
                            <p>
                                <button type="button" onClick={this.handleSubmit}>Log in</button>
                            </p>
                        </form>
                        
                    </Container>
                </Jumbotron>

            </div>
        )
    };
}

export default withRouter(Home);
