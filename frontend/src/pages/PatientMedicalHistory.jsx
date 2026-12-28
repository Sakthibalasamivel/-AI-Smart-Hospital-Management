import { useEffect, useState } from "react";

// import medicalRecordApi from "../services/medicalRecordApi";
import medicalRecordApi from "../../services/medicalRecordApi";


function PatientMedicalHistory() {

    const [records, setRecords] = useState([]);

    const [loading, setLoading] = useState(true);


    const fetchHistory = async () => {

        try {

            const response = await medicalRecordApi.get(

                "/medical-records/my-history",

                {

                    headers: {

                        Authorization:

                            `Bearer ${localStorage.getItem("patient_token")}`

                    }

                }

            );

            setRecords(response.data);

        } catch (error) {

            alert(

                error.response?.data?.detail ||

                "Unable to load medical history"

            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        fetchHistory();

    }, []);


    if (loading) {

        return <h2>Loading Medical History...</h2>;

    }


    return (

        <div className="dashboard">

            <h1>My Medical History</h1>


            {records.length === 0 && (

                <p>No Medical Records Found</p>

            )}


            {records.map((record) => (

                <div

                    className="profile-card"

                    key={record.record_id}

                >

                    <h2>Medical Record</h2>


                    <p>

                        Doctor: {record.doctor_name}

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


                    <p>

                        Record Date: {new Date(

                            record.record_date

                        ).toLocaleString()}

                    </p>


                </div>

            ))}

        </div>

    );

}


export default PatientMedicalHistory;