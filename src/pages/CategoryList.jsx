// src/pages/CategoryList.jsx
import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import TopBar from "../components/TopBar";

export default function CategoryList() {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCats();
  }, []);

  const fetchCats = async () => {
    try {
      const res = await api.get("/categories");
      setCategories(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load categories");
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this category?")) return;
    await api.delete(`/categories/${id}`);
    fetchCats();
  };

  return (
    <div className="main">
      <TopBar title="Categories" />

      <div className="card">
        {/* Header Row */}
        <div className="header-row">
          <h2 className="page-title">Categories</h2>
          <button
            className="btn primary"
            onClick={() => navigate("/categories/new")}
          >
            + Add Category
          </button>
        </div>

        {/* Table */}
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Description</th>
              <th style={{ textAlign: "center" }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {categories.length === 0 ? (
              <tr>
                <td colSpan="4" className="empty">
                  No categories found
                </td>
              </tr>
            ) : (
              categories.map((c) => (
                <tr key={c.id}>
                  <td>{c.categoryName}</td>
                  <td>
                    <span
                      className={
                        c.categoryType === "EXPENSE"
                          ? "badge expense"
                          : "badge income"
                      }
                    >
                      {c.categoryType}
                    </span>
                  </td>
                  <td>{c.description}</td>
                  <td className="actions-cell">
                    <button
                      className="btn small"
                      onClick={() => navigate(`/categories/${c.id}/edit`)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn danger small"
                      onClick={() => remove(c.id)}
                    >
                      Delete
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
