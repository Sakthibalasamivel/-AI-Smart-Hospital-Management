import { useEffect, useState } from "react";
// import doctorApi from "../services/doctorApi";
import doctorApi from "../../services/doctorApi";

function DoctorAppointments() {

    const [appointments, setAppointments] = useState([]);

    const fetchAppointments = async () => {

        try {

            const response = await doctorApi.get(
                "/appointments/doctor/my"
            );

            setAppointments(response.data);

        } catch (error) {

            alert("Unable to load appointments");

        }
    };

    useEffect(() => {

        fetchAppointments();

    }, []);

    const updateStatus = async (id, status) => {

        try {

            await doctorApi.put(
                `/appointments/doctor/update/${id}`,
                { status: status }
            );

            alert(`Appointment ${status}`);

            fetchAppointments();

        } catch (error) {

            alert(
                error.response?.data?.detail ||
                "Status Update Failed"
            );

        }
    };

    return (

        <div className="dashboard">

            <h1>Doctor Appointments</h1>

            {appointments.length === 0 && (
                <p>No appointments found.</p>
            )}

            {appointments.map((appointment) => (

                <div
                    className="profile-card"
                    key={appointment.appointment_id}
                >

                    <h3>{appointment.patient_name}</h3>

                    <p>
                        Date: {appointment.appointment_date}
                    </p>

                    <p>
                        Time: {appointment.appointment_time}
                    </p>

                    <p>
                        Status: {appointment.status}
                    </p>

                    {appointment.status === "Pending" && (

                        <>
                            <button
                                onClick={() => updateStatus(
                                    appointment.appointment_id,
                                    "Approved"
                                )}
                            >
                                Approve
                            </button>

                            <button
                                onClick={() => updateStatus(
                                    appointment.appointment_id,
                                    "Rejected"
                                )}
                            >
                                Reject
                            </button>
                        </>

                    )}

                    {appointment.status === "Approved" && (

                        <button
                            onClick={() => updateStatus(
                                appointment.appointment_id,
                                "Completed"
                            )}
                        >
                            Mark as Completed
                        </button>

                    )}

                </div>

            ))}

        </div>
    );
}

export default DoctorAppointments;