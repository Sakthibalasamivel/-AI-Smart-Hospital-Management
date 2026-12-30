import axios from "axios";

// const API = axios.create({

//     baseURL: "http://127.0.0.1:8000"

// });
const API = axios.create({

    baseURL: import.meta.env.VITE_API_URL

});


API.interceptors.request.use((config) => {

    const token = localStorage.getItem("patient_token");

    if (token) {

        config.headers.Authorization = `Bearer ${token}`;

    }

    return config;

});


export const getReport = (type) => {

    return API.get(`/reports/${type}`);

};


export const downloadReport = (type) => {

    return API.get(`/reports/${type}/pdf`, {

        responseType: "blob"

    });

};