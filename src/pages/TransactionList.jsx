// src/pages/TransactionList.jsx
import React, { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import TopBar from "../components/TopBar";

export default function TransactionList() {
  const [transactions, setTransactions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => { load(); }, []);
  const load = async () => {
    try {
      const res = await api.get("/transactions");
      setTransactions(res.data.content || []);
    } catch (err) { console.error(err); }
  };

  const remove = async (id) => {
    if (!confirm("Delete?")) return;
    await api.delete(`/transactions/${id}`);
    load();
  };

  return (
    <div className="main">
      <TopBar title="Transactions" />
      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
          <div />
          <div>
            <button className="btn ghost" onClick={() => {/* show filters */ }}>Filter</button>
            <button className="btn primary" onClick={() => navigate("/transactions/new")}>+ Add</button>
          </div>
        </div>

        <table className="table">
          <thead><tr><th>Date</th><th>Type</th><th>Account</th><th>Category</th><th>Amount</th><th>Description</th><th>Actions</th></tr></thead>
          <tbody>
            {transactions.length === 0 ? <tr><td colSpan="7" className="empty">No transactions</td></tr> :
              transactions.map(t => (
                <tr key={t.id}>
                  <td>{t.date}</td>
                  <td><span className={`badge ${t.transactionType === "EXPENSE" ? "expense" : "income"}`}>{t.transactionType}</span></td>
                  <td>{t.accountName}</td>
                  <td>{t.categoryName}</td>
                  <td>₹ {t.amount}</td>
                  <td>{t.description}</td>
                  <td>
                    <button className="btn small" onClick={() => navigate(`/transactions/${t.id}/edit`)}>Edit</button>
                    <button className="btn danger small" onClick={() => remove(t.id)}>Delete</button>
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
