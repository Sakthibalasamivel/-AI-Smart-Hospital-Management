import axios from "axios";

// const appointmentApi = axios.create({
//     baseURL: "http://127.0.0.1:8000"
// });
const appointmentApi = axios.create({
    baseURL: import.meta.env.VITE_API_URL
});

appointmentApi.interceptors.request.use((config) => {

    const token = localStorage.getItem("patient_token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default appointmentApi;