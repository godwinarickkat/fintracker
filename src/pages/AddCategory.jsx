// src/pages/AddCategory.jsx
import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import TopBar from "../components/TopBar";

export default function AddCategory() {
  const [form, setForm] = useState({
    categoryName: "",
    categoryType: "EXPENSE",
    description: "",
  });

  const navigate = useNavigate();

  const submit = async () => {
    if (!form.categoryName.trim()) {
      alert("Category name is required");
      return;
    }

    try {
      await api.post("/categories", form);
      alert("Category created successfully!");
      navigate("/categories");
    } catch (err) {
      console.error(err);
      alert("Failed to create category");
    }
  };

  return (
    <div className="main">
      <TopBar title="Add Category" />

      <div className="card form-card">
        <h2 className="form-title">Create New Category</h2>

        <div className="form-group">
          <label>Category Name</label>
          <input
            className="form-input"
            value={form.categoryName}
            onChange={(e) =>
              setForm({ ...form, categoryName: e.target.value })
            }
            placeholder="e.g., Food, Salary, Travel"
          />
        </div>

        <div className="form-group">
          <label>Type</label>
          <select
            className="form-input"
            value={form.categoryType}
            onChange={(e) =>
              setForm({ ...form, categoryType: e.target.value })
            }
          >
            <option value="EXPENSE">Expense</option>
            <option value="INCOME">Income</option>
          </select>
        </div>

        <div className="form-group">
          <label>Description (optional)</label>
          <textarea
            className="form-input"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            placeholder="Short description..."
          />
        </div>

        <div className="form-buttons">
          <button className="btn primary" onClick={submit}>
            Save Category
          </button>

          <button
            className="btn ghost"
            onClick={() => navigate("/categories")}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
