// src/pages/SaleForm.jsx
import React, { useEffect, useState } from "react";
import api from "../services/api";
import TopBar from "../components/TopBar";
import { useNavigate } from "react-router-dom";

export default function SaleForm() {
  const [products, setProducts] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ accountId: "", categoryId: "", description: "", items: [{ productId: "", quantity: 1, unitPrice: "" }] });
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      const [pRes, aRes, cRes] = await Promise.all([api.get("/products"), api.get("/accounts"), api.get("/categories")]);
      setProducts(pRes.data || []); setAccounts(aRes.data || []); setCategories(cRes.data || []);
    })();
  }, []);

  const addItem = () => setForm({ ...form, items: [...form.items, { productId: "", quantity: 1, unitPrice: "" }] });
  const updateItem = (idx, key, val) => { const cp = [...form.items]; cp[idx][key] = val; setForm({ ...form, items: cp }); };
  const removeItem = (idx) => setForm({ ...form, items: form.items.filter((_, i) => i !== idx) });

  const submit = async () => {
    try {
      const payload = {
        accountId: parseInt(form.accountId),
        categoryId: form.categoryId ? parseInt(form.categoryId) : null,
        description: form.description,
        items: form.items.map(it => ({ productId: parseInt(it.productId), quantity: parseInt(it.quantity), unitPrice: it.unitPrice ? parseFloat(it.unitPrice) : undefined }))
      };
      await api.post("/sales", payload);
      alert("Sale created");
      navigate("/sales");
    } catch (err) { console.error(err); alert("Create sale failed"); }
  };

  return (
    <div className="main">
      <TopBar title="New Sale" />
      <div className="card" style={{ maxWidth: 900 }}>
        <label>Account</label>
        <select className="input" value={form.accountId} onChange={e => setForm({ ...form, accountId: e.target.value })}>
          <option value="">Select account</option>
          {accounts.map(a => <option key={a.id} value={a.id}>{a.accountName}</option>)}
        </select>

        <label>Category</label>
        <select className="input" value={form.categoryId} onChange={e => setForm({ ...form, categoryId: e.target.value })}>
          <option value="">Select category</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.categoryName}</option>)}
        </select>

        <label>Description</label>
        <input className="input" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />

        <h4>Items</h4>
        {form.items.map((it, idx) => (
          <div key={idx} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
            <select className="input" value={it.productId} onChange={e => updateItem(idx, "productId", e.target.value)} style={{ flex: 1 }}>
              <option value="">Select product</option>
              {products.map(p => <option key={p.id} value={p.id}>{p.productName} (₹{p.price})</option>)}
            </select>
            <input className="input" type="number" value={it.quantity} onChange={e => updateItem(idx, "quantity", e.target.value)} style={{ width: 100 }} />
            <input className="input" type="number" placeholder="unit price (opt)" value={it.unitPrice} onChange={e => updateItem(idx, "unitPrice", e.target.value)} style={{ width: 140 }} />
            <button className="btn danger small" onClick={() => removeItem(idx)}>Remove</button>
          </div>
        ))}

        <div style={{ marginTop: 8 }}>
          <button className="btn" onClick={addItem}>+ Add Item</button>
        </div>

        <div style={{ marginTop: 16 }}>
          <button className="btn primary" onClick={submit}>Create Sale</button>
          <button className="btn" style={{ marginLeft: 8 }} onClick={() => navigate("/sales")}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
