import React, { useEffect, useState } from "react";

// import {
//     getPredictionHistory
// } from "../services/predictionApi";

import {
    getPredictionHistory
} from "../../services/predictionApi";


function PredictionHistory() {

    const [history, setHistory] = useState([]);

    const [error, setError] = useState("");


    useEffect(() => {

        loadHistory();

    }, []);


    const loadHistory = async () => {

        try {

            const response = await getPredictionHistory();

            setHistory(response.data);

        } catch (err) {

            setError(
                err.response?.data?.detail ||
                "Unable to load history"
            );

        }

    };


    return (

        <div className="prediction-container">

            <h2>My Prediction History</h2>

            {error && <p>{error}</p>}

            {history.length === 0 && !error && (
                <p>No prediction history found.</p>
            )}


            {history.map((item) => (

                <div
                    className="prediction-card"
                    key={item.prediction_id}
                >

                    <h3>
                        Prediction #{item.prediction_id}
                    </h3>

                    <p>
                        Symptoms: {item.symptoms}
                    </p>

                    <h3>
                        Result: {item.predicted_disease}
                    </h3>

                    <p>
                        Date: {item.prediction_date}
                    </p>

                </div>

            ))}

        </div>

    );

}

export default PredictionHistory;