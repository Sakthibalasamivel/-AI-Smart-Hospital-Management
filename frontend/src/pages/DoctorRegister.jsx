import { useState } from "react";
import { useNavigate } from "react-router-dom";
// import doctorApi from "../services/doctorApi";
import doctorApi from "../../services/doctorApi";

function DoctorRegister() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        specialization: "",
        experience: "",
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

            const data = {
                ...form,
                experience: Number(form.experience)
            };

            await doctorApi.post("/doctors/register", data);

            alert("Doctor Registration Successful");

            navigate("/doctor-login");

        } catch (error) {

            alert(
                error.response?.data?.detail ||
                "Registration Failed"
            );
        }
    };

    return (

        <div className="form-container">

            <h2>Doctor Registration</h2>

            <form onSubmit={handleSubmit}>

                <input
                    name="name"
                    placeholder="Doctor Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <input
                    name="phone"
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={handleChange}
                    required
                />

                <input
                    name="specialization"
                    placeholder="Specialization"
                    value={form.specialization}
                    onChange={handleChange}
                    required
                />

                <input
                    name="experience"
                    type="number"
                    placeholder="Experience"
                    value={form.experience}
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
                    Register
                </button>

            </form>

        </div>
    );
}

export default DoctorRegister;