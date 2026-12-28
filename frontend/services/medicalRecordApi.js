import axios from "axios";

const medicalRecordApi = axios.create({

    baseURL: "http://127.0.0.1:8000"

});

export default medicalRecordApi;