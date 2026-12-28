import { useEffect, useState } from "react";

// import pharmacyApi from "../services/pharmacyApi";
import pharmacyApi from "../../services/pharmacyApi";


function PharmacyDashboard() {

    const [medicines, setMedicines] = useState([]);

    const [form, setForm] = useState({

        medicine_name: "",

        quantity: "",

        price: "",

        expiry_date: "",

        description: "",

        manufacturer: ""

    });


    const [editingId, setEditingId] = useState(null);


    // Fetch Medicines
    const fetchMedicines = async () => {

        try {

            const response = await pharmacyApi.get(
                "/pharmacy/medicines"
            );

            setMedicines(response.data);

        } catch (error) {

            alert("Unable to load medicines");

        }

    };


    useEffect(() => {

        fetchMedicines();

    }, []);


    // Handle Input
    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };


    // Add / Update Medicine
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const medicineData = {

                ...form,

                quantity: Number(form.quantity),

                price: Number(form.price)

            };


            if (editingId) {

                await pharmacyApi.put(

                    `/pharmacy/update/${editingId}`,

                    medicineData

                );

                alert("Medicine Updated Successfully");

            } else {

                await pharmacyApi.post(

                    "/pharmacy/add",

                    medicineData

                );

                alert("Medicine Added Successfully");

            }


            setForm({

                medicine_name: "",

                quantity: "",

                price: "",

                expiry_date: "",

                description: "",

                manufacturer: ""

            });


            setEditingId(null);

            fetchMedicines();

        } catch (error) {

            alert(

                error.response?.data?.detail ||

                "Operation Failed"

            );

        }

    };


    // Edit Medicine
    const editMedicine = (medicine) => {

        setEditingId(medicine.medicine_id);

        setForm({

            medicine_name: medicine.medicine_name,

            quantity: medicine.quantity,

            price: medicine.price,

            expiry_date: medicine.expiry_date,

            description: medicine.description || "",

            manufacturer: medicine.manufacturer || ""

        });

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    };


    // Delete Medicine
    const deleteMedicine = async (id) => {

        if (!window.confirm("Delete this medicine?")) {

            return;

        }

        try {

            await pharmacyApi.delete(

                `/pharmacy/delete/${id}`

            );

            alert("Medicine Deleted Successfully");

            fetchMedicines();

        } catch (error) {

            alert("Delete Failed");

        }

    };


    return (

        <div className="dashboard">

            <h1>Pharmacy Management</h1>


            <div className="form-container">

                <h2>

                    {editingId ? "Update Medicine" : "Add Medicine"}

                </h2>


                <form onSubmit={handleSubmit}>


                    <input

                        name="medicine_name"

                        placeholder="Medicine Name"

                        value={form.medicine_name}

                        onChange={handleChange}

                        required

                    />


                    <input

                        name="quantity"

                        type="number"

                        placeholder="Quantity"

                        min="0"

                        value={form.quantity}

                        onChange={handleChange}

                        required

                    />


                    <input

                        name="price"

                        type="number"

                        placeholder="Price"

                        min="0.01"

                        step="0.01"

                        value={form.price}

                        onChange={handleChange}

                        required

                    />


                    <label>Expiry Date</label>

                    <input

                        name="expiry_date"

                        type="date"

                        value={form.expiry_date}

                        onChange={handleChange}

                        required

                    />


                    <textarea

                        name="description"

                        placeholder="Description"

                        value={form.description}

                        onChange={handleChange}

                    />


                    <input

                        name="manufacturer"

                        placeholder="Manufacturer"

                        value={form.manufacturer}

                        onChange={handleChange}

                    />


                    <button type="submit">

                        {editingId ? "Update Medicine" : "Add Medicine"}

                    </button>


                    {editingId && (

                        <button

                            type="button"

                            onClick={() => {

                                setEditingId(null);

                                setForm({

                                    medicine_name: "",

                                    quantity: "",

                                    price: "",

                                    expiry_date: "",

                                    description: "",

                                    manufacturer: ""

                                });

                            }}

                        >

                            Cancel Edit

                        </button>

                    )}


                </form>

            </div>


            <h2>Medicine List</h2>


            <div className="medicine-list">

                {medicines.map((medicine) => (

                    <div

                        className="profile-card"

                        key={medicine.medicine_id}

                    >

                        <h3>{medicine.medicine_name}</h3>


                        <p>

                            Quantity: {medicine.quantity}

                        </p>


                        <p>

                            Price: ₹{medicine.price}

                        </p>


                        <p>

                            Expiry: {medicine.expiry_date}

                        </p>


                        <p>

                            Manufacturer: {medicine.manufacturer}

                        </p>


                        <button

                            onClick={() => editMedicine(medicine)}

                        >

                            Edit

                        </button>


                        <button

                            onClick={() => deleteMedicine(

                                medicine.medicine_id

                            )}

                        >

                            Delete

                        </button>


                    </div>

                ))}

            </div>


        </div>

    );

}


export default PharmacyDashboard;