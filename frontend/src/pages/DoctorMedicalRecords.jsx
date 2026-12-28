import { useEffect, useState } from "react";

// import doctorApi from "../services/doctorApi";
import doctorApi from "../../services/doctorApi";

// import medicalRecordApi from "../services/medicalRecordApi";
import medicalRecordApi from "../../services/medicalRecordApi";


function DoctorMedicalRecords() {

    const [appointments, setAppointments] = useState([]);

    const [records, setRecords] = useState([]);

    const [form, setForm] = useState({

        patient_id: "",

        symptoms: "",

        diagnosis: "",

        prescription: ""

    });


    // Load Doctor Appointments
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


    // Load Doctor Records
    const fetchRecords = async () => {

        try {

            const response = await doctorApi.get(
                "/medical-records/doctor/my-records"
            );

            setRecords(response.data);

        } catch (error) {

            alert("Unable to load medical records");

        }

    };


    useEffect(() => {

        fetchAppointments();

        fetchRecords();

    }, []);


    // Handle Form
    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };


    // Create Medical Record
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await medicalRecordApi.post(

                "/medical-records/create",

                {

                    patient_id: Number(form.patient_id),

                    symptoms: form.symptoms,

                    diagnosis: form.diagnosis,

                    prescription: form.prescription

                },

                {

                    headers: {

                        Authorization:
                            `Bearer ${localStorage.getItem("doctor_token")}`

                    }

                }

            );

            alert("Medical Record Saved Successfully");

            setForm({

                patient_id: "",

                symptoms: "",

                diagnosis: "",

                prescription: ""

            });

            fetchRecords();

        } catch (error) {

            alert(

                error.response?.data?.detail ||

                "Unable to save medical record"

            );

        }

    };


    return (

        <div className="dashboard">

            <h1>Doctor Medical Records</h1>


            <div className="form-container">

                <h2>Add Medical Record</h2>


                <form onSubmit={handleSubmit}>


                    <label>Select Patient</label>

                    <select

                        name="patient_id"

                        value={form.patient_id}

                        onChange={handleChange}

                        required

                    >

                        <option value="">

                            Select Patient

                        </option>


                        {appointments.map((appointment) => (

                            <option

                                key={appointment.appointment_id}

                                value={appointment.patient_id}

                            >

                                {appointment.patient_name}

                                {" - Patient ID: "}

                                {appointment.patient_id}

                            </option>

                        ))}

                    </select>


                    <label>Symptoms</label>

                    <textarea

                        name="symptoms"

                        placeholder="Enter Patient Symptoms"

                        value={form.symptoms}

                        onChange={handleChange}

                        required

                    />


                    <label>Diagnosis</label>

                    <textarea

                        name="diagnosis"

                        placeholder="Enter Diagnosis"

                        value={form.diagnosis}

                        onChange={handleChange}

                        required

                    />


                    <label>Prescription</label>

                    <textarea

                        name="prescription"

                        placeholder="Enter Prescription"

                        value={form.prescription}

                        onChange={handleChange}

                        required

                    />


                    <button type="submit">

                        Save Medical Record

                    </button>


                </form>

            </div>


            <h2>Created Medical Records</h2>


            {records.map((record) => (

                <div

                    className="profile-card"

                    key={record.record_id}

                >

                    <h3>{record.patient_name}</h3>

                    <p>

                        Patient ID: {record.patient_id}

                    </p>

                    <p>

                        Symptoms: {record.symptoms}

                    </p>

                    <p>

                        Diagnosis: {record.diagnosis}

                    </p>

                    <p>

                        Prescription: {record.prescription}

                    </p>

                </div>

            ))}

        </div>

    );

}


export default DoctorMedicalRecords;