import React, { useState } from "react";
// import { createBill } from "../services/billingApi";
import { createBill } from "../../services/billingApi";

function CreateBill() {

    const [form, setForm] = useState({
        patient_id: "",
        consultation_fee: "",
        medicine_fee: "",
        lab_fee: ""
    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await createBill({
                patient_id: Number(form.patient_id),
                consultation_fee: form.consultation_fee || "0",
                medicine_fee: form.medicine_fee || "0",
                lab_fee: form.lab_fee || "0"
            });

            setMessage(
                `Bill created successfully! Bill ID: ${response.data.bill_id}`
            );

            setForm({
                patient_id: "",
                consultation_fee: "",
                medicine_fee: "",
                lab_fee: ""
            });

        } catch (error) {
            setMessage(
                error.response?.data?.detail ||
                "Bill creation failed"
            );
        }
    };

    return (
        <div className="billing-container">

            <h2>Create Patient Bill</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="number"
                    name="patient_id"
                    placeholder="Patient ID"
                    value={form.patient_id}
                    onChange={handleChange}
                    required
                    min="1"
                />

                <input
                    type="number"
                    name="consultation_fee"
                    placeholder="Consultation Fee"
                    value={form.consultation_fee}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                />

                <input
                    type="number"
                    name="medicine_fee"
                    placeholder="Medicine Fee"
                    value={form.medicine_fee}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                />

                <input
                    type="number"
                    name="lab_fee"
                    placeholder="Lab Fee"
                    value={form.lab_fee}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                />

                <button type="submit">
                    Create Bill
                </button>

            </form>

            {message && <p>{message}</p>}

        </div>
    );
}

export default CreateBill;