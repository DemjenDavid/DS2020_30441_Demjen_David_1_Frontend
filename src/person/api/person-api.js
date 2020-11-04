import {HOST} from '../../commons/hosts';
import RestApiClient from "../../commons/api/rest-client";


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
    let request = new Request(HOST.backend_api + endpoint.user + '/'+params.userId, {
       method: 'GET'
    });

    console.log(request.url);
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
    let request = new Request(HOST.backend_api + endpoint.patient + '/patients', {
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
    let request = new Request(HOST.backend_api + endpoint.patient + '/medplan/' + user.userId , {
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
function updateMedicalPlan(plan,callback){
    let request = new Request(HOST.backend_api + endpoint.patient + '/medplan/' + plan.patientId , {
        method: 'PUT',
        headers : {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(plan.request)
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
    updateMedicalPlan
};
