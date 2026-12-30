import axios from "axios";


// const API = axios.create({

//     baseURL: "http://127.0.0.1:8000"

// });
const API = axios.create({

    // baseURL: "http://127.0.0.1:8000"
    baseURL: import.meta.env.VITE_API_URL

});


API.interceptors.request.use((config) => {

    const token = localStorage.getItem("admin_token");

    if (token) {

        config.headers.Authorization = `Bearer ${token}`;

    }

    return config;

});


export const getAdminStatistics = () => {

    return API.get(
        "/admin-dashboard/statistics"
    );

};


export const getAdminProfile = () => {

    return API.get("/admin/profile");

};