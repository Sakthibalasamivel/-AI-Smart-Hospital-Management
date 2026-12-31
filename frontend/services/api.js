// // // import axios from "axios";

// // // const API = axios.create({

// // //     baseURL: "http://127.0.0.1:8000"

// // // });

// // // API.interceptors.request.use((config) => {

// // //     const token = localStorage.getItem("patient_token");

// // //     if (token) {

// // //         config.headers.Authorization = `Bearer ${token}`;

// // //     }

// // //     return config;

// // // });

// // // export default API;




// // import axios from "axios";

// // const API = axios.create({
// //     baseURL: import.meta.env.VITE_API_URL || "http://127.0.0.1:8000",
// //     timeout: 30000
// // });

// // API.interceptors.request.use((config) => {

// //     const token = localStorage.getItem("patient_token");

// //     if (token) {
// //         config.headers.Authorization = `Bearer ${token}`;
// //     }

// //     return config;

// // });

// // export default API;



// import axios from "axios";


// // ==========================================
// // API CONFIGURATION
// // ==========================================

// const API = axios.create({

//     baseURL: import.meta.env.VITE_API_URL ||
//         "https://hospital-management-backend-5mrj.onrender.com",

//     timeout: 60000,

//     headers: {
//         "Content-Type": "application/json"
//     }

// });


// // ==========================================
// // REQUEST INTERCEPTOR
// // ==========================================

// API.interceptors.request.use(

//     (config) => {

//         const token =
//             localStorage.getItem("access_token") ||
//             localStorage.getItem("admin_token") ||
//             localStorage.getItem("doctor_token") ||
//             localStorage.getItem("patient_token");

//         if (token) {

//             config.headers.Authorization = `Bearer ${token}`;

//         }

//         return config;

//     },

//     (error) => {

//         return Promise.reject(error);

//     }

// );


// // ==========================================
// // RESPONSE INTERCEPTOR
// // ==========================================

// // API.interceptors.response.use(

// //     (response) => {

// //         return response;

// //     },

// //     (error) => {

// //         if (error.response) {

// //             console.error(
// //                 "API Error:",
// //                 error.response.status,
// //                 error.response.data
// //             );

// //         } else {

// //             console.error(
// //                 "Network Error:",
// //                 error.message
// //             );

// //         }

// //         return Promise.reject(error);

// //     }

// // );


// // export default API;

// API.interceptors.request.use(

//     (config) => {

//         const url = config.url || "";

//         let token = null;

//         if (url.includes("/admin/")) {

//             token = localStorage.getItem("admin_token");

//         } else if (url.includes("/doctors/")) {

//             token = localStorage.getItem("doctor_token");

//         } else if (url.includes("/patients/")) {

//             token = localStorage.getItem("patient_token");

//         } else {

//             token =
//                 localStorage.getItem("access_token") ||
//                 localStorage.getItem("patient_token") ||
//                 localStorage.getItem("doctor_token") ||
//                 localStorage.getItem("admin_token");

//         }

//         if (token) {

//             config.headers.Authorization = `Bearer ${token}`;

//         }

//         return config;

//     },

//     (error) => Promise.reject(error)

// );

import axios from "axios";

// ==========================================
// API CONFIGURATION
// ==========================================

const API = axios.create({

    baseURL: import.meta.env.VITE_API_URL ||
        "https://hospital-management-backend-5mrj.onrender.com",

    timeout: 60000,

    headers: {
        "Content-Type": "application/json"
    }

});

// ==========================================
// REQUEST INTERCEPTOR
// ==========================================

API.interceptors.request.use(

    (config) => {

        const token =
            localStorage.getItem("admin_token") ||
            localStorage.getItem("doctor_token") ||
            localStorage.getItem("patient_token") ||
            localStorage.getItem("access_token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },

    (error) => {
        return Promise.reject(error);
    }

);

// ==========================================
// RESPONSE INTERCEPTOR
// ==========================================

API.interceptors.response.use(

    (response) => {
        return response;
    },

    (error) => {

        if (error.response) {

            console.error(
                "API Error:",
                error.response.status,
                error.response.data
            );

        } else {

            console.error(
                "Network Error:",
                error.message
            );

        }

        return Promise.reject(error);
    }

);

// ==========================================
// DEFAULT EXPORT
// ==========================================

export default API;