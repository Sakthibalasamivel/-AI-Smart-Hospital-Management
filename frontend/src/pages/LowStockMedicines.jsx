import { useEffect, useState } from "react";

// import pharmacyApi from "../services/pharmacyApi";
import pharmacyApi from "../../services/pharmacyApi";


function LowStockMedicines() {

    const [medicines, setMedicines] = useState([]);


    useEffect(() => {

        fetchLowStock();

    }, []);


    const fetchLowStock = async () => {

        try {

            const response = await pharmacyApi.get(

                "/pharmacy/low-stock"

            );

            setMedicines(response.data);

        } catch (error) {

            alert("Unable to load low stock medicines");

        }

    };


    return (

        <div className="dashboard">

            <h1>Low Stock Medicines</h1>


            {medicines.length === 0 && (

                <p>All medicines have sufficient stock.</p>

            )}


            {medicines.map((medicine) => (

                <div

                    className="profile-card"

                    key={medicine.medicine_id}

                >

                    <h3>{medicine.medicine_name}</h3>

                    <p>

                        Available Quantity: {medicine.quantity}

                    </p>

                    <p>

                        Price: ₹{medicine.price}

                    </p>

                    <p>

                        Manufacturer: {medicine.manufacturer}

                    </p>

                </div>

            ))}

        </div>

    );

}


export default LowStockMedicines;