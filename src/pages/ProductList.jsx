// src/pages/ProductList.jsx
import React, { useEffect, useState } from "react";
import api from "../services/api";
import TopBar from "../components/TopBar";
import { useNavigate } from "react-router-dom";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => { load(); }, []);
  const load = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data || []);
    } catch (err) { console.error(err); }
  };

  const remove = async (id) => {
    if (!confirm("Delete product?")) return;
    await api.delete(`/products/${id}`);
    load();
  };

  return (
    <div className="main">
      <TopBar title="Products" />
      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h3 style={{ margin: 0 }}>Products</h3>
          <div>
            <button className="btn primary" onClick={() => navigate("/products/new")}>+ Add Product</button>
          </div>
        </div>

        <table className="table">
          <thead><tr><th>Name</th><th>SKU</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
          <tbody>
            {products.length === 0 ? <tr><td colSpan="5" className="empty">No products</td></tr> :
              products.map(p => (
                <tr key={p.id}>
                  <td>{p.productName}</td>
                  <td>{p.sku}</td>
                  <td>₹ {p.price}</td>
                  <td>{p.stockQuantity}</td>
                  <td>
                    <button className="btn small" onClick={() => navigate(`/products/${p.id}/edit`)}>Edit</button>
                    <button className="btn danger small" onClick={() => remove(p.id)}>Delete</button>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}
