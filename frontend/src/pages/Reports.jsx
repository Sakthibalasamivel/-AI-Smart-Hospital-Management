import React, { useState } from "react";

// import {
//     getReport,
//     downloadReport
// } from "../services/reportApi";

import {
    getReport,
    downloadReport
} from "../../services/reportApi";


function Reports() {

    const [report, setReport] = useState(null);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");


    const reportTypes = [

        "patients",
        "doctors",
        "appointments",
        "medical_records",
        "pharmacy",
        "billing"

    ];


    const loadReport = async (type) => {

        setLoading(true);

        setError("");

        try {

            const response = await getReport(type);

            setReport(response.data);

        } catch (err) {

            setError(
                err.response?.data?.detail ||
                "Unable to load report"
            );

        } finally {

            setLoading(false);

        }

    };


    const handleDownload = async (type) => {

        try {

            const response = await downloadReport(type);

            const url = window.URL.createObjectURL(
                new Blob([response.data], {
                    type: "application/pdf"
                })
            );

            const link = document.createElement("a");

            link.href = url;

            link.download = `${type}_report.pdf`;

            link.click();

            window.URL.revokeObjectURL(url);

        } catch (err) {

            setError("PDF Download Failed");

        }

    };


    return (

        <div className="reports-container">

            <h2>Hospital Reports</h2>

            <div className="report-buttons">

                {reportTypes.map(type => (

                    <div key={type}>

                        <button
                            onClick={() => loadReport(type)}
                        >

                            {type.toUpperCase()}

                        </button>

                        <button
                            onClick={() => handleDownload(type)}
                        >

                            Download PDF

                        </button>

                    </div>

                ))}

            </div>


            {loading && <p>Loading Report...</p>}

            {error && <p>{error}</p>}


            {report && (

                <div>

                    <h3>
                        {report.report_type} Report
                    </h3>

                    <p>
                        Total Records: {report.total_records}
                    </p>

                    <div className="report-table">

                        <table>

                            <thead>

                                <tr>

                                    {report.columns.map(column => (

                                        <th key={column}>
                                            {column}
                                        </th>

                                    ))}

                                </tr>

                            </thead>


                            <tbody>

                                {report.data.map((row, index) => (

                                    <tr key={index}>

                                        {row.map((value, i) => (

                                            <td key={i}>
                                                {value ?? ""}
                                            </td>

                                        ))}

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                </div>

            )}

        </div>

    );

}

export default Reports;