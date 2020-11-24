import React from 'react'
import {BrowserRouter as Router, Route, Switch} from 'react-router-dom'
import NavigationBar from './navigation-bar'
import Home from './home/home';
import PersonContainer from './person/person-container'

import ErrorPage from './commons/errorhandling/error-page';
import styles from './commons/styles/project-style.css';
import Profile from './profile/profile';
import PatientInfo from './caregiver/patient-info'
import MedicationEdit from "./doctor/medication-edit";
import CaregiverEdit from "./doctor/caregiver-edit";
import PatientEdit from "./doctor/patient-edit";
import Simulator from "./simulator/simulator";

class App extends React.Component {


    render() {

        return (
            <div className={styles.back}>
            <Router>
                <div>
                    {/* <NavigationBar /> */}
                    <Switch>
                        <Route
                            exact
                            path='/simulator'
                            render={() => <Simulator/>}
                        />
                        <Route
                            exact
                            path='/'
                            render={() => <Home/>}
                        />

                        <Route
                            exact
                            path='/person'
                            render={() => <PersonContainer/>}
                        />

                        <Route
                            exact
                            path='/profile'
                            render={() => <Profile/>}
                        />
                        <Route
                            path='/caregiver/:id'
                            component={CaregiverEdit}
                        />
                        <Route
                            path='/patiente/:id'
                            component={PatientEdit}
                        />
                        <Route
                            path='/patient/:id'
                            component={PatientInfo}
                        />

                        <Route
                            path='/medication/:id'
                            component={MedicationEdit}
                        />

                        {/*Error*/}
                        <Route
                            exact
                            path='/error'
                            render={() => <ErrorPage/>}
                        />


                        <Route render={() =><ErrorPage/>} />
                    </Switch>
                </div>
            </Router>
            </div> 
        )
    };
}

export default App
