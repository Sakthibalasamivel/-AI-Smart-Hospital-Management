import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
// import doctorApi from "../services/doctorApi";
import doctorApi from "../../services/doctorApi";

function DoctorDashboard() {

    const [doctor, setDoctor] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {

        const fetchDoctor = async () => {

            try {

                const response = await doctorApi.get(
                    "/doctors/profile"
                );

                setDoctor(response.data);

            } catch (error) {

                alert("Please Login Again");

                localStorage.removeItem("doctor_token");

                navigate("/doctor-login");
            }
        };

        fetchDoctor();

    }, [navigate]);

    const logout = () => {

        localStorage.removeItem("doctor_token");

        alert("Doctor Logged Out");

        navigate("/doctor-login");
    };

    if (!doctor) {
        return <h2>Loading Doctor Profile...</h2>;
    }

    return (

        <div className="dashboard">

            <h1>Doctor Dashboard</h1>

            <div className="profile-card">

                <h2>Welcome Dr. {doctor.name}</h2>

                <p>
                    <strong>Email:</strong> {doctor.email}
                </p>

                <p>
                    <strong>Phone:</strong> {doctor.phone}
                </p>

                <p>
                    <strong>Specialization:</strong> {doctor.specialization}
                </p>

                <p>
                    <strong>Experience:</strong> {doctor.experience} Years
                </p>

                <button onClick={logout}>
                    Logout
                </button>

            </div>

        </div>
    );
}

export default DoctorDashboard;