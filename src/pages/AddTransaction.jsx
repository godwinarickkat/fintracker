// src/pages/AddTransaction.jsx
import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import TopBar from "../components/TopBar";

export default function AddTransaction() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    transactionType: "EXPENSE",
    amount: "",
    date: "",
    description: "",
    accountId: "",
    categoryId: "",
  });

  const [accounts, setAccounts] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    loadAccounts();
    loadCategories();
  }, []);

  const loadAccounts = async () => {
    const res = await api.get("/accounts");
    setAccounts(res.data);
  };

  const loadCategories = async () => {
    const res = await api.get("/categories");
    setCategories(res.data);
  };

  const submit = async () => {
    if (!form.amount || !form.date || !form.accountId || !form.categoryId) {
      alert("Please fill all fields.");
      return;
    }

    try {
      await api.post("/transactions", {
        ...form,
        amount: parseFloat(form.amount),
      });

      alert("Transaction added successfully");
      navigate("/transactions");
    } catch (err) {
      console.error(err);
      alert("Error while saving transaction");
    }
  };

  return (
    <div className="main">
      <TopBar title="Add Transaction" />

      <div className="card form-card">
        <h2 className="form-title">Record New Transaction</h2>

        {/* Transaction Type */}
        <div className="form-group">
          <label>Transaction Type</label>
          <select
            className="form-input"
            value={form.transactionType}
            onChange={(e) =>
              setForm({ ...form, transactionType: e.target.value })
            }
          >
            <option value="INCOME">Income</option>
            <option value="EXPENSE">Expense</option>
          </select>
        </div>

        {/* Amount */}
        <div className="form-group">
          <label>Amount</label>
          <input
            className="form-input"
            type="number"
            value={form.amount}
            placeholder="Enter amount"
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />
        </div>

        {/* Date */}
        <div className="form-group">
          <label>Date</label>
          <input
            className="form-input"
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
        </div>

        {/* Account */}
        <div className="form-group">
          <label>Account</label>
          <select
            className="form-input"
            value={form.accountId}
            onChange={(e) => setForm({ ...form, accountId: e.target.value })}
          >
            <option value="">Select Account</option>
            {accounts.map((a) => (
              <option key={a.id} value={a.id}>
                {a.accountName} (₹ {a.currentBalance})
              </option>
            ))}
          </select>
        </div>

        {/* Category */}
        <div className="form-group">
          <label>Category</label>
          <select
            className="form-input"
            value={form.categoryId}
            onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
          >
            <option value="">Select Category</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.categoryName}
              </option>
            ))}
          </select>
        </div>

        {/* Description */}
        <div className="form-group">
          <label>Description</label>
          <textarea
            className="form-input"
            placeholder="Optional description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          ></textarea>
        </div>

        <div className="form-buttons">
          <button className="btn primary" onClick={submit}>
            Save Transaction
          </button>
          <button className="btn ghost" onClick={() => navigate("/transactions")}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
