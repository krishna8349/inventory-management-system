import { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {

    const [data, setData] = useState({
        total_products: 0,
        total_customers: 0,
        total_orders: 0,
        low_stock_products: 0
    });

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        const res = await api.get("/dashboard");
        setData(res.data);
    };

    return (
        <div className="container">

            <h1>Dashboard</h1>

            <div className="card">
                <h3>Total Products</h3>
                <p>{data.total_products}</p>
            </div>

            <div className="card">
                <h3>Total Customers</h3>
                <p>{data.total_customers}</p>
            </div>

            <div className="card">
                <h3>Total Orders</h3>
                <p>{data.total_orders}</p>
            </div>

            <div className="card">
                <h3>Low Stock Products</h3>
                <p>{data.low_stock_products}</p>
            </div>

        </div>
    );
}