import {HOST} from '../../commons/hosts';
import RestApiClient from "../../commons/api/rest-client";
import Cookies from "universal-cookie";

let cookie = new Cookies();

const endpoint = {
    person: '/person',
    user: '/users',
    caregiver: '/caregiver',
    patient: '/patient',
    get_medication: '/get_medications'
};

function getPersons(callback) {
    let request = new Request(HOST.backend_api + endpoint.person, {
        method: 'GET',
    });
    console.log(request.url);
    RestApiClient.performRequest(request, callback);
}

function getPersonById(params, callback){
    let request = new Request(HOST.backend_api + endpoint.user + '/'+params, {
       method: 'GET'
    });

    console.log(request.url);
    RestApiClient.performRequest(request, callback);
}

function getEmployeeById(param, callback){
    let request = new Request(HOST.backend_api + endpoint.user + '/'+param, {
        method: 'GET'
    });

    console.log(request.url);
    RestApiClient.performRequest(request, callback);
}
function addUser(param,callback){
    let request = new Request(HOST.backend_api + '/register_user/' , {
        method: 'POST',
        headers : {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(param)
    });

    console.log("URL: " + request.url);

    RestApiClient.performRequest(request, callback);
}

function postPerson(user, callback){
    let request = new Request(HOST.backend_api + endpoint.person , {
        method: 'POST',
        headers : {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(user)
    });

    console.log("URL: " + request.url);

    RestApiClient.performRequest(request, callback);
}
function getPatients(callback) {
    let userId = cookie.get('userId',{ path: '/' });
    let request = new Request(HOST.backend_api + endpoint.patient + '/patients/'+ userId  , {
        method: 'GET',
    });
    console.log(request.url);
    RestApiClient.performRequest(request, callback);
}
function getCaregivers(callback) {
    let request = new Request(HOST.backend_api + endpoint.caregiver + '/caregivers', {
        method: 'GET',
    });
    console.log(request.url);
    RestApiClient.performRequest(request, callback);
}
function getMedication(callback) {
    let request = new Request(HOST.backend_api + endpoint.get_medication , {
        method: 'GET',
    });
    console.log(request.url);
    RestApiClient.performRequest(request, callback);
}

function getMedicalPlan(user, callback){
    let request = new Request(HOST.backend_api + endpoint.patient + '/medplan/' + user , {
        method: 'GET',
    });
    console.log(request.url);
    RestApiClient.performRequest(request, callback);
}

function getPatientsOfCaregiver(user, callback){
    let request = new Request(HOST.backend_api + endpoint.caregiver + '/get_patients/' + user.userId , {
        method: 'GET',
    });
    console.log(request.url);
    RestApiClient.performRequest(request, callback);
}
function getTreatment(id, callback){
    let request = new Request(HOST.backend_api + endpoint.patient + '/medplan/' + id , {
        method: 'GET',
    });
    console.log(request.url);
    RestApiClient.performRequest(request, callback);
}
function updateMedicalPlan(body,callback){
    let request = new Request(HOST.backend_api + endpoint.patient + '/medplan/' + body.id , {
        method: 'PUT',
        headers : {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(body)
    });
    console.log(request.url);
    RestApiClient.performRequest(request, callback);
}

function deletePatient(id, callback){
    let request = new Request(HOST.backend_api + '/patient/delete/' + id , {
        method: 'DELETE',
    });
    console.log(request.url);
    RestApiClient.performRequest(request, callback);
}

function deleteCaregiver(id, callback){
    let request = new Request(HOST.backend_api + '/caregiver/delete/' + id , {
        method: 'DELETE',
    });
    console.log(request.url);
    RestApiClient.performRequest(request, callback);
}

function editPatient(body,callback){
    let request = new Request(HOST.backend_api + '/patient/edit/'+body.id, {
        method: 'PUT',
        headers : {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(body)
    });
    console.log(request.url);
    RestApiClient.performRequest(request, callback);
}
function editCaregiver(body,callback){
    let request = new Request(HOST.backend_api + '/caregiver/edit/'+body.id, {
        method: 'PUT',
        headers : {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(body)
    });
    console.log(request.url);
    RestApiClient.performRequest(request, callback);
}

function getActivities(id,callback){
    let request = new Request(HOST.backend_api  + '/activities/' + id , {
        method: 'GET',
    });
    console.log(request.url);
    RestApiClient.performRequest(request, callback);
}

export {
    getPersons,
    getPersonById,
    postPerson,
    getPatients,
    getCaregivers,
    getMedication,
    getMedicalPlan,
    getPatientsOfCaregiver,
    getTreatment,
    updateMedicalPlan,
    getEmployeeById,
    deletePatient,
    deleteCaregiver,
    editCaregiver,
    editPatient,
    addUser,
    getActivities
};
