import React, { useEffect, useState } from "react";
import TopBar from "../components/TopBar";
import IncomeExpenseChart from "../components/IncomeExpenseChart";
import api from "../services/api";
import IncomeExpensePie from "../components/IncomeExpensePie";
import CategoryPie from "../components/CategoryPie";



export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [chart, setChart] = useState(null);
  const [recent, setRecent] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [categoryPie, setCategoryPie] = useState([]);


  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    setSummary((await api.get("/dashboard/summary")).data);
    setChart((await api.get("/dashboard/chart")).data);
    setRecent((await api.get("/dashboard/recent")).data);
    setAccounts((await api.get("/dashboard/top-accounts")).data);
    setCategoryPie((await api.get("/dashboard/category-expense")).data);

  };

  if (!summary || !chart) return <div className="main">Loading...</div>;

  return (
    <div className="main">
      <TopBar title="Dashboard" />

      <div className="grid" style={{ marginTop: 8 }}>

        {/* Summary Cards */}
        <div className="card summary-card">
          <div className="metric">
            <div className="label">Total Income</div>
            <div className="value">₹ {summary.totalIncome}</div>
          </div>
          <div className="icon">💸</div>
        </div>

        <div className="card summary-card">
          <div className="metric">
            <div className="label">Total Expense</div>
            <div className="value">₹ {summary.totalExpense}</div>
          </div>
          <div className="icon">📤</div>
        </div>

        <div className="card summary-card">
          <div className="metric">
            <div className="label">Balance</div>
            <div className="value">₹ {summary.balance}</div>
          </div>
          <div className="icon">🏦</div>
        </div>

        {/* Chart */}
        <div className="card panel-large">
          <h3>Income vs Expense (Months)</h3>
          <IncomeExpenseChart data={chart} />
        </div>

        {/* Pie Chart */}
        <div className="card panel-medium">
          <h3>Income vs Expense (Pie Chart)</h3>
          <IncomeExpensePie summary={summary} />
        </div>

        {/* Top Accounts */}
        <div className="card panel-medium">
          <h3>Top Accounts</h3>
          <ul>
            {accounts.map(a => (
              <li key={a.id} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0" }}>
                <div>
                  <strong>{a.accountName}</strong>
                  <div style={{ color: "var(--muted)" }}>{a.accountType}</div>
                </div>
                <div>₹ {a.currentBalance}</div>
              </li>
            ))}
          </ul>
        </div>

        {/* Recent Transactions */}
        <div className="card panel-medium">
          <h3>Recent Transactions</h3>
          <div>
            {recent.map(r => (
              <div key={r.id} style={{ display: "flex", justifyContent: "space-between", padding: 6 }}>
                <div>{r.description}</div>
                <div>₹ {r.amount}</div>
              </div>
            ))}
          </div>
        </div>
        {/* CATEGORY PIE CHART (OPTION B) */}
        <div className="card panel-medium">
          <h3>Expense Breakdown by Category</h3>
          <CategoryPie data={categoryPie} />
        </div>

      </div>
    </div>
  );
}
