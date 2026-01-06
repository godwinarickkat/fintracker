// src/pages/AccountsPage.jsx
import React, { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import TopBar from "../components/TopBar";

export default function AccountsPage() {
  const [accounts, setAccounts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => { load(); }, []);

  const load = async () => {
    try {
      const res = await api.get("/accounts");
      setAccounts(res.data || []);
    } catch (err) { console.error(err); }
  };

  return (
    <div className="main">
      <TopBar title="Accounts" />

      <div className="card">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <h3 style={{ margin: 0 }}>Your Accounts</h3>
          <button className="btn primary" onClick={() => navigate("/accounts/new")}>
            + Add Account
          </button>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Balance</th>
              <th style={{ width: 120 }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {accounts.length === 0 ? (
              <tr>
                <td colSpan="4" className="empty">No accounts found</td>
              </tr>
            ) : (
              accounts.map((a) => (
                <tr key={a.id} className="click-row">
                  <td style={{ fontWeight: 600 }}>{a.accountName}</td>
                  <td>{a.accountType}</td>

                  <td style={{ fontWeight: 700, color: "var(--accent)" }}>
                    ₹ {a.currentBalance.toLocaleString()}
                  </td>

                  <td>
                    <button
                      className="btn small"
                      onClick={() => navigate(`/accounts/${a.id}/edit`)}
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
