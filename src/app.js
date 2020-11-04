import React from 'react'
import {BrowserRouter as Router, Route, Switch} from 'react-router-dom'
import NavigationBar from './navigation-bar'
import Home from './home/home';
import PersonContainer from './person/person-container'

import ErrorPage from './commons/errorhandling/error-page';
import styles from './commons/styles/project-style.css';
import Profile from './profile/profile';
import Editor from './commons/editor'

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
                            path='/edit_user/:id'
                            component={Editor}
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
