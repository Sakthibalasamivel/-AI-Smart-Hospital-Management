import React, { useEffect, useState } from "react";

// import { getAdminStatistics } from "../services/adminApi";
import { getAdminStatistics } from "../../services/adminApi";



function AdminDashboard() {

    const [stats, setStats] = useState(null);

    const [error, setError] = useState("");


    useEffect(() => {

        loadDashboard();

    }, []);


    const loadDashboard = async () => {

        try {

            const response = await getAdminStatistics();

            setStats(response.data);

        } catch (err) {

            setError(
                err.response?.data?.detail ||
                "Unable to load dashboard"
            );

        }

    };


    const logout = () => {

        localStorage.removeItem("admin_token");

        window.location.href = "/admin-login";

    };


    return (

        <div className="admin-dashboard">

            <h1>Hospital Admin Dashboard</h1>

            <button onClick={logout}>
                Logout
            </button>


            {error && <p>{error}</p>}


            {stats && (

                <div className="dashboard-cards">

                    <div className="dashboard-card">

                        <h3>Total Patients</h3>

                        <h2>{stats.total_patients}</h2>

                    </div>


                    <div className="dashboard-card">

                        <h3>Total Doctors</h3>

                        <h2>{stats.total_doctors}</h2>

                    </div>


                    <div className="dashboard-card">

                        <h3>Total Appointments</h3>

                        <h2>{stats.total_appointments}</h2>

                    </div>


                    <div className="dashboard-card">

                        <h3>Total Revenue</h3>

                        <h2>₹{stats.total_revenue}</h2>

                    </div>

                </div>

            )}

        </div>

    );

}


export default AdminDashboard;