import { useEffect, useState } from "react";
import api from "../services/api";

export default function TransactionFilter({ onApply }) {
  const [accounts, setAccounts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({
    startDate: "",
    endDate: "",
    accountId: "",
    categoryId: "",
    type: ""
  });

  useEffect(() => {
    (async () => {
      try {
        const [aRes, cRes] = await Promise.all([api.get("/accounts"), api.get("/categories")]);
        setAccounts(Array.isArray(aRes.data) ? aRes.data : (aRes.data.content || []));
        setCategories(Array.isArray(cRes.data) ? cRes.data : (cRes.data.content || []));
      } catch (err) {
        console.error("Failed to load accounts/categories", err);
      }
    })();
  }, []);

  const handle = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  return (
    <div className="filter-box">
      <div className="filter-row">
        <div>
          <label>From</label>
          <input name="startDate" type="date" value={filters.startDate} onChange={handle} />
        </div>
        <div>
          <label>To</label>
          <input name="endDate" type="date" value={filters.endDate} onChange={handle} />
        </div>
        <div>
          <label>Account</label>
          <select name="accountId" value={filters.accountId} onChange={handle}>
            <option value="">All Accounts</option>
            {accounts.map(a => <option key={a.id} value={a.id}>{a.accountName || a.accountName}</option>)}
          </select>
        </div>
        <div>
          <label>Category</label>
          <select name="categoryId" value={filters.categoryId} onChange={handle}>
            <option value="">All Categories</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.categoryName || c.categoryName}</option>)}
          </select>
        </div>
        <div>
          <label>Type</label>
          <select name="type" value={filters.type} onChange={handle}>
            <option value="">All</option>
            <option value="INCOME">Income</option>
            <option value="EXPENSE">Expense</option>
          </select>
        </div>
      </div>

      <div className="filter-actions">
        <button className="btn primary" onClick={() => onApply(filters)}>Apply</button>
        <button className="btn" onClick={() => { setFilters({ startDate:"", endDate:"", accountId:"", categoryId:"", type:"" }); onApply({}); }}>Reset</button>
      </div>
    </div>
  );
}
