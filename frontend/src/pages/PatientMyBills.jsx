import React, { useEffect, useState } from "react";
// import { getMyBills } from "../services/billingApi";
import { getMyBills } from "../../services/billingApi";

function PatientMyBills() {

    const [bills, setBills] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        loadBills();
    }, []);

    const loadBills = async () => {
        try {
            const response = await getMyBills();
            setBills(response.data);
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                "Unable to load bills"
            );
        }
    };

    return (
        <div className="billing-container">

            <h2>My Hospital Bills</h2>

            {error && <p>{error}</p>}

            {bills.length === 0 && !error && (
                <p>No bills available.</p>
            )}

            {bills.map((bill) => (

                <div className="bill-card" key={bill.bill_id}>

                    <h3>Bill #{bill.bill_id}</h3>

                    <p>
                        Consultation Fee:
                        ₹{bill.consultation_fee}
                    </p>

                    <p>
                        Medicine Fee:
                        ₹{bill.medicine_fee}
                    </p>

                    <p>
                        Lab Fee:
                        ₹{bill.lab_fee}
                    </p>

                    <h3>
                        Total Amount:
                        ₹{bill.total_amount}
                    </h3>

                    <p>
                        Payment Status:
                        <strong>{bill.payment_status}</strong>
                    </p>

                    <p>
                        Bill Date: {bill.bill_date}
                    </p>

                </div>

            ))}

        </div>
    );
}

export default PatientMyBills;