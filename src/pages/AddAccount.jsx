// src/pages/AddAccount.jsx
import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import TopBar from "../components/TopBar";

export default function AddAccount() {
  const [name, setName] = useState("");
  const [type, setType] = useState("CASH");
  const [opening, setOpening] = useState(0);
  const [description, setDescription] = useState("");

  const navigate = useNavigate();

  const submit = async () => {
    try {
      await api.post("/accounts", {
        accountName: name,
        accountType: type,
        openingBalance: parseFloat(opening),
        description,
      });

      alert("Account Created Successfully!");
      navigate("/accounts");
    } catch (err) {
      console.error(err);
      alert("Failed to create account");
    }
  };

  return (
    <div className="main">
      <TopBar title="Add Account" />

      <div className="card form-card">
        <h2 className="form-title">Create New Account</h2>

        <div className="form-group">
          <label>Account Name</label>
          <input
            className="form-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., SBI Savings, GPay Wallet"
          />
        </div>

        <div className="form-group">
          <label>Account Type</label>
          <select
            className="form-input"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="CASH">Cash</option>
            <option value="BANK">Bank</option>
            <option value="WALLET">Wallet</option>
          </select>
        </div>

        <div className="form-group">
          <label>Opening Balance</label>
          <input
            className="form-input"
            value={opening}
            type="number"
            onChange={(e) => setOpening(e.target.value)}
            placeholder="0.00"
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            className="form-input"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description (optional)"
          />
        </div>

        <div className="form-buttons">
          <button className="btn primary" onClick={submit}>Create Account</button>
          <button className="btn ghost" onClick={() => navigate("/accounts")}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
