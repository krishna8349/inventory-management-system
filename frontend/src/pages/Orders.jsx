import { useEffect, useState } from "react";
import api from "../services/api";

export default function Orders() {
    const [form, setForm] = useState({
        customer_id: "",
        product_id: "",
        quantity: ""
    });

    const [orders, setOrders] = useState([]);

    // ✅ FETCH ORDERS
    const fetchOrders = async () => {
        try {
            const res = await api.get("/orders");
            setOrders(res.data); // IMPORTANT: backend returns array directly
        } catch (error) {
            console.log("Error fetching orders:", error);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    // ✅ CREATE ORDER
    const createOrder = async (e) => {
        e.preventDefault();

        try {
            const res = await api.post("/orders", {
                customer_id: Number(form.customer_id),
                product_id: Number(form.product_id),
                quantity: Number(form.quantity)
            });

            alert("Order Created. Total Amount: " + res.data.total_amount);

            setForm({
                customer_id: "",
                product_id: "",
                quantity: ""
            });

            // ✅ refresh list after creation
            fetchOrders();

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Failed to create order"
            );
        }
    };

    return (
        <div className="container">

            {/* CREATE ORDER FORM */}
            <h1>Create Order</h1>

            <form onSubmit={createOrder}>

                <input
                    placeholder="Customer ID"
                    value={form.customer_id}
                    onChange={(e) =>
                        setForm({ ...form, customer_id: e.target.value })
                    }
                />

                <input
                    placeholder="Product ID"
                    value={form.product_id}
                    onChange={(e) =>
                        setForm({ ...form, product_id: e.target.value })
                    }
                />

                <input
                    placeholder="Quantity"
                    value={form.quantity}
                    onChange={(e) =>
                        setForm({ ...form, quantity: e.target.value })
                    }
                />

                <button type="submit">Create Order</button>
            </form>

            {/* ORDER LIST */}
            <h2 style={{ marginTop: "30px" }}>Order List</h2>

            {orders.length === 0 ? (
                <p>No orders found</p>
            ) : (
                <table border="1" cellPadding="10" style={{ width: "100%", marginTop: "10px", borderCollapse: "collapse" }}>
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Customer ID</th>
                            <th>Product ID</th>
                            <th>Quantity</th>
                            <th>Total Amount</th>
                        </tr>
                    </thead>

                    <tbody>
                        {orders.map((order) => (
                            <tr key={order.id}>
                                <td>{order.id}</td>
                                <td>{order.customer_id}</td>
                                <td>{order.product_id}</td>
                                <td>{order.quantity}</td>
                                <td>₹{order.total_amount}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

        </div>
    );
}