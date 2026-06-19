import { useEffect, useState } from "react";
import api from "../services/api";

export default function Customers() {

    const [customers, setCustomers] = useState([]);

    const [form, setForm] = useState({
        full_name: "",
        email: "",
        phone: ""
    });

    const loadCustomers = async () => {
        try {
            const res = await api.get("/customers");
            setCustomers(res.data);
        } catch (error) {
            console.log("Error loading customers:", error);
        }
    };

    useEffect(() => {
        loadCustomers();
    }, []);

    const submit = async (e) => {
        e.preventDefault();

        try {
            await api.post("/customers", form);

            setForm({
                full_name: "",
                email: "",
                phone: ""
            });

            loadCustomers();
        } catch (error) {
            console.log("Error creating customer:", error);
        }
    };

    return (
        <div className="container">

            <h1>Customers</h1>

            {/* FORM */}
            <form onSubmit={submit}>

                <input
                    placeholder="Name"
                    value={form.full_name}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            full_name: e.target.value
                        })
                    }
                />

                <input
                    placeholder="Email"
                    value={form.email}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            email: e.target.value
                        })
                    }
                />

                <input
                    placeholder="Phone"
                    value={form.phone}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            phone: e.target.value
                        })
                    }
                />

                <button type="submit">Add Customer</button>
            </form>

            {/* TABLE */}
            <h2 style={{ marginTop: "30px" }}>Customer List</h2>

            {customers.length === 0 ? (
                <p>No customers found</p>
            ) : (
                <table
                    border="1"
                    cellPadding="10"
                    style={{
                        width: "100%",
                        marginTop: "10px",
                        borderCollapse: "collapse"
                    }}
                >
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                        </tr>
                    </thead>

                    <tbody>
                        {customers.map((c) => (
                            <tr key={c.id}>
                                <td>{c.id}</td>
                                <td>{c.full_name}</td>
                                <td>{c.email}</td>
                                <td>{c.phone}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

        </div>
    );
}

const deleteCustomer = async (id) => {

    try {

        await api.delete(
            `/customers/${id}`
        );

        loadCustomers();

    } catch (error) {

        alert(
            error.response?.data?.message ||
            "Delete failed"
        );
    }
};