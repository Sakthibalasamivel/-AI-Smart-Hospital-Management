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


export const predictDisease = (data) => {
    return API.post("/prediction/predict", data);
};


export const getPredictionHistory = () => {
    return API.get("/prediction/history");
};





// new code
// import axios from "axios";

// const API_URL = "http://127.0.0.1:8000";


// export const predictDisease = async (symptoms) => {

//     const token = localStorage.getItem("access_token");

//     console.log("JWT Token Available:", Boolean(token));

//     if (!token) {

//         throw new Error(
//             "Please login again. Access token not found."
//         );

//     }

//     const response = await axios.post(

//         `${API_URL}/prediction/predict`,

//         symptoms,

//         {
//             headers: {
//                 Authorization: `Bearer ${token}`,
//                 "Content-Type": "application/json"
//             }
//         }

//     );

//     return response;

// };