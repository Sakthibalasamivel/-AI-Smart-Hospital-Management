import { useState } from "react";

// import API from "../services/api";
import API from "../../services/api";

function PatientRegister() {

    const [form, setForm] = useState({

        name: "",

        email: "",

        phone: "",

        age: "",

        gender: "",

        address: "",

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

            const response = await API.post(

                "/patients/register",

                {
                    ...form,
                    age: Number(form.age)
                }

            );

            alert("Registration Successful!");

            console.log(response.data);

        }

        catch (error) {

            alert(
                error.response?.data?.detail ||
                "Registration Failed"
            );

        }

    };


    return (

        <div className="form-container">

            <h2>Patient Registration</h2>

            <form onSubmit={handleSubmit}>

                <input
                    name="name"
                    placeholder="Enter Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <input
                    name="email"
                    type="email"
                    placeholder="Enter Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <input
                    name="phone"
                    placeholder="Enter Phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                />

                <input
                    name="age"
                    type="number"
                    placeholder="Enter Age"
                    value={form.age}
                    onChange={handleChange}
                    required
                />

                <select
                    name="gender"
                    value={form.gender}
                    onChange={handleChange}
                    required
                >

                    <option value="">Select Gender</option>

                    <option value="Male">Male</option>

                    <option value="Female">Female</option>

                    <option value="Other">Other</option>

                </select>

                <textarea
                    name="address"
                    placeholder="Enter Address"
                    value={form.address}
                    onChange={handleChange}
                    required
                />

                <input
                    name="password"
                    type="password"
                    placeholder="Enter Password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    minLength={8}
                />

                <button type="submit">

                    Register

                </button>

            </form>

        </div>

    );

}

export default PatientRegister;