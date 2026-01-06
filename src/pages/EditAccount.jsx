// import "./EditAccount.css";
import { useEffect, useState } from "react";
import api from "../services/api";
import { useParams, useNavigate } from "react-router-dom";

export default function EditAccount() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    accountName: "",
    accountType: "",
    openingBalance: 0,
    description: ""
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await api.get(`/accounts/${id}`);
    setForm(res.data);
  };

  const submit = async () => {
    await api.put(`/accounts/${id}`, {
      ...form,
      openingBalance: parseFloat(form.openingBalance)
    });
    navigate("/accounts");
  };

  return (
    <div className="main">
      <div className="edit-account-container">
        <h2>Edit Account</h2>

        <div className="form-group">
          <label>Account Name</label>
          <input
            className="form-input"
            value={form.accountName}
            onChange={(e) => setForm({ ...form, accountName: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label>Account Type</label>
          <select
            className="form-select"
            value={form.accountType}
            onChange={(e) => setForm({ ...form, accountType: e.target.value })}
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
            type="number"
            value={form.openingBalance}
            onChange={(e) =>
              setForm({ ...form, openingBalance: e.target.value })
            }
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            className="form-textarea"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          ></textarea>
        </div>

        <button className="save-btn" onClick={submit}>
          Save Changes
        </button>
      </div>
    </div>
  );
}
