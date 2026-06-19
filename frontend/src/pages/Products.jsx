import { useEffect, useState } from "react";
import api from "../services/api";

export default function Products() {

const [products, setProducts] = useState([]);

const [editingId, setEditingId] = useState(null);

const [form, setForm] = useState({
    name: "",
    sku: "",
    price: "",
    quantity: ""
});

useEffect(() => {
    loadProducts();
}, []);

const loadProducts = async () => {
    try {
        const res = await api.get("/products");
        setProducts(res.data);
    } catch (error) {
        console.log(error);
    }
};

const resetForm = () => {
    setForm({
        name: "",
        sku: "",
        price: "",
        quantity: ""
    });

    setEditingId(null);
};

const submit = async (e) => {

    e.preventDefault();

    try {

        const payload = {
            name: form.name,
            sku: form.sku,
            price: Number(form.price),
            quantity: Number(form.quantity)
        };

        if (editingId !== null) {

            await api.put(
                `/products/${editingId}`,
                payload
            );

            alert("Product updated successfully");

        } else {

            await api.post(
                "/products",
                payload
            );

            alert("Product added successfully");
        }

        resetForm();
        loadProducts();

    } catch (error) {

        alert(
            error.response?.data?.message ||
            error.response?.data?.error ||
            "Something went wrong"
        );
    }
};

const editProduct = (product) => {

    setEditingId(product.id);

    setForm({
        name: product.name || "",
        sku: product.sku || "",
        price: String(product.price || ""),
        quantity: String(product.quantity || "")
    });
};

const deleteProduct = async (id) => {

    if (!window.confirm("Delete this product?")) {
        return;
    }

    try {

        await api.delete(
            `/products/${id}`
        );

        alert("Product deleted successfully");

        loadProducts();

    } catch (error) {

        alert(
            error.response?.data?.message ||
            error.response?.data?.error ||
            "Delete failed"
        );
    }
};

return (
    <div className="container">

        <h1>Products</h1>

        <form onSubmit={submit}>

            <input
                type="text"
                placeholder="Product Name"
                value={form.name}
                onChange={(e) =>
                    setForm({
                        ...form,
                        name: e.target.value
                    })
                }
                required
            />

            <input
                type="text"
                placeholder="SKU"
                value={form.sku}
                onChange={(e) =>
                    setForm({
                        ...form,
                        sku: e.target.value
                    })
                }
                required
            />

            <input
                type="number"
                placeholder="Price"
                value={form.price}
                onChange={(e) =>
                    setForm({
                        ...form,
                        price: e.target.value
                    })
                }
                required
            />

            <input
                type="number"
                placeholder="Quantity"
                value={form.quantity}
                onChange={(e) =>
                    setForm({
                        ...form,
                        quantity: e.target.value
                    })
                }
                required
            />

            <button type="submit">
                {editingId !== null
                    ? "Update Product"
                    : "Add Product"}
            </button>

            {editingId !== null && (
                <button
                    type="button"
                    onClick={resetForm}
                >
                    Cancel
                </button>
            )}

        </form>

        <br />

        <table border="1">

            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>SKU</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody>

                {products.length > 0 ? (
                    products.map((p) => (
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.name}</td>
                            <td>{p.sku}</td>
                            <td>{p.price}</td>
                            <td>{p.quantity}</td>

                            <td>

                                <button
                                    type="button"
                                    onClick={() =>
                                        editProduct(p)
                                    }
                                >
                                    Edit
                                </button>

                                <button
                                    type="button"
                                    onClick={() =>
                                        deleteProduct(p.id)
                                    }
                                >
                                    Delete
                                </button>

                            </td>
                        </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan="6">
                            No Products Found
                        </td>
                    </tr>
                )}

            </tbody>

        </table>

    </div>
);
}
