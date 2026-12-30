// import axios from "axios";

// const API = axios.create({

//     baseURL: "http://127.0.0.1:8000"

// });

// API.interceptors.request.use((config) => {

//     const token = localStorage.getItem("patient_token");

//     if (token) {

//         config.headers.Authorization = `Bearer ${token}`;

//     }

//     return config;

// });


// export const sendChatMessage = (message) => {

//     return API.post("/chatbot/chat", {

//         message: message

//     });

// };


// export const getChatHistory = () => {

//     return API.get("/chatbot/history");

// };

// ```javascript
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

API.interceptors.response.use(
    (response) => response,
    (error) => {

        console.log("Chatbot API Error:", error.response?.data);

        console.log("Status Code:", error.response?.status);

        return Promise.reject(error);

    }
);

export const sendChatMessage = (message) => {

    return API.post("/chatbot/chat", {
        message: message
    });

};

export const getChatHistory = () => {

    return API.get("/chatbot/history");

};
// ```