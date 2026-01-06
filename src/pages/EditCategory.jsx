import { useEffect, useState } from "react";
import api from "../services/api";
import { useParams, useNavigate } from "react-router-dom";
import "./CategoryForm.css";

export default function EditCategory() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ categoryName: "", categoryType: "EXPENSE", description: "" });

  useEffect(()=>{ fetch(); }, []);

  const fetch = async () => {
    const res = await api.get(`/categories/${id}`);
    setForm(res.data);
  };

  const submit = async () => {
    await api.put(`/categories/${id}`, form);
    navigate("/categories");
  };

  return (
    <div className="form-container">
      <h2>Edit Category</h2>
      <div className="form-group">
        <label>Name</label>
        <input value={form.categoryName} onChange={e=>setForm({...form, categoryName: e.target.value})}/>
      </div>
      <div className="form-group">
        <label>Type</label>
        <select value={form.categoryType} onChange={e=>setForm({...form, categoryType: e.target.value})}>
          <option value="EXPENSE">Expense</option>
          <option value="INCOME">Income</option>
        </select>
      </div>
      <div className="form-group">
        <label>Description</label>
        <textarea value={form.description} onChange={e=>setForm({...form, description: e.target.value})}/>
      </div>
      <div className="form-actions">
        <button className="btn primary" onClick={submit}>Save</button>
        <button className="btn" onClick={()=>navigate("/categories")}>Cancel</button>
      </div>
    </div>
  );
}
