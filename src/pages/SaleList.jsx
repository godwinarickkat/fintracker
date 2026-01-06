// src/pages/SaleList.jsx
import React, { useEffect, useState } from "react";
import api from "../services/api";
import TopBar from "../components/TopBar";
import { useNavigate } from "react-router-dom";

export default function SaleList() {
  const [sales, setSales] = useState([]);
  const navigate = useNavigate();

  useEffect(() => { load(); }, []);
  const load = async () => {
    try {
      const res = await api.get("/sales");
      setSales(res.data || []);
    } catch (err) { console.error(err); }
  };

  return (
    <div className="main">
      <TopBar title="Sales" />
      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h3 style={{ margin: 0 }}>Sales</h3>
          <div>
            <button className="btn primary" onClick={() => navigate("/sales/new")}>+ New Sale</button>
          </div>
        </div>

        <table className="table">
          <thead><tr><th>Date</th><th>Description</th><th>Total</th><th>Items</th></tr></thead>
          <tbody>
            {sales.length === 0 ? <tr><td colSpan="4" className="empty">No sales</td></tr> :
              sales.map(s => (
                <tr key={s.saleId} className="click-row" onClick={() => navigate(`/sales/${s.saleId}`)}>
                  <td>{s.date}</td>
                  <td>{s.description}</td>
                  <td>₹ {s.totalAmount}</td>
                  <td>{s.items ? s.items.length : 0}</td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}
