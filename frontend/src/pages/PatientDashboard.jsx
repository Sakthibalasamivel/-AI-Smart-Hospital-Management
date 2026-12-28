import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

// import API from "../services/api";
import API from "../../services/api";


function PatientDashboard() {

    const [patient, setPatient] = useState(null);

    const navigate = useNavigate();


    useEffect(() => {

        API.get("/patients/profile")

            .then((response) => {

                setPatient(response.data);

            })

            .catch(() => {

                localStorage.removeItem("patient_token");

                navigate("/patient-login");

            });

    }, [navigate]);


    const handleLogout = () => {

        localStorage.removeItem("patient_token");

        navigate("/patient-login");

    };


    if (!patient) {

        return <h2>Loading Patient Details...</h2>;

    }


    return (

        <div className="dashboard">

            <h1>Patient Dashboard</h1>

            <h2>Welcome, {patient.name}</h2>

            <div className="profile-card">

                <p><b>Patient ID:</b> {patient.patient_id}</p>

                <p><b>Name:</b> {patient.name}</p>

                <p><b>Email:</b> {patient.email}</p>

                <p><b>Phone:</b> {patient.phone}</p>

                <p><b>Age:</b> {patient.age}</p>

                <p><b>Gender:</b> {patient.gender}</p>

                <p><b>Address:</b> {patient.address}</p>

            </div>

            <button onClick={handleLogout}>

                Logout

            </button>

        </div>

    );

}

export default PatientDashboard;