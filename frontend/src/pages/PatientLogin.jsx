import { useState } from "react";

import { useNavigate } from "react-router-dom";

// import API from "../services/api";
import API from "../../services/api";


function PatientLogin() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");


    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const response = await API.post(

                "/patients/login",

                {
                    email,
                    password
                }

            );

            localStorage.setItem(

                "patient_token",

                response.data.access_token

            );

            alert("Login Successful!");

            navigate("/patient-dashboard");

        }

        catch (error) {

            alert(

                error.response?.data?.detail ||

                "Login Failed"

            );

        }

    };


    return (

        <div className="form-container">

            <h2>Patient Login</h2>

            <form onSubmit={handleLogin}>

                <input

                    type="email"

                    placeholder="Enter Email"

                    value={email}

                    onChange={(e) => setEmail(e.target.value)}

                    required

                />

                <input

                    type="password"

                    placeholder="Enter Password"

                    value={password}

                    onChange={(e) => setPassword(e.target.value)}

                    required

                />

                <button type="submit">

                    Login

                </button>

            </form>

        </div>

    );

}

export default PatientLogin;