import axios from "axios";

const doctorApi = axios.create({
    // baseURL: "http://127.0.0.1:8000"
    baseURL: import.meta.env.VITE_API_URL
});

doctorApi.interceptors.request.use((config) => {

    const token = localStorage.getItem("doctor_token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default doctorApi;