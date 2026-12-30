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

export const getMyBills = () => {
    return API.get("/billing/my-bills");
};

export const createBill = (data) => {
    return API.post("/billing/create", data);
};

export const getAllBills = () => {
    return API.get("/billing/all");
};

export const updatePayment = (billId, status) => {
    return API.put(`/billing/payment/${billId}`, {
        payment_status: status
    });
};