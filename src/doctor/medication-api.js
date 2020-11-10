import Host, {HOST} from '../commons/hosts'
import RestApplication from '../commons/api/rest-client'
import RestApiClient from "../commons/api/rest-client";


function getMedications(callback){
    let request = new Request(HOST.backend_api + '/get_medications', {
        method: 'GET',
    });
    console.log(request.url);
    RestApiClient.performRequest(request, callback);
}
function findById(id,callback){
    let request = new Request(HOST.backend_api + '/medication/' + id, {
        method: 'GET',
    });
    console.log(request.url);
    RestApiClient.performRequest(request, callback);
}
function deleteMedication(id,callback){
    let request = new Request(HOST.backend_api + '/medication/delete/' + id , {
        method: 'DELETE',
    });
    console.log(request.url);
    RestApiClient.performRequest(request, callback);
}
function addMedication(body,callback){
    let request = new Request(HOST.backend_api + '/medication', {
        method: 'POST',
        headers : {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(body)
    });
    console.log(request.url);
    RestApiClient.performRequest(request, callback);
}
function editMedication(body,callback){
    let request = new Request(HOST.backend_api + '/medication/edit/'+body.id, {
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
export {
    getMedications,
    addMedication,
    deleteMedication,
    editMedication,
    findById
};