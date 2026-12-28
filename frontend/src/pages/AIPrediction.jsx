import React, { useState } from "react";

// import { predictDisease } from "../services/predictionApi";

import { predictDisease } from "../../services/predictionApi";


function AIPrediction() {

    const [symptoms, setSymptoms] = useState({
        fever: 0,
        cough: 0,
        headache: 0,
        fatigue: 0,
        body_pain: 0,
        sore_throat: 0
    });

    const [result, setResult] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);


    const handleChange = (e) => {

        setSymptoms({
            ...symptoms,
            [e.target.name]: Number(e.target.value)
        });

    };


    const handleSubmit = async (e) => {

        e.preventDefault();

        setResult("");
        setError("");
        setLoading(true);

        try {

            const response = await predictDisease(symptoms);
            console.log("Prediction API Response:", response.data);
            setResult(response.data.predicted_disease);

        } catch (err) {

            setError(
                err.response?.data?.detail ||
                "Prediction failed"
            );

        } finally {

            setLoading(false);

        }

    };


    const symptomList = [
        ["fever", "Fever"],
        ["cough", "Cough"],
        ["headache", "Headache"],
        ["fatigue", "Fatigue"],
        ["body_pain", "Body Pain"],
        ["sore_throat", "Sore Throat"]
    ];


    return (

        <div className="prediction-container">

            <h2>AI Disease Prediction</h2>

            <p>
                Select your symptoms below.
            </p>

            <form onSubmit={handleSubmit}>

                {symptomList.map(([key, label]) => (

                    <div className="symptom-row" key={key}>

                        <label>{label}</label>

                        <select
                            name={key}
                            value={symptoms[key]}
                            onChange={handleChange}
                        >

                            <option value="0">No</option>

                            <option value="1">Yes</option>

                        </select>

                    </div>

                ))}


                <button type="submit" disabled={loading}>
                    {loading ? "Predicting..." : "Predict"}
                </button>

            </form>


            {result && (

                <div className="prediction-result">

                    <h3>Predicted Category</h3>

                    <h2>{result}</h2>

                    <p>
                        Educational demonstration only.
                        This is not a medical diagnosis.
                    </p>

                </div>

            )}


            {error && <p>{error}</p>}

        </div>

    );

}

export default AIPrediction;






// // new code
// import React, { useState } from "react";

// import { predictDisease } from "../../services/predictionApi";


// function AIPrediction() {

//     const [symptoms, setSymptoms] = useState({

//         fever: 0,
//         cough: 0,
//         headache: 0,
//         fatigue: 0,
//         body_pain: 0,
//         sore_throat: 0

//     });

//     const [result, setResult] = useState("");

//     const [error, setError] = useState("");

//     const [loading, setLoading] = useState(false);


//     const handleChange = (e) => {

//         setSymptoms({

//             ...symptoms,

//             [e.target.name]: Number(e.target.value)

//         });

//     };


//     const handleSubmit = async (e) => {

//         e.preventDefault();

//         setResult("");

//         setError("");

//         setLoading(true);

//         try {

//             const response = await predictDisease(symptoms);

//             setResult(response.data.predicted_disease);

//         }

//         catch (err) {

//             console.error("Prediction Error:", err);

//             console.error(
//                 "Backend Error:",
//                 err.response?.data
//             );

//             if (err.response?.status === 401) {

//                 setError(
//                     "Session expired or invalid token. Please login again."
//                 );

//             }

//             else if (err.response?.status === 403) {

//                 setError(
//                     "Patient access only."
//                 );

//             }

//             else {

//                 setError(
//                     err.response?.data?.detail ||
//                     err.message ||
//                     "Prediction failed"
//                 );

//             }

//         }

//         finally {

//             setLoading(false);

//         }

//     };


//     const symptomList = [

//         ["fever", "Fever"],

//         ["cough", "Cough"],

//         ["headache", "Headache"],

//         ["fatigue", "Fatigue"],

//         ["body_pain", "Body Pain"],

//         ["sore_throat", "Sore Throat"]

//     ];


//     return (

//         <div className="prediction-container">

//             <h2>AI Disease Prediction</h2>

//             <p>
//                 Select your symptoms below.
//             </p>


//             <form onSubmit={handleSubmit}>

//                 {symptomList.map(([key, label]) => (

//                     <div className="symptom-row" key={key}>

//                         <label>{label}</label>

//                         <select
//                             name={key}
//                             value={symptoms[key]}
//                             onChange={handleChange}
//                         >

//                             <option value="0">No</option>

//                             <option value="1">Yes</option>

//                         </select>

//                     </div>

//                 ))}


//                 <button
//                     type="submit"
//                     disabled={loading}
//                 >

//                     {loading
//                         ? "Predicting..."
//                         : "Predict"
//                     }

//                 </button>

//             </form>


//             {result && (

//                 <div className="prediction-result">

//                     <h3>Predicted Category</h3>

//                     <h2>{result}</h2>

//                     <p>
//                         Educational demonstration only.
//                         This is not a medical diagnosis.
//                     </p>

//                 </div>

//             )}


//             {error && (

//                 <div className="error-message">

//                     {error}

//                 </div>

//             )}

//         </div>

//     );

// }

// export default AIPrediction;