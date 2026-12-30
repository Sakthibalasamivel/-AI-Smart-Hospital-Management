// // import {

// //     BrowserRouter,

// //     Routes,

// //     Route,

// //     Link

// // } from "react-router-dom";


// // import PatientRegister from "./pages/PatientRegister";

// // import PatientLogin from "./pages/PatientLogin";

// // import PatientDashboard from "./pages/PatientDashboard";


// // import "./App.css";


// // function App() {

// //     return (

// //         <BrowserRouter>

// //             <nav>

// //                 <h2>AI Smart Hospital</h2>

// //                 <Link to="/">Home</Link>

// //                 <Link to="/patient-register">

// //                     Register

// //                 </Link>

// //                 <Link to="/patient-login">

// //                     Login

// //                 </Link>

// //             </nav>


// //             <Routes>

// //                 <Route

// //                     path="/"

// //                     element={

// //                         <h1 className="home">

// //                             Welcome to AI Smart Hospital

// //                         </h1>

// //                     }

// //                 />


// //                 <Route

// //                     path="/patient-register"

// //                     element={<PatientRegister />}

// //                 />


// //                 <Route

// //                     path="/patient-login"

// //                     element={<PatientLogin />}

// //                 />


// //                 <Route

// //                     path="/patient-dashboard"

// //                     element={<PatientDashboard />}

// //                 />

// //             </Routes>

// //         </BrowserRouter>

// //     );

// // }


// // export default App;












// // old code
// // import {
// //     BrowserRouter,
// //     Routes,
// //     Route,
// //     Link
// // } from "react-router-dom";

// // import PatientRegister from "./pages/PatientRegister";
// // import PatientLogin from "./pages/PatientLogin";
// // import PatientDashboard from "./pages/PatientDashboard";

// // import DoctorRegister from "./pages/DoctorRegister";
// // import DoctorLogin from "./pages/DoctorLogin";
// // import DoctorDashboard from "./pages/DoctorDashboard";

// // import AppointmentBooking from "./pages/AppointmentBooking";
// // import DoctorAppointments from "./pages/DoctorAppointments";

// // import DoctorMedicalRecords from "./pages/DoctorMedicalRecords";

// // import PatientMedicalHistory from "./pages/PatientMedicalHistory";

// // import PharmacyDashboard from "./pages/PharmacyDashboard";

// // import LowStockMedicines from "./pages/LowStockMedicines";

// // import PatientMyBills from "./pages/PatientMyBills";
// // import CreateBill from "./pages/CreateBill";

// // import AIPrediction from "./pages/AIPrediction";
// // import PredictionHistory from "./pages/PredictionHistory";

// // import MedicalChatbot from "./pages/MedicalChatbot";

// // import Reports from "./pages/Reports";

// // import AdminLogin from "./pages/AdminLogin";

// // import AdminDashboard from "./pages/AdminDashboard";

// // import "./App.css";


// // function Home() {

// //     return (

// //         <div className="home">

// //             <h1>AI Smart Hospital Management System</h1>

// //             <h2>Welcome to Our Hospital</h2>

// //             <div className="home-links">

// //                 <Link to="/patient-register">
// //                     Patient Registration
// //                 </Link>

// //                 <Link to="/patient-login">
// //                     Patient Login
// //                 </Link>

// //                 <Link to="/doctor-register">
// //                     Doctor Registration
// //                 </Link>

// //                 <Link to="/doctor-login">
// //                     Doctor Login
// //                 </Link>
// //                 <Link to="/appointments">
// //                     Book Appointment
// //                 </Link>

// //                 <Link to="/doctor-appointments">
// //                     Doctor Appointments
// //                 </Link>
// //                 <Link to="/doctor-medical-records">

// //                     Add Medical Records

// //                 </Link>
// //                 <Link to="/reports">

// //                     PDF Download

// //                 </Link>


// //                 <Link to="/patient-medical-history">

// //                     My Medical History

// //                 </Link>
// //                 <Link to="/pharmacy">
// //                     Pharmacy Management
// //                 </Link>

// //                 <Link to="/low-stock-medicines">
// //                     Low Stock Medicines
// //                 </Link>

// //             </div>

// //         </div>
// //     );
// // }


// // function App() {

// //     return (

// //         <BrowserRouter>

// //             <nav className="navbar">

// //                 <h2>AI Hospital</h2>

// //                 <Link to="/">Home</Link>

// //                 <Link to="/patient-login">Patient</Link>

// //                 <Link to="/doctor-login">Doctor</Link>
// //                 <Link to="/medical-chatbot">chatbot</Link>

// //             </nav>


// //             <Routes>

// //                 <Route path="/" element={<Home />} />

// //                 <Route
// //                     path="/patient-register"
// //                     element={<PatientRegister />}
// //                 />

// //                 <Route
// //                     path="/patient-login"
// //                     element={<PatientLogin />}
// //                 />

// //                 <Route
// //                     path="/patient-dashboard"
// //                     element={<PatientDashboard />}
// //                 />

// //                 <Route
// //                     path="/doctor-register"
// //                     element={<DoctorRegister />}
// //                 />

// //                 <Route
// //                     path="/doctor-login"
// //                     element={<DoctorLogin />}
// //                 />

// //                 <Route
// //                     path="/doctor-dashboard"
// //                     element={<DoctorDashboard />}
// //                 />
// //                 <Route
// //                     path="/appointments"
// //                     element={<AppointmentBooking />}
// //                 />

// //                 <Route
// //                     path="/doctor-appointments"
// //                     element={<DoctorAppointments />}
// //                 />
// //                 <Route

// //                     path="/doctor-medical-records"

// //                     element={<DoctorMedicalRecords />}

// //                 />


// //                 <Route

// //                     path="/patient-medical-history"

// //                     element={<PatientMedicalHistory />}

// //                 />
// //                 <Route
// //                     path="/pharmacy"
// //                     element={<PharmacyDashboard />}
// //                 />

// //                 <Route
// //                     path="/low-stock-medicines"
// //                     element={<LowStockMedicines />}
// //                 />
// //                 <Route
// //                     path="/patient-my-bills"
// //                     element={<PatientMyBills />}
// //                 />

// //                 <Route
// //                     path="/create-bill"
// //                     element={<CreateBill />}
// //                 />
// //                 <Route
// //                     path="/ai-prediction"
// //                     element={<AIPrediction />}
// //                 />

// //                 <Route
// //                     path="/prediction-history"
// //                     element={<PredictionHistory />}
// //                 />
// //                 <Route
// //                     path="/medical-chatbot"
// //                     element={<MedicalChatbot />}
// //                 />
// //                 <Route
// //                     path="/reports"
// //                     element={<Reports />}
// //                 />
// //                 <Route
// //                     path="/admin-login"
// //                     element={<AdminLogin />}
// //                 />

// //                 <Route
// //                     path="/admin-dashboard"
// //                     element={<AdminDashboard />}
// //                 />

// //             </Routes>

// //         </BrowserRouter>
// //     );
// // }

// // export default App;




// import { useState } from "react";
// import {
//     BrowserRouter,
//     Routes,
//     Route,
//     Link
// } from "react-router-dom";

// import PatientRegister from "./pages/PatientRegister";
// import PatientLogin from "./pages/PatientLogin";
// import PatientDashboard from "./pages/PatientDashboard";

// import DoctorRegister from "./pages/DoctorRegister";
// import DoctorLogin from "./pages/DoctorLogin";
// import DoctorDashboard from "./pages/DoctorDashboard";

// import AppointmentBooking from "./pages/AppointmentBooking";
// import DoctorAppointments from "./pages/DoctorAppointments";

// import DoctorMedicalRecords from "./pages/DoctorMedicalRecords";
// import PatientMedicalHistory from "./pages/PatientMedicalHistory";

// import PharmacyDashboard from "./pages/PharmacyDashboard";
// import LowStockMedicines from "./pages/LowStockMedicines";

// import PatientMyBills from "./pages/PatientMyBills";
// import CreateBill from "./pages/CreateBill";

// import AIPrediction from "./pages/AIPrediction";
// import PredictionHistory from "./pages/PredictionHistory";

// import MedicalChatbot from "./pages/MedicalChatbot";
// import Reports from "./pages/Reports";

// import AdminLogin from "./pages/AdminLogin";
// import AdminDashboard from "./pages/AdminDashboard";

// import "./App.css";

// const ROLE_MENUS = {
//     patient: {
//         title: "Patient Portal",
//         description: "Registration, login, appointment booking, medical history, bills matrum AI tools",
//         links: [
//             { label: "Patient Registration", to: "/patient-register" },
//             { label: "Patient Login", to: "/patient-login" },
//             { label: "Patient Dashboard", to: "/patient-dashboard" },
//             { label: "Book Appointment", to: "/appointments" },
//             { label: "My Medical History", to: "/patient-medical-history" },
//             { label: "My Bills", to: "/patient-my-bills" },
//             { label: "AI Prediction", to: "/ai-prediction" },
//             { label: "Prediction History", to: "/prediction-history" },
//             { label: "Medical Chatbot", to: "/medical-chatbot" },
//             { label: "Reports / PDF Download", to: "/reports" }
//         ]
//     },
//     doctor: {
//         title: "Doctor Portal",
//         description: "Doctor registration, login, appointments, medical records matrum AI insights",
//         links: [
//             { label: "Doctor Registration", to: "/doctor-register" },
//             { label: "Doctor Login", to: "/doctor-login" },
//             { label: "Doctor Dashboard", to: "/doctor-dashboard" },
//             { label: "Doctor Appointments", to: "/doctor-appointments" },
//             { label: "Add Medical Records", to: "/doctor-medical-records" },
//             { label: "AI Prediction", to: "/ai-prediction" },
//             { label: "Prediction History", to: "/prediction-history" },
//             { label: "Medical Chatbot", to: "/medical-chatbot" },
//             { label: "Reports / PDF Download", to: "/reports" }
//         ]
//     },
//     admin: {
//         title: "Admin Portal",
//         description: "Admin login, dashboard, billing, pharmacy stock matrum hospital reports",
//         links: [
//             { label: "Admin Login", to: "/admin-login" },
//             { label: "Admin Dashboard", to: "/admin-dashboard" },
//             { label: "Create Bill", to: "/create-bill" },
//             { label: "Patient Bills", to: "/patient-my-bills" },
//             { label: "Pharmacy Management", to: "/pharmacy" },
//             { label: "Low Stock Medicines", to: "/low-stock-medicines" },
//             { label: "Reports / PDF Download", to: "/reports" }
//         ]
//     }
// };

// function RolePortal({ roleKey }) {
//     const portal = ROLE_MENUS[roleKey];

//     return (
//         <div className="portal-page">
//             <h2>{portal.title}</h2>
//             <p>{portal.description}</p>
//             <div className="role-links">
//                 {portal.links.map((item) => (
//                     <Link key={item.to} to={item.to} className="portal-btn">
//                         {item.label}
//                     </Link>
//                 ))}
//             </div>
//         </div>
//     );
// }

// function Home({ activeRole, setActiveRole }) {
//     const currentMenu = ROLE_MENUS[activeRole];

//     return (
//         <div className="home">
//             <h1>AI Smart Hospital Management System</h1>
//             <h2>Welcome to Our Hospital</h2>

//             <div className="role-tabs">
//                 <button
//                     type="button"
//                     className={activeRole === "patient" ? "active" : ""}
//                     onClick={() => setActiveRole("patient")}
//                 >
//                     Patient
//                 </button>
//                 <button
//                     type="button"
//                     className={activeRole === "doctor" ? "active" : ""}
//                     onClick={() => setActiveRole("doctor")}
//                 >
//                     Doctor
//                 </button>
//                 <button
//                     type="button"
//                     className={activeRole === "admin" ? "active" : ""}
//                     onClick={() => setActiveRole("admin")}
//                 >
//                     Admin
//                 </button>
//             </div>

//             <div className="home-links">
//                 <h3>{currentMenu.title}</h3>
//                 <p>{currentMenu.description}</p>
//                 {currentMenu.links.map((item) => (
//                     <Link key={item.to} to={item.to}>
//                         {item.label}
//                     </Link>
//                 ))}
//             </div>
//         </div>
//     );
// }

// function App() {
//     const [activeRole, setActiveRole] = useState("patient");

//     return (
//         <BrowserRouter>
//             <nav className="navbar">
//                 <h2>AI Hospital</h2>
//                 <Link to="/" onClick={() => setActiveRole("patient")}>
//                     Home
//                 </Link>
//                 <Link to="/patient" onClick={() => setActiveRole("patient")}>
//                     Patient
//                 </Link>
//                 <Link to="/doctor" onClick={() => setActiveRole("doctor")}>
//                     Doctor
//                 </Link>
//                 <Link to="/admin" onClick={() => setActiveRole("admin")}>
//                     Admin
//                 </Link>
//                 <Link to="/medical-chatbot">Chatbot</Link>
//             </nav>

//             <Routes>
//                 <Route
//                     path="/"
//                     element={<Home activeRole={activeRole} setActiveRole={setActiveRole} />}
//                 />

//                 {/* Role Hub Routes */}
//                 <Route path="/patient" element={<RolePortal roleKey="patient" />} />
//                 <Route path="/doctor" element={<RolePortal roleKey="doctor" />} />
//                 <Route path="/admin" element={<RolePortal roleKey="admin" />} />

//                 {/* Patient Routes */}
//                 <Route path="/patient-register" element={<PatientRegister />} />
//                 <Route path="/patient-login" element={<PatientLogin />} />
//                 <Route path="/patient-dashboard" element={<PatientDashboard />} />
//                 <Route path="/appointments" element={<AppointmentBooking />} />
//                 <Route path="/patient-medical-history" element={<PatientMedicalHistory />} />
//                 <Route path="/patient-my-bills" element={<PatientMyBills />} />

//                 {/* Doctor Routes */}
//                 <Route path="/doctor-register" element={<DoctorRegister />} />
//                 <Route path="/doctor-login" element={<DoctorLogin />} />
//                 <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
//                 <Route path="/doctor-appointments" element={<DoctorAppointments />} />
//                 <Route path="/doctor-medical-records" element={<DoctorMedicalRecords />} />

//                 {/* Admin, Billing & Pharmacy Routes */}
//                 <Route path="/admin-login" element={<AdminLogin />} />
//                 <Route path="/admin-dashboard" element={<AdminDashboard />} />
//                 <Route path="/create-bill" element={<CreateBill />} />
//                 <Route path="/pharmacy" element={<PharmacyDashboard />} />
//                 <Route path="/low-stock-medicines" element={<LowStockMedicines />} />

//                 {/* AI & Reports Routes */}
//                 <Route path="/ai-prediction" element={<AIPrediction />} />
//                 <Route path="/prediction-history" element={<PredictionHistory />} />
//                 <Route path="/medical-chatbot" element={<MedicalChatbot />} />
//                 <Route path="/reports" element={<Reports />} />
//             </Routes>
//         </BrowserRouter>
//     );
// }

// export default App;






import { useEffect, useRef, useState } from "react";
import {
    BrowserRouter,
    Routes,
    Route,
    Link,
    useLocation
} from "react-router-dom";

import PatientRegister from "./pages/PatientRegister";
import PatientLogin from "./pages/PatientLogin";
import PatientDashboard from "./pages/PatientDashboard";

import DoctorRegister from "./pages/DoctorRegister";
import DoctorLogin from "./pages/DoctorLogin";
import DoctorDashboard from "./pages/DoctorDashboard";

import AppointmentBooking from "./pages/AppointmentBooking";
import DoctorAppointments from "./pages/DoctorAppointments";

import DoctorMedicalRecords from "./pages/DoctorMedicalRecords";
import PatientMedicalHistory from "./pages/PatientMedicalHistory";

import PharmacyDashboard from "./pages/PharmacyDashboard";
import LowStockMedicines from "./pages/LowStockMedicines";

import PatientMyBills from "./pages/PatientMyBills";
import CreateBill from "./pages/CreateBill";

import AIPrediction from "./pages/AIPrediction";
import PredictionHistory from "./pages/PredictionHistory";

import MedicalChatbot from "./pages/MedicalChatbot";
import Reports from "./pages/Reports";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

import "./App.css";


const ROLE_MENUS = {

    patient: {
        title: "Patient Portal",
        description:
            "Registration, login, appointment booking, medical history, bills matrum AI tools",

        links: [
            { label: "Patient Registration", to: "/patient-register" },
            { label: "Patient Login", to: "/patient-login" },
            { label: "Patient Dashboard", to: "/patient-dashboard" },
            { label: "Book Appointment", to: "/appointments" },
            { label: "My Medical History", to: "/patient-medical-history" },
            { label: "My Bills", to: "/patient-my-bills" },
            { label: "AI Prediction", to: "/ai-prediction" },
            { label: "Prediction History", to: "/prediction-history" },
            { label: "Medical Chatbot", to: "/medical-chatbot" },
            { label: "Reports / PDF Download", to: "/reports" }
        ]
    },

    doctor: {
        title: "Doctor Portal",
        description:
            "Doctor registration, login, appointments, medical records matrum AI insights",

        links: [
            { label: "Doctor Registration", to: "/doctor-register" },
            { label: "Doctor Login", to: "/doctor-login" },
            { label: "Doctor Dashboard", to: "/doctor-dashboard" },
            { label: "Doctor Appointments", to: "/doctor-appointments" },
            { label: "Add Medical Records", to: "/doctor-medical-records" },
            { label: "AI Prediction", to: "/ai-prediction" },
            { label: "Prediction History", to: "/prediction-history" },
            { label: "Medical Chatbot", to: "/medical-chatbot" },
            { label: "Reports / PDF Download", to: "/reports" }
        ]
    },

    admin: {
        title: "Admin Portal",
        description:
            "Admin login, dashboard, billing, pharmacy stock matrum hospital reports",

        links: [
            { label: "Admin Login", to: "/admin-login" },
            { label: "Admin Dashboard", to: "/admin-dashboard" },
            { label: "Create Bill", to: "/create-bill" },
            { label: "Patient Bills", to: "/patient-my-bills" },
            { label: "Pharmacy Management", to: "/pharmacy" },
            { label: "Low Stock Medicines", to: "/low-stock-medicines" },
            { label: "Reports / PDF Download", to: "/reports" }
        ]
    }

};


// ========================================
// RESPONSIVE NAVBAR
// ========================================

function Navbar({ setActiveRole }) {

    const [menuOpen, setMenuOpen] = useState(false);

    const navbarRef = useRef(null);

    const location = useLocation();


    // Route change ஆனதும் menu close ஆகும்
    useEffect(() => {

        setMenuOpen(false);

    }, [location.pathname]);


    // Outside click மற்றும் Escape key
    useEffect(() => {

        function handleOutsideClick(event) {

            if (
                navbarRef.current &&
                !navbarRef.current.contains(event.target)
            ) {

                setMenuOpen(false);

            }

        }


        function handleEscape(event) {

            if (event.key === "Escape") {

                setMenuOpen(false);

            }

        }


        document.addEventListener(
            "pointerdown",
            handleOutsideClick
        );

        document.addEventListener(
            "keydown",
            handleEscape
        );


        return () => {

            document.removeEventListener(
                "pointerdown",
                handleOutsideClick
            );

            document.removeEventListener(
                "keydown",
                handleEscape
            );

        };

    }, []);


    function closeMenu() {

        setMenuOpen(false);

    }


    function handleRoleClick(role) {

        setActiveRole(role);

        closeMenu();

    }


    return (

        <nav
            className="navbar"
            ref={navbarRef}
        >

            {/* Logo */}

            <div className="navbar-brand">

                <h2>AI Hospital</h2>

            </div>


            {/* Hamburger Button */}

            <button
                type="button"

                className={`navbar-toggle ${
                    menuOpen ? "is-open" : ""
                }`}

                aria-label={
                    menuOpen
                        ? "Close navigation menu"
                        : "Open navigation menu"
                }

                aria-expanded={menuOpen}

                aria-controls="main-navbar-links"

                onClick={() =>
                    setMenuOpen(previous => !previous)
                }
            >

                <span></span>

                <span></span>

                <span></span>

            </button>


            {/* Navigation Links */}

            <div
                id="main-navbar-links"

                className={`navbar-links ${
                    menuOpen ? "is-open" : ""
                }`}
            >

                <Link
                    to="/"

                    onClick={() => {

                        setActiveRole("patient");

                        closeMenu();

                    }}
                >
                    Home
                </Link>


                <Link
                    to="/patient"

                    onClick={() =>
                        handleRoleClick("patient")
                    }
                >
                    Patient
                </Link>


                <Link
                    to="/doctor"

                    onClick={() =>
                        handleRoleClick("doctor")
                    }
                >
                    Doctor
                </Link>


                <Link
                    to="/admin"

                    onClick={() =>
                        handleRoleClick("admin")
                    }
                >
                    Admin
                </Link>


                <Link
                    to="/medical-chatbot"

                    onClick={closeMenu}
                >
                    Chatbot
                </Link>

            </div>

        </nav>

    );

}


// ========================================
// ROLE PORTAL
// ========================================

function RolePortal({ roleKey }) {

    const portal = ROLE_MENUS[roleKey];


    return (

        <div className="portal-page">

            <h2>{portal.title}</h2>

            <p>{portal.description}</p>


            <div className="role-links">

                {portal.links.map(item => (

                    <Link
                        key={item.to}

                        to={item.to}

                        className="portal-btn"
                    >

                        {item.label}

                    </Link>

                ))}

            </div>

        </div>

    );

}


// ========================================
// HOME PAGE
// ========================================

function Home({ activeRole, setActiveRole }) {

    const currentMenu = ROLE_MENUS[activeRole];


    return (

        <div className="home">

            <h1>
                AI Smart Hospital Management System
            </h1>

            <h2>
                Welcome to Our Hospital
            </h2>


            {/* Role Tabs */}

            <div className="role-tabs">

                <button
                    type="button"

                    className={
                        activeRole === "patient"
                            ? "active"
                            : ""
                    }

                    onClick={() =>
                        setActiveRole("patient")
                    }
                >
                    Patient
                </button>


                <button
                    type="button"

                    className={
                        activeRole === "doctor"
                            ? "active"
                            : ""
                    }

                    onClick={() =>
                        setActiveRole("doctor")
                    }
                >
                    Doctor
                </button>


                <button
                    type="button"

                    className={
                        activeRole === "admin"
                            ? "active"
                            : ""
                    }

                    onClick={() =>
                        setActiveRole("admin")
                    }
                >
                    Admin
                </button>

            </div>


            {/* Home Links */}

            <div className="home-links">

                <h3>{currentMenu.title}</h3>

                <p>{currentMenu.description}</p>


                {currentMenu.links.map(item => (

                    <Link
                        key={item.to}
                        to={item.to}
                    >

                        {item.label}

                    </Link>

                ))}

            </div>

        </div>

    );

}


// ========================================
// MAIN APP CONTENT
// ========================================

function AppContent() {

    const [activeRole, setActiveRole] = useState("patient");


    return (

        <>

            <Navbar
                setActiveRole={setActiveRole}
            />


            <Routes>


                {/* HOME */}

                <Route
                    path="/"

                    element={

                        <Home
                            activeRole={activeRole}

                            setActiveRole={setActiveRole}
                        />

                    }
                />


                {/* ROLE HUB ROUTES */}

                <Route
                    path="/patient"

                    element={
                        <RolePortal roleKey="patient" />
                    }
                />


                <Route
                    path="/doctor"

                    element={
                        <RolePortal roleKey="doctor" />
                    }
                />


                <Route
                    path="/admin"

                    element={
                        <RolePortal roleKey="admin" />
                    }
                />


                {/* PATIENT ROUTES */}

                <Route
                    path="/patient-register"

                    element={<PatientRegister />}
                />


                <Route
                    path="/patient-login"

                    element={<PatientLogin />}
                />


                <Route
                    path="/patient-dashboard"

                    element={<PatientDashboard />}
                />


                <Route
                    path="/appointments"

                    element={<AppointmentBooking />}
                />


                <Route
                    path="/patient-medical-history"

                    element={<PatientMedicalHistory />}
                />


                <Route
                    path="/patient-my-bills"

                    element={<PatientMyBills />}
                />


                {/* DOCTOR ROUTES */}

                <Route
                    path="/doctor-register"

                    element={<DoctorRegister />}
                />


                <Route
                    path="/doctor-login"

                    element={<DoctorLogin />}
                />


                <Route
                    path="/doctor-dashboard"

                    element={<DoctorDashboard />}
                />


                <Route
                    path="/doctor-appointments"

                    element={<DoctorAppointments />}
                />


                <Route
                    path="/doctor-medical-records"

                    element={<DoctorMedicalRecords />}
                />


                {/* ADMIN ROUTES */}

                <Route
                    path="/admin-login"

                    element={<AdminLogin />}
                />


                <Route
                    path="/admin-dashboard"

                    element={<AdminDashboard />}
                />


                {/* BILLING ROUTES */}

                <Route
                    path="/create-bill"

                    element={<CreateBill />}
                />


                {/* PHARMACY ROUTES */}

                <Route
                    path="/pharmacy"

                    element={<PharmacyDashboard />}
                />


                <Route
                    path="/low-stock-medicines"

                    element={<LowStockMedicines />}
                />


                {/* AI ROUTES */}

                <Route
                    path="/ai-prediction"

                    element={<AIPrediction />}
                />


                <Route
                    path="/prediction-history"

                    element={<PredictionHistory />}
                />


                <Route
                    path="/medical-chatbot"

                    element={<MedicalChatbot />}
                />


                {/* REPORTS */}

                <Route
                    path="/reports"

                    element={<Reports />}
                />


            </Routes>

        </>

    );

}


// ========================================
// APP
// ========================================

function App() {

    return (

        <BrowserRouter>

            <AppContent />

        </BrowserRouter>

    );

}


export default App;