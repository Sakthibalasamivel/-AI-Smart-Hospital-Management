import { useEffect, useState } from "react";
// import appointmentApi from "../services/appointmentApi";
import appointmentApi from "../../services/appointmentApi";

function AppointmentBooking() {

    const [doctors, setDoctors] = useState([]);

    const [doctorId, setDoctorId] = useState("");

    const [appointmentDate, setAppointmentDate] = useState("");

    const [appointmentTime, setAppointmentTime] = useState("");

    const [appointments, setAppointments] = useState([]);

    const fetchDoctors = async () => {

        try {

            const response = await appointmentApi.get(
                "/appointments/doctors"
            );

            setDoctors(response.data);

        } catch (error) {

            alert("Unable to load doctors");

        }
    };

    const fetchAppointments = async () => {

        try {

            const response = await appointmentApi.get(
                "/appointments/my"
            );

            setAppointments(response.data);

        } catch (error) {

            alert("Please login as patient");

        }
    };

    useEffect(() => {

        fetchDoctors();

        fetchAppointments();

    }, []);

    const bookAppointment = async (e) => {

        e.preventDefault();

        try {

            await appointmentApi.post(
                "/appointments/book",
                {
                    doctor_id: Number(doctorId),
                    appointment_date: appointmentDate,
                    appointment_time: appointmentTime + ":00"
                }
            );

            alert("Appointment Booked Successfully");

            setDoctorId("");

            setAppointmentDate("");

            setAppointmentTime("");

            fetchAppointments();

        } catch (error) {

            alert(
                error.response?.data?.detail ||
                "Booking Failed"
            );

        }
    };

    const cancelAppointment = async (id) => {

        if (!window.confirm("Cancel this appointment?")) {
            return;
        }

        try {

            await appointmentApi.put(
                `/appointments/cancel/${id}`
            );

            alert("Appointment Cancelled");

            fetchAppointments();

        } catch (error) {

            alert(
                error.response?.data?.detail ||
                "Cancellation Failed"
            );

        }
    };

    return (

        <div className="dashboard">

            <h1>Appointment Booking</h1>

            <div className="form-container">

                <h2>Book Appointment</h2>

                <form onSubmit={bookAppointment}>

                    <label>Select Doctor</label>

                    <select
                        value={doctorId}
                        onChange={(e) => setDoctorId(e.target.value)}
                        required
                    >

                        <option value="">
                            Select Doctor
                        </option>

                        {doctors.map((doctor) => (

                            <option
                                key={doctor.doctor_id}
                                value={doctor.doctor_id}
                            >
                                {doctor.name} - {doctor.specialization}
                            </option>

                        ))}

                    </select>

                    <label>Appointment Date</label>

                    <input
                        type="date"
                        value={appointmentDate}
                        min={new Date().toISOString().split("T")[0]}
                        onChange={(e) => setAppointmentDate(e.target.value)}
                        required
                    />

                    <label>Appointment Time</label>

                    <input
                        type="time"
                        value={appointmentTime}
                        onChange={(e) => setAppointmentTime(e.target.value)}
                        required
                    />

                    <button type="submit">
                        Book Appointment
                    </button>

                </form>

            </div>


            <h2>My Appointments</h2>

            <div className="appointment-list">

                {appointments.map((appointment) => (

                    <div
                        className="profile-card"
                        key={appointment.appointment_id}
                    >

                        <h3>
                            Dr. {appointment.doctor_name}
                        </h3>

                        <p>
                            Date: {appointment.appointment_date}
                        </p>

                        <p>
                            Time: {appointment.appointment_time}
                        </p>

                        <p>
                            Status: {appointment.status}
                        </p>

                        {["Pending", "Approved"].includes(appointment.status) && (

                            <button
                                onClick={() => cancelAppointment(
                                    appointment.appointment_id
                                )}
                            >
                                Cancel Appointment
                            </button>

                        )}

                    </div>

                ))}

            </div>

        </div>
    );
}

export default AppointmentBooking;