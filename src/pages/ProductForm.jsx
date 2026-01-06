// src/pages/ProductForm.jsx
import React, { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate, useParams } from "react-router-dom";

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ productName: "", sku: "", price: 0, costPrice: 0, stockQuantity: 0 });

  useEffect(() => { if (id) load(); }, [id]);
  const load = async () => { const res = await api.get(`/products/${id}`); setForm(res.data); };

  const save = async () => {
    if (id) await api.put(`/products/${id}`, form); else await api.post("/products", form);
    navigate("/products");
  };

  return (
    <div className="main">
      <div className="card" style={{ maxWidth: 700 }}>
        <h3>{id ? "Edit Product" : "Add Product"}</h3>
        <div style={{ display: "grid", gap: 12 }}>
          <input className="input" placeholder="Name" value={form.productName} onChange={e => setForm({ ...form, productName: e.target.value })} />
          <input className="input" placeholder="SKU" value={form.sku} onChange={e => setForm({ ...form, sku: e.target.value })} />
          <input className="input" type="number" placeholder="Price" onChange={e => setForm({ ...form, price: parseFloat(e.target.value || 0) })} />
          <input className="input" type="number" placeholder="Cost price" onChange={e => setForm({ ...form, costPrice: parseFloat(e.target.value || 0) })} />
          <input className="input" type="number" placeholder="Stock qty" onChange={e => setForm({ ...form, stockQuantity: parseInt(e.target.value || 0) })} />
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn primary" onClick={save}>Save</button>
            <button className="btn" onClick={() => navigate("/products")}>Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}
