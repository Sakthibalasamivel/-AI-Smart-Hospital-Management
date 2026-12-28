import { useState } from "react";
import { useNavigate } from "react-router-dom";
// import doctorApi from "../services/doctorApi";
import doctorApi from "../../services/doctorApi";

function DoctorLogin() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await doctorApi.post(
                "/doctors/login",
                form
            );

            localStorage.setItem(
                "doctor_token",
                response.data.access_token
            );

            alert("Doctor Login Successful");

            navigate("/doctor-dashboard");

        } catch (error) {

            alert(
                error.response?.data?.detail ||
                "Login Failed"
            );
        }
    };

    return (

        <div className="form-container">

            <h2>Doctor Login</h2>

            <form onSubmit={handleSubmit}>

                <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <input
                    name="password"
                    type="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Login
                </button>

            </form>

        </div>
    );
}

export default DoctorLogin;