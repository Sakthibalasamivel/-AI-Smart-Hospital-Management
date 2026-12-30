import axios from "axios";

// const medicalRecordApi = axios.create({

//     baseURL: "http://127.0.0.1:8000"

// });
const medicalRecordApi = axios.create({

    baseURL: import.meta.env.VITE_API_URL

});

export default medicalRecordApi;