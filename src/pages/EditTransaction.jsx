import { useEffect, useState } from "react";
import api from "../services/api";
import { useParams, useNavigate } from "react-router-dom";

export default function EditTransaction() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    transactionType: "",
    amount: "",
    date: "",
    description: "",
    accountId: "",
    categoryId: ""
  });

  const [accounts, setAccounts] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    loadAccounts();
    loadCategories();
    loadTransaction();
  }, []);

  const loadTransaction = async () => {
    try {
      const res = await api.get(`/transactions/${id}`);
      setForm({
        transactionType: res.data.transactionType,
        amount: res.data.amount,
        date: res.data.date,
        description: res.data.description,
        accountId: res.data.accountId,
        categoryId: res.data.categoryId
      });
    } catch (err) {
      alert("Failed to load transaction");
    }
  };

  const loadAccounts = async () => {
    const res = await api.get("/accounts");
    setAccounts(res.data);
  };

  const loadCategories = async () => {
    const res = await api.get("/categories");
    setCategories(res.data);
  };

  const submit = async () => {
    try {
      await api.put(`/transactions/${id}`, {
        ...form,
        amount: parseFloat(form.amount)
      });

      alert("Transaction updated successfully");
      navigate("/transactions");
    } catch (err) {
      alert("Update failed");
    }
  };

  return (
    <div className="main">
      <div className="card" style={{ maxWidth: 550, margin: "0 auto" }}>
        <div className="top-row" style={{ marginBottom: 20 }}>
          <div className="page-title">
            <h2>Edit Transaction</h2>
          </div>
        </div>

        {/* Type */}
        <div className="form-row">
          <div style={{ flex: 1 }}>
            <label>Type</label>
            <select
              className="input"
              value={form.transactionType}
              onChange={e => setForm({ ...form, transactionType: e.target.value })}
            >
              <option value="INCOME">Income</option>
              <option value="EXPENSE">Expense</option>
            </select>
          </div>
        </div>

        {/* Amount & Date */}
        <div className="form-row">
          <div style={{ flex: 1 }}>
            <label>Amount</label>
            <input
              type="number"
              className="input"
              value={form.amount}
              onChange={e => setForm({ ...form, amount: e.target.value })}
            />
          </div>

          <div style={{ flex: 1 }}>
            <label>Date</label>
            <input
              type="date"
              className="input"
              value={form.date}
              onChange={e => setForm({ ...form, date: e.target.value })}
            />
          </div>
        </div>

        {/* Account & Category */}
        <div className="form-row">
          <div style={{ flex: 1 }}>
            <label>Account</label>
            <select
              className="input"
              value={form.accountId}
              onChange={e => setForm({ ...form, accountId: e.target.value })}
            >
              <option value="">Select Account</option>
              {accounts.map(a => (
                <option key={a.id} value={a.id}>{a.accountName}</option>
              ))}
            </select>
          </div>

          <div style={{ flex: 1 }}>
            <label>Category</label>
            <select
              className="input"
              value={form.categoryId}
              onChange={e => setForm({ ...form, categoryId: e.target.value })}
            >
              <option value="">Select Category</option>
              {categories.map(c => (
                <option key={c.id} value={c.id}>{c.categoryName}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Description */}
        <div className="form-row">
          <div style={{ width: "100%" }}>
            <label>Description</label>
            <textarea
              className="input"
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              rows={3}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="form-row" style={{ justifyContent: "flex-end", marginTop: 20 }}>
          <button className="btn ghost" onClick={() => navigate("/transactions")}>
            Cancel
          </button>
          <button className="btn primary" onClick={submit} style={{ marginLeft: 10 }}>
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
