// import React, { useState } from "react";

// import axios from "axios";

// import { useNavigate } from "react-router-dom";


// function AdminLogin() {

//     const [username, setUsername] = useState("");

//     const [password, setPassword] = useState("");

//     const [error, setError] = useState("");

//     const navigate = useNavigate();


//     const handleLogin = async (e) => {

//         e.preventDefault();

//         setError("");

//         try {

//             const response = await axios.post(

//                 "http://127.0.0.1:8000/admin/login",

//                 null,

//                 {

//                     params: {

//                         username: username,

//                         password: password

//                     }

//                 }

//             );


//             localStorage.setItem(

//                 "admin_token",

//                 response.data.access_token

//             );


//             navigate("/admin-dashboard");


//         } catch (err) {

//             setError(

//                 err.response?.data?.detail ||

//                 "Admin Login Failed"

//             );

//         }

//     };


//     return (

//         <div className="admin-login">

//             <h2>Hospital Admin Login</h2>

//             <form onSubmit={handleLogin}>

//                 <input

//                     type="text"

//                     placeholder="Username"

//                     value={username}

//                     onChange={(e) =>
//                         setUsername(e.target.value)
//                     }

//                     required

//                 />


//                 <input

//                     type="password"

//                     placeholder="Password"

//                     value={password}

//                     onChange={(e) =>
//                         setPassword(e.target.value)
//                     }

//                     required

//                 />


//                 <button type="submit">

//                     Admin Login

//                 </button>

//             </form>


//             {error && <p>{error}</p>}

//         </div>

//     );

// }


// export default AdminLogin;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
// import API from "../api";
import API from "../../services/api";

function AdminLogin() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await API.post(
                "/admin/login",
                null,
                {
                    params: {
                        username: username,
                        password: password
                    }
                }
            );

            const token = response.data.access_token;

            if (!token) {
                throw new Error("Access token not received");
            }

            localStorage.setItem("admin_token", token);

            navigate("/admin-dashboard");

        } catch (err) {
            console.error("Admin Login Error:", err);

            setError(
                err.response?.data?.detail ||
                err.message ||
                "Admin Login Failed"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-login">

            <h2>Hospital Admin Login</h2>

            <form onSubmit={handleLogin}>

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Admin Login"}
                </button>

            </form>

            {error && <p>{error}</p>}

        </div>
    );
}

export default AdminLogin;